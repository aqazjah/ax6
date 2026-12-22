package ir.ax6.nativeapp;

import android.app.Activity;
import android.os.Bundle;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;

import ir.ax6.nativeapp.core.catalog.ToolCatalog;
import ir.ax6.nativeapp.core.catalog.ToolDefinition;

import java.util.List;
import java.util.Locale;

public class MainActivity extends Activity {
    private LinearLayout content;
    private EditText search;
    private String tab = "home";

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        setContentView(R.layout.activity_main);
        content = findViewById(R.id.content_container);
        search = findViewById(R.id.search_input);
        findViewById(R.id.nav_home).setOnClickListener(v -> showHome());
        findViewById(R.id.nav_tools).setOnClickListener(v -> showTools(""));
        findViewById(R.id.nav_settings).setOnClickListener(v -> showSettings());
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

    private void showHome() {
        tab = "home";
        search.setVisibility(View.VISIBLE);
        content.removeAllViews();
        heading(getString(R.string.home_title));
        paragraph(getString(R.string.home_subtitle));
        action(getString(R.string.browse_tools), v -> showTools(""));
        heading(getString(R.string.featured_tools));
        addTools(ToolCatalog.all().subList(0, 4));
    }

    private void showTools(String query) {
        tab = "tools";
        search.setVisibility(View.VISIBLE);
        content.removeAllViews();
        heading(getString(R.string.tools_title));
        List<ToolDefinition> matches = ToolCatalog.search(this, query.toLowerCase(Locale.ROOT).trim());
        if (matches.isEmpty()) { paragraph(getString(R.string.no_results)); return; }
        addTools(matches);
    }

    private void showSettings() {
        tab = "settings";
        search.setVisibility(View.GONE);
        content.removeAllViews();
        heading(getString(R.string.settings_title));
        paragraph(getString(R.string.settings_language));
        paragraph(getString(R.string.settings_theme));
        paragraph(getString(R.string.settings_note));
    }

    private void addTools(List<ToolDefinition> tools) {
        for (ToolDefinition tool : tools) {
            Button item = new Button(this);
            item.setAllCaps(false);
            item.setGravity(Gravity.START | Gravity.CENTER_VERTICAL);
            item.setText(tool.titleResId());
            item.setContentDescription(getString(R.string.open_tool_format, getString(tool.titleResId())));
            item.setOnClickListener(v -> {
                content.removeAllViews();
                heading(getString(tool.titleResId()));
                paragraph(getString(R.string.tool_coming_soon));
                action(getString(R.string.back_to_tools), back -> showTools(""));
            });
            content.addView(item, params());
        }
    }

    private void heading(String value) {
        TextView view = new TextView(this);
        view.setText(value);
        view.setTextAppearance(android.R.style.TextAppearance_Material_Headline);
        view.setPadding(0, dp(12), 0, dp(8));
        content.addView(view, params());
    }

    private void paragraph(String value) {
        TextView view = new TextView(this);
        view.setText(value);
        view.setTextAppearance(android.R.style.TextAppearance_Material_Body1);
        view.setPadding(0, dp(4), 0, dp(12));
        content.addView(view, params());
    }

    private void action(String label, View.OnClickListener listener) {
        Button button = new Button(this);
        button.setAllCaps(false);
        button.setText(label);
        button.setOnClickListener(listener);
        content.addView(button, params());
    }

    private LinearLayout.LayoutParams params() {
        return new LinearLayout.LayoutParams(-1, -2);
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }
}
