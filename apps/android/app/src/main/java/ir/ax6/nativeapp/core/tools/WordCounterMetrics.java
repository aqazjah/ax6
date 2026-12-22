package ir.ax6.nativeapp.core.tools;

/** Pure text metrics shared by the Word Counter UI and unit tests. */
public final class WordCounterMetrics {
    private WordCounterMetrics() { }

    public static int countWords(String text) {
        if (text == null || text.trim().isEmpty()) return 0;
        return text.trim().split("\\\\s+").length;
    }

    public static int countCharacters(String text) {
        return text == null ? 0 : text.length();
    }

    public static int countCharactersWithoutWhitespace(String text) {
        if (text == null || text.isEmpty()) return 0;
        return text.replaceAll("\\\\s", "").length();
    }

    public static int countParagraphs(String text) {
        if (text == null || text.trim().isEmpty()) return 0;
        return text.trim().split("(?:\\\\r?\\\\n\\\\s*){2,}").length;
    }

    public static int estimatedReadingMinutes(String text) {
        int words = countWords(text);
        return words == 0 ? 0 : Math.max(1, (words + 199) / 200);
    }
}
