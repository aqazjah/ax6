package ir.ax6.nativeapp.core.tools;
import static org.junit.Assert.assertEquals;
import org.junit.Test;
public class ColorEngineTest {
 @Test public void parsesShortAndLongHex(){assertEquals("#AABBCC",ColorEngine.hex(ColorEngine.parseHex("#abc")));assertEquals("#AABBCC",ColorEngine.hex(ColorEngine.parseHex("AABBCC")));}
 @Test public void calculatesBlackWhiteContrast(){assertEquals(21.0,ColorEngine.contrast(ColorEngine.parseHex("#000"),ColorEngine.parseHex("#fff")),0.01);}
 @Test public void roundTripsRgbHsl(){ColorEngine.Rgb rgb=ColorEngine.parseHex("#3DD6C6");ColorEngine.Hsl h=ColorEngine.toHsl(rgb);ColorEngine.Rgb roundTrip=ColorEngine.fromHsl(h.h,h.s,h.l);assertEquals(rgb.r,roundTrip.r,1);assertEquals(rgb.g,roundTrip.g,1);assertEquals(rgb.b,roundTrip.b,1);}
}