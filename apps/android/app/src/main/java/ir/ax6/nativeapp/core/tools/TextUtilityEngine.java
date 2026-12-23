package ir.ax6.nativeapp.core.tools;

import java.util.Locale;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;

/** Pure helpers for local text and utility tools. */
public final class TextUtilityEngine {
    private static final String[] LOREM = {
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.",
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
        "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    };

    private TextUtilityEngine() { }

    public static String uuid() { return UUID.randomUUID().toString(); }

    public static String lorem(int paragraphs) {
        if (paragraphs < 1 || paragraphs > 8) throw new IllegalArgumentException("Paragraph count must be 1–8");
        StringBuilder result = new StringBuilder();
        for (int i = 0; i < paragraphs; i++) {
            if (i > 0) result.append("\n\n");
            result.append(LOREM[i % LOREM.length]);
        }
        return result.toString();
    }

    public static String upper(String value) { return value == null ? "" : value.toUpperCase(Locale.ROOT); }
    public static String lower(String value) { return value == null ? "" : value.toLowerCase(Locale.ROOT); }

    public static String title(String value) {
        if (value == null || value.isEmpty()) return "";
        StringBuilder result = new StringBuilder(value.length());
        boolean capitalize = true;
        for (int i = 0; i < value.length(); i++) {
            char c = value.charAt(i);
            result.append(capitalize ? Character.toTitleCase(c) : Character.toLowerCase(c));
            capitalize = !Character.isLetterOrDigit(c) && c != 39 && c != 0x2019;
        }
        return result.toString();
    }

    public static String sentence(String value) {
        if (value == null || value.isEmpty()) return "";
        String lower = lower(value);
        StringBuilder result = new StringBuilder(lower);
        boolean capitalize = true;
        for (int i = 0; i < result.length(); i++) {
            char c = result.charAt(i);
            if (capitalize && Character.isLetter(c)) {
                result.setCharAt(i, Character.toTitleCase(c));
                capitalize = false;
            } else if (c == '.' || c == '!' || c == '?') {
                capitalize = true;
            }
        }
        return result.toString();
    }

    public static int randomInt(int minimum, int maximum) {
        if (minimum > maximum) throw new IllegalArgumentException("Minimum exceeds maximum");
        long value = ThreadLocalRandom.current().nextLong((long) minimum, (long) maximum + 1L);
        return (int) value;
    }
}
