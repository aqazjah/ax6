(function (global) {
  "use strict";

  function md5(bytes) {
    const n = bytes.length;
    const bitLen = n * 8;
    const padded = (((n + 8) >>> 6) + 1) * 16;
    const words = new Int32Array(padded);
    for (let i = 0; i < n; i++) words[i >> 2] |= bytes[i] << ((i % 4) * 8);
    words[n >> 2] |= 0x80 << ((n % 4) * 8);
    words[padded - 2] = bitLen;
    words[padded - 1] = Math.floor(bitLen / 0x100000000) || 0;

    let a = 1732584193;
    let b = -271733879;
    let c = -1732584194;
    let d = 271733878;

    const S = [
      7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
      5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
      4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
      6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
    ];
    const K = new Int32Array(64);
    for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0;

    function rotl(x, n) {
      return (x << n) | (x >>> (32 - n));
    }

    for (let i = 0; i < padded; i += 16) {
      let A = a, B = b, C = c, D = d;
      for (let j = 0; j < 64; j++) {
        let F, g;
        if (j < 16) {
          F = (B & C) | (~B & D);
          g = j;
        } else if (j < 32) {
          F = (D & B) | (~D & C);
          g = (5 * j + 1) % 16;
        } else if (j < 48) {
          F = B ^ C ^ D;
          g = (3 * j + 5) % 16;
        } else {
          F = C ^ (B | ~D);
          g = (7 * j) % 16;
        }
        const temp = D;
        D = C;
        C = B;
        B = (B + rotl((A + F + K[j] + words[i + g]) | 0, S[j])) | 0;
        A = temp;
      }
      a = (a + A) | 0;
      b = (b + B) | 0;
      c = (c + C) | 0;
      d = (d + D) | 0;
    }

    const out = [a, b, c, d];
    let hex = "";
    for (let i = 0; i < 4; i++) {
      const v = out[i];
      for (let j = 0; j < 4; j++) hex += ("0" + ((v >>> (j * 8)) & 255).toString(16)).slice(-2);
    }
    return hex;
  }

  global.ax6Md5 = md5;
})(window);
