package ir.ax6.nativeapp.core.tools;

/** Resolves native implementations by stable catalogue ID. */
public final class ToolScreenRegistry {
    private ToolScreenRegistry() { }

    public static ToolScreen create(String toolId) {
        if ("word-counter".equals(toolId)) return new WordCounterScreen();
        return null;
    }

    public static boolean isImplemented(String toolId) {
        return "word-counter".equals(toolId);
    }
}
