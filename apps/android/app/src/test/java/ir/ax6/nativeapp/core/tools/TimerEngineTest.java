package ir.ax6.nativeapp.core.tools;
import static org.junit.Assert.assertEquals;import org.junit.Test;
public class TimerEngineTest{
 @Test public void formatsTimerCeilingSeconds(){assertEquals("01:01",TimerEngine.formatTimer(60001));}
 @Test public void formatsStopwatchHundredths(){assertEquals("00:01:02.34",TimerEngine.formatStopwatch(62340));}
}