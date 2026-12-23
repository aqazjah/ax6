package ir.ax6.nativeapp.core.catalog;

import android.content.Context;
import ir.ax6.nativeapp.R;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Locale;

public final class ToolCatalog {
    private static final List<ToolDefinition> TOOLS;
    static {
        List<ToolDefinition> t = new ArrayList<>();
        t.add(new ToolDefinition("monitor-test", R.string.tool_monitor_test, R.string.category_utility));
        t.add(new ToolDefinition("password-generator", R.string.tool_password_generator, R.string.category_security));
        t.add(new ToolDefinition("word-counter", R.string.tool_word_counter, R.string.category_text));
        t.add(new ToolDefinition("qr-generator", R.string.tool_qr_generator, R.string.category_utility));
        t.add(new ToolDefinition("unit-converter", R.string.tool_unit_converter, R.string.category_calculation));
        t.add(new ToolDefinition("color-picker", R.string.tool_color_picker, R.string.category_design));
        t.add(new ToolDefinition("json-formatter", R.string.tool_json_formatter, R.string.category_development));
        t.add(new ToolDefinition("bmi-calculator", R.string.tool_bmi_calculator, R.string.category_calculation));
        t.add(new ToolDefinition("percentage-calculator", R.string.tool_percentage_calculator, R.string.category_calculation));
        t.add(new ToolDefinition("age-calculator", R.string.tool_age_calculator, R.string.category_calculation));
        t.add(new ToolDefinition("tip-calculator", R.string.tool_tip_calculator, R.string.category_calculation));
        t.add(new ToolDefinition("base64", R.string.tool_base64, R.string.category_development));
        t.add(new ToolDefinition("uuid-generator", R.string.tool_uuid_generator, R.string.category_development));
        t.add(new ToolDefinition("case-converter", R.string.tool_case_converter, R.string.category_text));
        t.add(new ToolDefinition("url-encoder", R.string.tool_url_encoder, R.string.category_development));
        t.add(new ToolDefinition("timestamp-converter", R.string.tool_timestamp_converter, R.string.category_development));
        t.add(new ToolDefinition("image-resizer", R.string.tool_image_resizer, R.string.category_design));
        t.add(new ToolDefinition("hash-generator", R.string.tool_hash_generator, R.string.category_development));
        t.add(new ToolDefinition("lorem-ipsum", R.string.tool_lorem_ipsum, R.string.category_text));
        t.add(new ToolDefinition("contrast-checker", R.string.tool_contrast_checker, R.string.category_design));
        t.add(new ToolDefinition("random-number", R.string.tool_random_number, R.string.category_calculation));
        t.add(new ToolDefinition("timer-stopwatch", R.string.tool_timer_stopwatch, R.string.category_utility));
        TOOLS = Collections.unmodifiableList(t);
    }
    private ToolCatalog() { }
    public static List<ToolDefinition> all() { return TOOLS; }
    /** Distribution-aware catalogue. The Bazaar hold list is deliberately conservative pending written store clarification. */
    public static List<ToolDefinition> visible(boolean bazaarBuild) {
        if (!bazaarBuild) return TOOLS;
        List<ToolDefinition> visible = new ArrayList<>();
        for (ToolDefinition tool : TOOLS) if (!BazaarToolPolicy.isOnReviewHold(tool.id())) visible.add(tool);
        return Collections.unmodifiableList(visible);
    }
    /** Pure, locale-stable matcher so catalogue search behavior can be unit tested. */
    public static boolean matchesQuery(String id, String title, String category, String query) {
        if (query == null || query.trim().isEmpty()) return true;
        String needle = query.trim().toLowerCase(Locale.ROOT);
        return (id != null && id.toLowerCase(Locale.ROOT).contains(needle))
                || (title != null && title.toLowerCase(Locale.ROOT).contains(needle))
                || (category != null && category.toLowerCase(Locale.ROOT).contains(needle));
    }

    public static List<ToolDefinition> search(Context context, String query) {
        return search(context, query, false);
    }

    public static List<ToolDefinition> search(Context context, String query, boolean bazaarBuild) {
        List<ToolDefinition> source = visible(bazaarBuild);
        if (query == null || query.isEmpty()) return source;
        List<ToolDefinition> found = new ArrayList<>();
        for (ToolDefinition tool : source) {
            String title = context.getString(tool.titleResId()).toLowerCase(Locale.ROOT);
            String category = context.getString(tool.categoryResId()).toLowerCase(Locale.ROOT);
            if (matchesQuery(tool.id(), title, category, query)) found.add(tool);
        }
        return found;
    }
}
