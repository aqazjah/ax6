package ir.ax6.nativeapp.core.tools;
import static org.junit.Assert.assertEquals;
import java.util.Date;
import org.junit.Test;
public class TimestampConverterEngineTest {
 @Test public void convertsSecondsAndMilliseconds(){assertEquals(1000,TimestampConverterEngine.fromUnix("1",false).getTime());assertEquals(1000,TimestampConverterEngine.fromUnix("1000",true).getTime());}
 @Test public void formatsIsoInUtc(){assertEquals("1970-01-01T00:00:00.000Z",TimestampConverterEngine.toIso(new Date(0)));}
 @Test public void floorsNegativeUnixSeconds(){assertEquals(-1,TimestampConverterEngine.toUnixSeconds(new Date(-1)));}
 @Test public void roundTripsIso() throws Exception{Date date=new Date(1700000000123L);assertEquals(date,TimestampConverterEngine.fromIso(TimestampConverterEngine.toIso(date)));}
}