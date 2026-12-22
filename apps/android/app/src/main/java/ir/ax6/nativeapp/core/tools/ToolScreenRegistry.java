package ir.ax6.nativeapp.core.tools;

/** Resolves native implementations by stable catalogue ID. */
public final class ToolScreenRegistry {
    private ToolScreenRegistry() { }

    public static ToolScreen create(String toolId) {
        if ("word-counter".equals(toolId)) return new WordCounterScreen();
        if ("password-generator".equals(toolId)) return new PasswordGeneratorScreen();
        return null;
    }

    public static boolean isImplemented(String toolId) {
        return "word-counter".equals(toolId) || "password-generator".equals(toolId);
    }
}
