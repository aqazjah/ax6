package ir.ax6.nativeapp.core.tools;
import static org.junit.Assert.assertTrue;
import org.junit.Test;
public class ToolScreenRegistryTest {
 @Test public void everyCatalogToolHasANativeScreen() {
  String[] ids={"monitor-test","password-generator","word-counter","qr-generator","unit-converter","color-picker","json-formatter","bmi-calculator","percentage-calculator","age-calculator","tip-calculator","base64","uuid-generator","case-converter","url-encoder","timestamp-converter","image-resizer","hash-generator","lorem-ipsum","contrast-checker","random-number","timer-stopwatch"};
  for(String id:ids) assertTrue("Missing native screen for "+id,ToolScreenRegistry.isImplemented(id));
 }
}
