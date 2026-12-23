(function (global) {
  "use strict";

  const ECC_BITS = { L: 1, M: 0, Q: 3, H: 2 };

  // [ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data]
  const ECC = {
    1:  { L: [7, 1, 19, 0, 0],  M: [10, 1, 16, 0, 0], Q: [13, 1, 13, 0, 0], H: [17, 1, 9, 0, 0] },
    2:  { L: [10, 1, 34, 0, 0], M: [16, 1, 28, 0, 0], Q: [22, 1, 22, 0, 0], H: [28, 1, 16, 0, 0] },
    3:  { L: [15, 1, 55, 0, 0], M: [26, 1, 44, 0, 0], Q: [18, 2, 17, 0, 0], H: [22, 2, 13, 0, 0] },
    4:  { L: [20, 1, 80, 0, 0], M: [18, 2, 32, 0, 0], Q: [26, 2, 24, 0, 0], H: [16, 4, 9, 0, 0] },
    5:  { L: [26, 1, 108, 0, 0], M: [24, 2, 43, 0, 0], Q: [18, 2, 15, 2, 16], H: [22, 2, 11, 2, 12] },
    6:  { L: [18, 2, 68, 0, 0], M: [16, 4, 27, 0, 0], Q: [24, 4, 19, 0, 0], H: [28, 4, 15, 0, 0] },
    7:  { L: [20, 2, 78, 0, 0], M: [18, 4, 31, 0, 0], Q: [18, 2, 14, 4, 15], H: [26, 4, 13, 1, 14] },
    8:  { L: [24, 2, 97, 0, 0], M: [22, 2, 38, 2, 39], Q: [22, 4, 18, 2, 19], H: [26, 4, 14, 2, 15] },
    9:  { L: [30, 2, 116, 0, 0], M: [22, 3, 36, 2, 37], Q: [20, 4, 16, 4, 17], H: [24, 4, 12, 4, 13] },
    10: { L: [18, 2, 68, 2, 69], M: [26, 4, 43, 1, 44], Q: [24, 6, 19, 2, 20], H: [28, 6, 15, 2, 16] },
  };

  const ALIGN = {
    1: [],
    2: [6, 18],
    3: [6, 22],
    4: [6, 26],
    5: [6, 30],
    6: [6, 34],
    7: [6, 22, 38],
    8: [6, 24, 42],
    9: [6, 26, 46],
    10: [6, 28, 50],
  };

  const REMAINDER = { 1: 0, 2: 7, 3: 7, 4: 7, 5: 7, 6: 7, 7: 0, 8: 0, 9: 0, 10: 0 };

  const gfExp = new Uint8Array(512);
  const gfLog = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      gfExp[i] = x;
      gfLog[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) gfExp[i] = gfExp[i - 255];
  })();

  function gfMul(a, b) {
    if (!a || !b) return 0;
    return gfExp[gfLog[a] + gfLog[b]];
  }

  function rsGenerator(n) {
    let poly = [1];
    for (let i = 0; i < n; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], gfExp[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecCount) {
    const gen = rsGenerator(ecCount);
    const rec = data.concat(new Array(ecCount).fill(0));
    for (let i = 0; i < data.length; i++) {
      const coef = rec[i];
      if (!coef) continue;
      for (let j = 0; j < gen.length; j++) rec[i + j] ^= gfMul(gen[j], coef);
    }
    return rec.slice(data.length);
  }

  function BitBuf() {
    this.bits = [];
  }
  BitBuf.prototype.put = function (val, len) {
    for (let i = len - 1; i >= 0; i--) this.bits.push((val >>> i) & 1);
  };
  BitBuf.prototype.toBytes = function () {
    const out = [];
    for (let i = 0; i < this.bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | (this.bits[i + j] || 0);
      out.push(b);
    }
    return out;
  };

  function dataCapacity(version, ecl) {
    const t = ECC[version][ecl];
    return t[1] * t[2] + t[3] * t[4];
  }

  function countBits(version) {
    return version <= 9 ? 8 : 16;
  }

  function chooseVersion(len, ecl) {
    for (let v = 1; v <= 10; v++) {
      const bits = dataCapacity(v, ecl) * 8;
      const need = 4 + countBits(v) + len * 8;
      if (need <= bits) return v;
    }
    return null;
  }

  function encodeData(bytes, version, ecl) {
    const buf = new BitBuf();
    buf.put(0b0100, 4);
    buf.put(bytes.length, countBits(version));
    for (let i = 0; i < bytes.length; i++) buf.put(bytes[i], 8);
    const totalBits = dataCapacity(version, ecl) * 8;
    const term = Math.min(4, totalBits - buf.bits.length);
    buf.put(0, term);
    while (buf.bits.length % 8) buf.bits.push(0);
    const data = buf.toBytes();
    const pads = [0xec, 0x11];
    let p = 0;
    while (data.length < dataCapacity(version, ecl)) data.push(pads[p++ % 2]);
    return data;
  }

  function makeBlocks(data, version, ecl) {
    const t = ECC[version][ecl];
    const ecPer = t[0];
    const blocks = [];
    let offset = 0;
    function take(nBlocks, nData) {
      for (let i = 0; i < nBlocks; i++) {
        const slice = data.slice(offset, offset + nData);
        offset += nData;
        blocks.push({ data: slice, ec: rsEncode(slice, ecPer) });
      }
    }
    take(t[1], t[2]);
    take(t[3], t[4]);
    const maxData = Math.max.apply(null, blocks.map(function (b) { return b.data.length; }));
    const maxEc = ecPer;
    const out = [];
    for (let i = 0; i < maxData; i++) {
      for (let b = 0; b < blocks.length; b++) if (i < blocks[b].data.length) out.push(blocks[b].data[i]);
    }
    for (let i = 0; i < maxEc; i++) {
      for (let b = 0; b < blocks.length; b++) out.push(blocks[b].ec[i]);
    }
    return out;
  }

  function sizeOf(version) {
    return 21 + 4 * (version - 1);
  }

  function fillFinder(mod, reserved, r, c) {
    for (let y = -1; y <= 7; y++) {
      for (let x = -1; x <= 7; x++) {
        const rr = r + y;
        const cc = c + x;
        if (rr < 0 || cc < 0 || rr >= mod.length || cc >= mod.length) continue;
        const on =
          (x >= 0 && x <= 6 && y >= 0 && y <= 6) &&
          (x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4));
        if (x >= -1 && x <= 7 && y >= -1 && y <= 7) {
          if (x >= 0 && x <= 6 && y >= 0 && y <= 6) mod[rr][cc] = on ? 1 : 0;
          else mod[rr][cc] = 0;
          reserved[rr][cc] = 1;
        }
      }
    }
  }

  function fillAlign(mod, reserved, r, c) {
    for (let y = -2; y <= 2; y++) {
      for (let x = -2; x <= 2; x++) {
        if (reserved[r + y][c + x]) return;
      }
    }
    for (let y = -2; y <= 2; y++) {
      for (let x = -2; x <= 2; x++) {
        const on = Math.max(Math.abs(x), Math.abs(y)) !== 1;
        const edge = Math.max(Math.abs(x), Math.abs(y)) === 2;
        const center = x === 0 && y === 0;
        mod[r + y][c + x] = edge || center ? 1 : 0;
        reserved[r + y][c + x] = 1;
      }
    }
  }

  function buildFunction(version) {
    const n = sizeOf(version);
    const mod = Array.from({ length: n }, function () { return new Array(n).fill(0); });
    const reserved = Array.from({ length: n }, function () { return new Array(n).fill(0); });

    fillFinder(mod, reserved, 0, 0);
    fillFinder(mod, reserved, 0, n - 7);
    fillFinder(mod, reserved, n - 7, 0);

    const pos = ALIGN[version];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        fillAlign(mod, reserved, pos[i], pos[j]);
      }
    }

    for (let i = 8; i < n - 8; i++) {
      mod[6][i] = i % 2 === 0 ? 1 : 0;
      mod[i][6] = i % 2 === 0 ? 1 : 0;
      reserved[6][i] = 1;
      reserved[i][6] = 1;
    }

    for (let i = 0; i < 9; i++) {
      reserved[8][i] = 1;
      reserved[i][8] = 1;
    }
    for (let i = 0; i < 8; i++) {
      reserved[8][n - 1 - i] = 1;
      reserved[n - 1 - i][8] = 1;
    }
    reserved[8][6] = 1;
    reserved[6][8] = 1;

    mod[4 * version + 9][8] = 1;
    reserved[4 * version + 9][8] = 1;

    if (version >= 7) {
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 3; c++) {
          reserved[r][n - 11 + c] = 1;
          reserved[n - 11 + c][r] = 1;
        }
      }
    }

    return { mod: mod, reserved: reserved, n: n };
  }

  function placeData(mod, reserved, codewords, remBits) {
    const n = mod.length;
    const bits = [];
    for (let i = 0; i < codewords.length; i++) {
      for (let b = 7; b >= 0; b--) bits.push((codewords[i] >> b) & 1);
    }
    for (let i = 0; i < remBits; i++) bits.push(0);
    let bi = 0;
    let upward = true;
    for (let col = n - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let i = 0; i < n; i++) {
        const row = upward ? n - 1 - i : i;
        for (let k = 0; k < 2; k++) {
          const c = col - k;
          if (!reserved[row][c]) {
            mod[row][c] = bits[bi] || 0;
            bi++;
          }
        }
      }
      upward = !upward;
    }
  }

  function maskFn(id) {
    return [
      function (r, c) { return (r + c) % 2 === 0; },
      function (r) { return r % 2 === 0; },
      function (r, c) { return c % 3 === 0; },
      function (r, c) { return (r + c) % 3 === 0; },
      function (r, c) { return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; },
      function (r, c) { return ((r * c) % 2) + ((r * c) % 3) === 0; },
      function (r, c) { return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0; },
      function (r, c) { return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0; },
    ][id];
  }

  function applyMask(mod, reserved, id) {
    const n = mod.length;
    const fn = maskFn(id);
    const out = mod.map(function (row) { return row.slice(); });
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (!reserved[r][c] && fn(r, c)) out[r][c] ^= 1;
      }
    }
    return out;
  }

  function bchFormat(ecl, mask) {
    let bits = (ECC_BITS[ecl] << 3) | mask;
    let d = bits << 10;
    const gen = 0x537;
    for (let i = 14; i >= 10; i--) {
      if ((d >>> i) & 1) d ^= gen << (i - 10);
    }
    return ((bits << 10) | d) ^ 0x5412;
  }

  function bchVersion(version) {
    let d = version << 12;
    const gen = 0x1f25;
    for (let i = 17; i >= 12; i--) {
      if ((d >>> i) & 1) d ^= gen << (i - 12);
    }
    return (version << 12) | d;
  }

  function drawFormat(mod, ecl, mask) {
    const n = mod.length;
    const bits = bchFormat(ecl, mask);
    const coordsA = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
    ];
    for (let i = 0; i < 15; i++) {
      const bit = (bits >> i) & 1;
      mod[coordsA[i][0]][coordsA[i][1]] = bit;
      if (i < 8) mod[n - 1 - i][8] = bit;
      else mod[8][n - 15 + i] = bit;
    }
  }

  function drawVersion(mod, version) {
    if (version < 7) return;
    const n = mod.length;
    const bits = bchVersion(version);
    for (let i = 0; i < 18; i++) {
      const bit = (bits >> i) & 1;
      const r = Math.floor(i / 3);
      const c = i % 3;
      mod[r][n - 11 + c] = bit;
      mod[n - 11 + c][r] = bit;
    }
  }

  function penalty(mod) {
    const n = mod.length;
    let score = 0;

    function lineScore(get) {
      let run = 1;
      for (let i = 1; i <= n; i++) {
        if (i < n && get(i) === get(i - 1)) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
    }
    for (let r = 0; r < n; r++) lineScore(function (c) { return mod[r][c]; });
    for (let c = 0; c < n; c++) lineScore(function (r) { return mod[r][c]; });

    for (let r = 0; r < n - 1; r++) {
      for (let c = 0; c < n - 1; c++) {
        const v = mod[r][c];
        if (v === mod[r][c + 1] && v === mod[r + 1][c] && v === mod[r + 1][c + 1]) score += 3;
      }
    }

    function finderPenalty(get, len) {
      const row = [];
      for (let i = 0; i < len; i++) row.push(get(i));
      const s = row.join("");
      const patterns = ["00001011101", "10111010000"];
      for (let p = 0; p < patterns.length; p++) {
        let idx = 0;
        while ((idx = s.indexOf(patterns[p], idx)) !== -1) {
          score += 40;
          idx++;
        }
      }
    }
    for (let r = 0; r < n; r++) finderPenalty(function (c) { return mod[r][c]; }, n);
    for (let c = 0; c < n; c++) finderPenalty(function (r) { return mod[r][c]; }, n);

    let dark = 0;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) dark += mod[r][c];
    const pct = (dark * 100) / (n * n);
    score += 10 * Math.floor(Math.abs(pct - 50) / 5);
    return score;
  }

  function encode(text, ecl) {
    ecl = ECC[1][ecl] ? ecl : "M";
    const bytes = Array.from(new TextEncoder().encode(text));
    if (!bytes.length) bytes.push(0);
    const version = chooseVersion(bytes.length, ecl);
    if (!version) {
      throw new Error("Text is too long for this error-correction level (max about 150–270 characters).");
    }
    const data = encodeData(bytes, version, ecl);
    const codewords = makeBlocks(data, version, ecl);
    const built = buildFunction(version);
    placeData(built.mod, built.reserved, codewords, REMAINDER[version]);

    let best = null;
    let bestScore = Infinity;
    let bestMask = 0;
    for (let mask = 0; mask < 8; mask++) {
      const masked = applyMask(built.mod, built.reserved, mask);
      drawFormat(masked, ecl, mask);
      drawVersion(masked, version);
      const score = penalty(masked);
      if (score < bestScore) {
        bestScore = score;
        best = masked;
        bestMask = mask;
      }
    }
    return { modules: best, version: version, ecl: ecl, mask: bestMask, size: best.length };
  }

  function drawCanvas(canvas, qr, scale, quiet) {
    scale = scale || 8;
    quiet = quiet == null ? 4 : quiet;
    const n = qr.size;
    const dim = (n + quiet * 2) * scale;
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, dim, dim);
    ctx.fillStyle = "#000000";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (qr.modules[r][c]) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
  }

  global.ax6qr = { encode: encode, drawCanvas: drawCanvas };
})(window);
