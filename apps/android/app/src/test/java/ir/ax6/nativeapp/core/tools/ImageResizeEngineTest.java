package ir.ax6.nativeapp.core.tools;
import static org.junit.Assert.assertEquals;import org.junit.Test;
public class ImageResizeEngineTest{
 @Test public void keepsAspectRatioWithinTargetBox(){ImageResizeEngine.Dimensions d=ImageResizeEngine.calculate(4000,2000,1000,1000,true);assertEquals(1000,d.width);assertEquals(500,d.height);}
 @Test public void allowsUnlockedDimensions(){ImageResizeEngine.Dimensions d=ImageResizeEngine.calculate(400,200,100,150,false);assertEquals(100,d.width);assertEquals(150,d.height);}
 @Test(expected=IllegalArgumentException.class) public void rejectsOversizedOutput(){ImageResizeEngine.calculate(100,100,9000,100,true);}
}
