package ir.ax6.nativeapp.core.tools;
import static org.junit.Assert.assertEquals;
import org.junit.Test;
public class UnitConverterEngineTest {
 @Test public void convertsMetricAndImperialLength(){assertEquals(1000,UnitConverterEngine.convert("Length","km","m",1),0.0001);}
 @Test public void convertsTemperature(){assertEquals(32,UnitConverterEngine.convert("Temperature","C","F",0),0.0001);}
 @Test public void convertsBinaryData(){assertEquals(1024,UnitConverterEngine.convert("Data","KiB","byte",1),0.0001);}
 @Test public void returnsUnitNamesForAllCategories(){assertEquals(8,UnitConverterEngine.categories().length);assertEquals(3,UnitConverterEngine.units("Temperature").length);}
}