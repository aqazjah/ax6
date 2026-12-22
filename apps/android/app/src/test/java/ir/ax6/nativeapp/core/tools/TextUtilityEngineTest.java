package ir.ax6.nativeapp.core.tools;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import org.junit.Test;

public class TextUtilityEngineTest {
    @Test public void generatesVersionFourUuid() {
        assertTrue(TextUtilityEngine.uuid().matches("[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}"));
    }
    @Test public void generatesRequestedLoremParagraphCount() {
        assertEquals(1, TextUtilityEngine.lorem(1).split("\\n\\n").length);
        assertEquals(3, TextUtilityEngine.lorem(3).split("\\n\\n").length);
    }
    @Test public void convertsCaseVariants() {
        assertEquals("HELLO WORLD", TextUtilityEngine.upper("Hello World"));
        assertEquals("hello world", TextUtilityEngine.lower("Hello World"));
        assertEquals("Hello World", TextUtilityEngine.title("hello world"));
        assertEquals("Don't Stop", TextUtilityEngine.title("don't sTOP"));
        assertEquals("Hello world. Next sentence!", TextUtilityEngine.sentence("hello WORLD. next SENTENCE!"));
    }
    @Test public void randomNumberStaysWithinInclusiveBounds() {
        for (int i = 0; i < 100; i++) {
            int value = TextUtilityEngine.randomInt(-2, 3);
            assertTrue(value >= -2 && value <= 3);
        }
    }
    @Test(expected = IllegalArgumentException.class)
    public void rejectsReversedRandomRange() { TextUtilityEngine.randomInt(5, 4); }
}
