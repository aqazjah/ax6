package ir.ax6.nativeapp.core.tools;

/** Resolves native implementations by stable catalogue ID. */
public final class ToolScreenRegistry {
    private ToolScreenRegistry() { }

    public static ToolScreen create(String toolId) {
        if ("word-counter".equals(toolId)) return new WordCounterScreen();
        if ("password-generator".equals(toolId)) return new PasswordGeneratorScreen();
        if ("bmi-calculator".equals(toolId)) return new CalculatorScreen("bmi-calculator");
        if ("percentage-calculator".equals(toolId)) return new CalculatorScreen("percentage-calculator");
        if ("age-calculator".equals(toolId)) return new CalculatorScreen("age-calculator");
        if ("tip-calculator".equals(toolId)) return new CalculatorScreen("tip-calculator");
        if ("uuid-generator".equals(toolId)) return new TextUtilityScreen("uuid-generator");
        if ("lorem-ipsum".equals(toolId)) return new TextUtilityScreen("lorem-ipsum");
        if ("case-converter".equals(toolId)) return new TextUtilityScreen("case-converter");
        if ("random-number".equals(toolId)) return new TextUtilityScreen("random-number");
        if ("unit-converter".equals(toolId)) return new UnitConverterScreen();
        if ("timestamp-converter".equals(toolId)) return new TimestampConverterScreen();
        if ("color-picker".equals(toolId)) return new ColorPickerScreen();
        if ("contrast-checker".equals(toolId)) return new ContrastCheckerScreen();
        if ("json-formatter".equals(toolId)) return new JsonFormatterScreen();
        if ("base64".equals(toolId)) return new Base64Screen();
        if ("url-encoder".equals(toolId)) return new UrlEncoderScreen();
        if ("hash-generator".equals(toolId)) return new HashGeneratorScreen();
        if ("timer-stopwatch".equals(toolId)) return new TimerStopwatchScreen();
        if ("monitor-test".equals(toolId)) return new MonitorTestScreen();
        if ("qr-generator".equals(toolId)) return new QrGeneratorScreen();
        if ("image-resizer".equals(toolId)) return new ImageResizerScreen();
        return null;
    }

    public static boolean isImplemented(String toolId) {
        return "word-counter".equals(toolId) || "password-generator".equals(toolId);
    }
}
