package ir.ax6.nativeapp.core.tools;
import static org.junit.Assert.*;import org.junit.Test;
public class JsonFormatterEngineTest{
 @Test public void formatsAndMinifiesNestedJson(){String s="{\"a\":[1,true,null],\"b\":\"x\"}";assertEquals(s,JsonFormatterEngine.minify(s));assertEquals("object",JsonFormatterEngine.type(s));assertTrue(JsonFormatterEngine.format(s,2,false).contains("\n  \"a\""));}
 @Test(expected=IllegalArgumentException.class) public void rejectsInvalidJson(){JsonFormatterEngine.minify("{bad}");}
 @Test public void escapesStrings(){assertEquals("\"a\\n b\"",JsonFormatterEngine.minify("\"a\\n b\""));}
}