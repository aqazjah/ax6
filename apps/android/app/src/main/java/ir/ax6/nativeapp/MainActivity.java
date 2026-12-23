package ir.ax6.nativeapp;

import androidx.appcompat.app.AppCompatActivity;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatDelegate;

import android.content.Context;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.view.inputmethod.InputMethodManager;
import android.view.animation.OvershootInterpolator;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.text.Editable;
import android.text.TextWatcher;
import android.text.util.Linkify;
import android.view.Gravity;
import android.widget.FrameLayout;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowInsets;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;

import ir.ax6.nativeapp.core.catalog.ToolCatalog;
import ir.ax6.nativeapp.core.catalog.ToolDefinition;
import ir.ax6.nativeapp.core.tools.ToolScreen;
import ir.ax6.nativeapp.core.tools.ToolScreenRegistry;

import java.util.List;
import java.util.Locale;

public class MainActivity extends AppCompatActivity {
    private LinearLayout content;
    private EditText search;
    private String tab = "home";
    private ToolScreen currentToolScreen;
    private boolean searchExpanded = false;
    private String lastAnimatedTab = "";
    private static final String PREFS = "ax6_preferences";
    private static final String PREF_LANGUAGE = "language";
    private static final String PREF_THEME = "theme";

    @Override protected void attachBaseContext(Context newBase) {
        String language = newBase.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(PREF_LANGUAGE, "");
        if (language == null || language.isEmpty()) { super.attachBaseContext(newBase); return; }
        java.util.Locale locale = new java.util.Locale(language);
        java.util.Locale.setDefault(locale);
        Configuration configuration = new Configuration(newBase.getResources().getConfiguration());
        configuration.setLocale(locale);
        configuration.setLayoutDirection(locale);
        super.attachBaseContext(newBase.createConfigurationContext(configuration));
    }

    @Override protected void onCreate(Bundle state) {
        applySavedTheme();
        super.onCreate(state);
        configureSystemBars();
        setContentView(R.layout.activity_main);
        if (BuildConfig.BAZAAR_BUILD) findViewById(R.id.bazaar_notice).setVisibility(View.VISIBLE);
        applySystemBarInsets();
        content = findViewById(R.id.content_container);
        search = findViewById(R.id.search_input);
        findViewById(R.id.nav_home).setOnClickListener(v -> showHome());
        findViewById(R.id.nav_tools).setOnClickListener(v -> showTools(""));
        findViewById(R.id.nav_settings).setOnClickListener(v -> showSettings());
        findViewById(R.id.search_toggle).setOnClickListener(v -> expandSearch());
        findViewById(R.id.search_close).setOnClickListener(v -> collapseSearch());
        search.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int st, int count, int after) { }
            @Override public void onTextChanged(CharSequence s, int st, int before, int count) {
                if (!s.toString().trim().isEmpty()) showTools(s.toString());
                else if ("tools".equals(tab)) showTools("");
            }
            @Override public void afterTextChanged(Editable e) { }
        });
        showHome();
    }

    @Override protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (currentToolScreen != null) currentToolScreen.onActivityResult(requestCode, resultCode, data);
    }

    private void configureSystemBars() {
        Window window = getWindow();
        window.setStatusBarColor(Color.TRANSPARENT);
        window.setNavigationBarColor(Color.TRANSPARENT);
        if (android.os.Build.VERSION.SDK_INT >= 29) window.setNavigationBarContrastEnforced(false);
        int flags = View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION;
        boolean light = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK)
                != Configuration.UI_MODE_NIGHT_YES;
        if (light && android.os.Build.VERSION.SDK_INT >= 23) flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        if (light && android.os.Build.VERSION.SDK_INT >= 26) flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        window.getDecorView().setSystemUiVisibility(flags);
        if (android.os.Build.VERSION.SDK_INT >= 30) window.setDecorFitsSystemWindows(false);
    }

    private void applySystemBarInsets() {
        View root = findViewById(R.id.root_container);
        final int left = root.getPaddingLeft();
        final int top = root.getPaddingTop();
        final int right = root.getPaddingRight();
        final int bottom = root.getPaddingBottom();
        root.setOnApplyWindowInsetsListener((view, insets) -> {
            int insetLeft;
            int insetTop;
            int insetRight;
            int insetBottom;
            if (android.os.Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets bars = insets.getInsets(
                        WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                insetLeft = bars.left;
                insetTop = bars.top;
                insetRight = bars.right;
                insetBottom = bars.bottom;
            } else {
                insetLeft = insets.getSystemWindowInsetLeft();
                insetTop = insets.getSystemWindowInsetTop();
                insetRight = insets.getSystemWindowInsetRight();
                insetBottom = insets.getSystemWindowInsetBottom();
            }
            view.setPadding(left + insetLeft, top + insetTop,
                    right + insetRight, bottom + insetBottom);
            return insets;
        });
        root.requestApplyInsets();
    }

    private void expandSearch() {
        if (searchExpanded) return;
        searchExpanded = true;
        View brand = findViewById(R.id.header_brand);
        View toggle = findViewById(R.id.search_toggle);
        View close = findViewById(R.id.search_close);
        brand.animate().alpha(0f).scaleX(.92f).setDuration(120).withEndAction(() -> brand.setVisibility(View.GONE)).start();
        toggle.setVisibility(View.GONE);
        search.setVisibility(View.VISIBLE);
        close.setVisibility(View.VISIBLE);
        search.setAlpha(0f); search.setScaleX(.96f);
        search.animate().alpha(1f).scaleX(1f).setDuration(220).setInterpolator(new OvershootInterpolator(1.2f)).start();
        search.requestFocus();
        ((InputMethodManager)getSystemService(INPUT_METHOD_SERVICE)).showSoftInput(search, InputMethodManager.SHOW_IMPLICIT);
        showTools(search.getText().toString());
    }

    private void collapseSearch() {
        if (!searchExpanded) return;
        searchExpanded = false;
        ((InputMethodManager)getSystemService(INPUT_METHOD_SERVICE)).hideSoftInputFromWindow(search.getWindowToken(), 0);
        search.setText("");
        search.setVisibility(View.GONE);
        findViewById(R.id.search_close).setVisibility(View.GONE);
        View brand = findViewById(R.id.header_brand);
        View toggle = findViewById(R.id.search_toggle);
        brand.setVisibility(View.VISIBLE); brand.setAlpha(0f); brand.setScaleX(.96f);
        brand.animate().alpha(1f).scaleX(1f).setDuration(220).setInterpolator(new OvershootInterpolator(1.15f)).start();
        toggle.setVisibility(View.VISIBLE);
        toggle.setScaleX(.85f); toggle.setScaleY(.85f);
        toggle.animate().scaleX(1f).scaleY(1f).setDuration(220).setInterpolator(new OvershootInterpolator(2f)).start();
        if ("tools".equals(tab)) showTools("");
    }

    private void applySavedTheme() {
        String mode = getSharedPreferences(PREFS, MODE_PRIVATE).getString(PREF_THEME, "system");
        int nightMode = "light".equals(mode) ? AppCompatDelegate.MODE_NIGHT_NO
                : "dark".equals(mode) ? AppCompatDelegate.MODE_NIGHT_YES : AppCompatDelegate.MODE_NIGHT_FOLLOW_SYSTEM;
        AppCompatDelegate.setDefaultNightMode(nightMode);
    }

    private void chooseLanguage() {
        String current = getSharedPreferences(PREFS, MODE_PRIVATE).getString(PREF_LANGUAGE, "");
        String[] labels = {getString(R.string.language_system), getString(R.string.language_english), getString(R.string.language_persian)};
        int selected = "en".equals(current) ? 1 : "fa".equals(current) ? 2 : 0;
        new AlertDialog.Builder(this).setTitle(R.string.settings_language)
                .setSingleChoiceItems(labels, selected, (dialog, which) -> {
                    String next = which == 1 ? "en" : which == 2 ? "fa" : "";
                    getSharedPreferences(PREFS, MODE_PRIVATE).edit().putString(PREF_LANGUAGE, next).apply();
                    dialog.dismiss(); recreate();
                }).setNegativeButton(android.R.string.cancel, null).show();
    }

    private void chooseTheme() {
        String current = getSharedPreferences(PREFS, MODE_PRIVATE).getString(PREF_THEME, "system");
        String[] labels = {getString(R.string.theme_system), getString(R.string.theme_light), getString(R.string.theme_dark)};
        int selected = "light".equals(current) ? 1 : "dark".equals(current) ? 2 : 0;
        new AlertDialog.Builder(this).setTitle(R.string.settings_theme)
                .setSingleChoiceItems(labels, selected, (dialog, which) -> {
                    String next = which == 1 ? "light" : which == 2 ? "dark" : "system";
                    getSharedPreferences(PREFS, MODE_PRIVATE).edit().putString(PREF_THEME, next).apply();
                    dialog.dismiss(); applySavedTheme();
                }).setNegativeButton(android.R.string.cancel, null).show();
    }

    private void showHome() {
        currentToolScreen = null;
        tab = "home";
        if (searchExpanded) collapseSearch();
        content.removeAllViews();
        addHero();
        sectionTitle(getString(R.string.featured_tools));
        addTools(ToolCatalog.visible(BuildConfig.BAZAAR_BUILD).subList(0, Math.min(4, ToolCatalog.visible(BuildConfig.BAZAAR_BUILD).size())));
        sectionTitle(getString(R.string.tools_title));
        TextView count = text(getString(R.string.all_tools_count, ToolCatalog.visible(BuildConfig.BAZAAR_BUILD).size()), 12, color(R.color.text_secondary), false);
        count.setPadding(0, dp(2), 0, dp(10));
        content.addView(count);
        action(getString(R.string.browse_tools), ignored -> showTools(""));
        updateNavigation();
    }

    private void addHero() {
        LinearLayout hero = column();
        hero.setPadding(dp(20), dp(22), dp(20), dp(22));
        hero.setBackgroundResource(R.drawable.bg_hero);
        TextView kicker = text(getString(R.string.hero_kicker), 10, color(R.color.primary), true);
        kicker.setAlpha(.78f);
        hero.addView(kicker, params());
        TextView title = text(getString(R.string.hero_title), 25, color(R.color.text_primary), true);
        title.setPadding(0, dp(10), 0, dp(7));
        hero.addView(title, params());
        TextView subtitle = text(getString(R.string.hero_subtitle), 13, color(R.color.text_secondary), false);
        subtitle.setAlpha(1f);
        hero.addView(subtitle, params());
        LinearLayout.LayoutParams lp = params();
        lp.bottomMargin = dp(18);
        content.addView(hero, lp);
    }

    private void showTools(String query) {
        currentToolScreen = null;
        tab = "tools";
        content.removeAllViews();
        sectionTitle(getString(R.string.tools_title));
        List<ToolDefinition> matches = ToolCatalog.search(this, query.toLowerCase(Locale.ROOT).trim(), BuildConfig.BAZAAR_BUILD);
        TextView count = text(getString(R.string.all_tools_count, matches.size()), 12, color(R.color.text_secondary), false);
        count.setPadding(0, 0, 0, dp(12));
        content.addView(count);
        if (matches.isEmpty()) {
            TextView empty = text(getString(R.string.no_results), 14, color(R.color.text_secondary), false);
            empty.setPadding(0, dp(24), 0, dp(24));
            content.addView(empty);
        } else {
            addTools(matches);
        }
        updateNavigation();
    }

    private void showSettings() {
        currentToolScreen = null;
        tab = "settings";
        if (searchExpanded) collapseSearch();
        content.removeAllViews();
        sectionTitle(getString(R.string.settings_title));
        String language = getSharedPreferences(PREFS, MODE_PRIVATE).getString(PREF_LANGUAGE, "");
        String languageValue = "fa".equals(language) ? getString(R.string.language_persian) : "en".equals(language) ? getString(R.string.language_english) : getString(R.string.language_system);
        String theme = getSharedPreferences(PREFS, MODE_PRIVATE).getString(PREF_THEME, "system");
        String themeValue = "light".equals(theme) ? getString(R.string.theme_light) : "dark".equals(theme) ? getString(R.string.theme_dark) : getString(R.string.theme_system);
        settingRow("🌐", getString(R.string.settings_language), languageValue, v -> chooseLanguage());
        settingRow("◐", getString(R.string.settings_theme), themeValue, v -> chooseTheme());
        settingRow("✦", getString(R.string.settings_about), getString(R.string.app_description), v -> showAboutDialog());
        updateNavigation();
    }

    private void settingRow(String icon, String title, String subtitle, View.OnClickListener listener) {
        LinearLayout row = row();
        row.setGravity(Gravity.CENTER_VERTICAL);
        row.setPadding(dp(14), dp(14), dp(14), dp(14));
        row.setBackground(cardBackground());
        if (listener != null) { row.setClickable(true); row.setFocusable(true); row.setOnClickListener(listener); }
        TextView glyph = iconTile(icon, color(R.color.accent_soft), color(R.color.primary));
        row.addView(glyph, new LinearLayout.LayoutParams(dp(44), dp(44)));
        LinearLayout labels = column();
        labels.setPadding(dp(12), 0, dp(8), 0);
        labels.addView(text(title, 14, color(R.color.text_primary), true), params());
        TextView detail = text(subtitle, 11, color(R.color.text_secondary), false);
        detail.setPadding(0, dp(4), 0, 0);
        labels.addView(detail, params());
        row.addView(labels, new LinearLayout.LayoutParams(0, -2, 1));
        LinearLayout.LayoutParams lp = params();
        lp.bottomMargin = dp(10);
        content.addView(row, lp);
    }

    private void showAboutDialog() {
        TextView details = text(getString(R.string.app_description) + "\n\n"
                + "https://ax6.ir\n"
                + "https://aghazjah.ir\n\n"
                + getString(R.string.app_developer), 14, color(R.color.text_primary), false);
        details.setAutoLinkMask(Linkify.WEB_URLS);
        details.setLinksClickable(true);
        details.setPadding(dp(22), dp(12), dp(22), dp(12));
        new AlertDialog.Builder(this).setTitle(R.string.settings_about)
                .setView(details).setPositiveButton(android.R.string.ok, null).show();
    }

    private void addTools(List<ToolDefinition> tools) {
        for (ToolDefinition tool : tools) {
            LinearLayout card = row();
            card.setGravity(Gravity.CENTER_VERTICAL);
            card.setPadding(dp(13), dp(12), dp(13), dp(12));
            card.setBackground(cardBackground());
            String glyph = iconFor(tool);
            TextView icon = iconTile(glyph, color(R.color.accent_soft), color(R.color.primary));
            card.addView(icon, new LinearLayout.LayoutParams(dp(46), dp(46)));
            LinearLayout labels = column();
            labels.setPadding(dp(12), 0, dp(6), 0);
            labels.addView(text(getString(tool.titleResId()), 14, color(R.color.text_primary), true), params());
            TextView category = text(getString(tool.categoryResId()), 11, color(R.color.text_secondary), false);
            category.setPadding(0, dp(4), 0, 0);
            labels.addView(category, params());
            card.addView(labels, new LinearLayout.LayoutParams(0, -2, 1));
            TextView arrow = text("›", 24, color(R.color.text_secondary), false);
            card.addView(arrow, new LinearLayout.LayoutParams(dp(22), -2));
            card.setContentDescription(getString(R.string.open_tool_format, getString(tool.titleResId())));
            card.setFocusable(true);
            card.setClickable(true);
            card.setOnClickListener(v -> openTool(tool));
            LinearLayout.LayoutParams lp = params();
            lp.bottomMargin = dp(9);
            content.addView(card, lp);
        }
    }

    private void openTool(ToolDefinition tool) {
        tab = "tools";
        if (searchExpanded) collapseSearch();
        content.removeAllViews();
        sectionTitle(getString(tool.titleResId()));
        ToolScreen screen = ToolScreenRegistry.create(tool.id());
        currentToolScreen = screen;
        if (screen == null) {
            TextView message = text(getString(R.string.tool_coming_soon), 14,
                    color(R.color.text_secondary), false);
            message.setPadding(0, dp(8), 0, dp(20));
            content.addView(message, params());
        } else {
            content.addView(screen.createContent(this), params());
        }
        action(getString(R.string.back_to_tools), ignored -> showTools(""));
        updateNavigation();
    }

    private String iconFor(ToolDefinition tool) {
        int category = tool.categoryResId();
        if (category == R.string.category_text) return "✎";
        if (category == R.string.category_development) return "{ }";
        if (category == R.string.category_calculation) return "＋";
        if (category == R.string.category_design) return "◈";
        if (category == R.string.category_security) return "⌑";
        return "✦";
    }

    private void sectionTitle(String value) {
        TextView heading = text(value, 18, color(R.color.text_primary), true);
        heading.setPadding(0, dp(8), 0, dp(11));
        content.addView(heading, params());
    }

    private void action(String label, View.OnClickListener listener) {
        TextView button = text(label + "  →", 14, color(R.color.primary), true);
        button.setGravity(Gravity.CENTER);
        button.setPadding(dp(14), dp(13), dp(14), dp(13));
        button.setBackground(rounded(color(R.color.accent_soft), dp(12)));
        button.setFocusable(true);
        button.setClickable(true);
        button.setOnClickListener(listener);
        LinearLayout.LayoutParams lp = params();
        lp.topMargin = dp(4);
        content.addView(button, lp);
    }

    private TextView iconTile(String value, int background, int foreground) {
        TextView icon = text(value, 19, foreground, true);
        icon.setGravity(Gravity.CENTER);
        icon.setBackground(rounded(background, dp(14)));
        return icon;
    }

    private TextView text(String value, int size, int textColor, boolean bold) {
        TextView view = new TextView(this);
        view.setText(value);
        view.setTextSize(size);
        view.setTextColor(textColor);
        if (bold) view.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        view.setGravity(Gravity.CENTER_VERTICAL);
        return view;
    }

    private LinearLayout column() {
        LinearLayout layout = new LinearLayout(this);
        layout.setOrientation(LinearLayout.VERTICAL);
        return layout;
    }

    private LinearLayout row() {
        LinearLayout layout = new LinearLayout(this);
        layout.setOrientation(LinearLayout.HORIZONTAL);
        return layout;
    }

    private GradientDrawable rounded(int fill, int radius) {
        GradientDrawable drawable = new GradientDrawable();
        drawable.setColor(fill);
        drawable.setCornerRadius(radius);
        return drawable;
    }

    private GradientDrawable cardBackground() {
        GradientDrawable drawable = rounded(color(R.color.surface_card), dp(17));
        drawable.setStroke(dp(1), color(R.color.outline));
        return drawable;
    }

    private int color(int id) {
        return getResources().getColor(id);
    }

    private LinearLayout.LayoutParams params() {
        return new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private void updateNavigation() {
        boolean animate = !tab.equals(lastAnimatedTab);
        setNav(R.id.nav_home, "home", "⌂", animate);
        setNav(R.id.nav_tools, "tools", "▦", animate);
        setNav(R.id.nav_settings, "settings", "⚙", animate);
        lastAnimatedTab = tab;
    }

    private void setNav(int id, String key, String glyph, boolean animate) {
        TextView item = findViewById(id);
        boolean active = tab.equals(key);
        item.setText(glyph + "\n" + getString(id == R.id.nav_home ? R.string.nav_home : id == R.id.nav_tools ? R.string.nav_tools : R.string.nav_settings));
        item.setTextColor(color(active ? R.color.primary : R.color.text_secondary));
        item.setTypeface(Typeface.DEFAULT, active ? Typeface.BOLD : Typeface.NORMAL);
        GradientDrawable frame = rounded(color(active ? R.color.accent_soft : R.color.nav_surface), dp(15));
        frame.setStroke(dp(1), color(active ? R.color.primary : R.color.outline));
        item.setBackground(frame);
        item.setPadding(dp(3), dp(2), dp(3), dp(2));
        item.animate().cancel();
        if (active && animate) {
            item.setScaleX(.90f); item.setScaleY(.90f); item.setAlpha(.82f);
            item.animate().scaleX(1f).scaleY(1f).alpha(1f).setDuration(280)
                    .setInterpolator(new OvershootInterpolator(1.8f)).start();
        } else {
            item.setScaleX(1f); item.setScaleY(1f); item.setAlpha(1f);
        }
        item.setContentDescription(item.getText().toString().replace("\n", " "));
    }
}
