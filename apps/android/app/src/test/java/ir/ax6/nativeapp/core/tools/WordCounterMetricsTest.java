package ir.ax6.nativeapp.core.tools;

import static org.junit.Assert.assertEquals;
import org.junit.Test;

public class WordCounterMetricsTest {
    @Test public void emptyTextHasZeroMetrics() {
        assertEquals(0, WordCounterMetrics.countWords("  \n  "));
        assertEquals(0, WordCounterMetrics.countParagraphs(""));
        assertEquals(0, WordCounterMetrics.estimatedReadingMinutes(""));
    }

    @Test public void countsWhitespaceSeparatedWords() {
        assertEquals(4, WordCounterMetrics.countWords("one  two\\nthree\\tfour"));
    }

    @Test public void countsCharactersAndWhitespaceSeparately() {
        assertEquals(7, WordCounterMetrics.countCharacters("a b\\ncd"));
        assertEquals(4, WordCounterMetrics.countCharactersWithoutWhitespace("a b\\ncd"));
    }

    @Test public void countsParagraphsSeparatedByBlankLines() {
        assertEquals(2, WordCounterMetrics.countParagraphs("first paragraph\\n\\nsecond paragraph"));
    }

    @Test public void estimatesReadingTimeAtTwoHundredWordsPerMinute() {
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < 201; i++) text.append("word ");
        assertEquals(2, WordCounterMetrics.estimatedReadingMinutes(text.toString()));
    }
}
