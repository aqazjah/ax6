package ir.ax6.nativeapp.core.tools;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.text.InputType;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import ir.ax6.nativeapp.R;

/** Native UI for UUID, Lorem Ipsum, case conversion and random integer tools. */
public final class TextUtilityScreen implements ToolScreen {
    private final String toolId;
    private EditText first;
    private EditText second;
    private EditText input;
    private EditText output;
    private TextView result;

    public TextUtilityScreen(String toolId) { this.toolId = toolId; }

    @Override public View createContent(Context context) {
        LinearLayout root = new LinearLayout(context);
        root.setOrientation(LinearLayout.VERTICAL);
        TextView intro = label(context, context.getString(R.string.text_utility_description), 13,
                color(context, R.color.text_secondary), false);
        intro.setPadding(0, 0, 0, dp(context, 12));
        root.addView(intro, params());

        if ("uuid-generator".equals(toolId)) {
            result = label(context, "", 16, color(context, R.color.primary), true);
            result.setTextIsSelectable(true);
            root.addView(result, params());
            root.addView(button(context, R.string.uuid_generate, v -> generateUuid()), withTopMargin(context, 10));
            root.addView(button(context, R.string.text_utility_copy, v -> copy(context, result.getText().toString())), withTopMargin(context, 8));
            generateUuid();
        } else if ("lorem-ipsum".equals(toolId)) {
            first = field(context, R.string.lorem_paragraphs, InputType.TYPE_CLASS_NUMBER);
            first.setText("2");
            root.addView(first, params());
            root.addView(button(context, R.string.text_utility_generate, v -> generateLorem(context)), withTopMargin(context, 10));
            output = outputField(context, true);
            root.addView(output, withTopMargin(context, 10));
            root.addView(button(context, R.string.text_utility_copy, v -> copy(context, output.getText().toString())), withTopMargin(context, 8));
        } else if ("case-converter".equals(toolId)) {
            input = outputField(context, false);
            input.setHint(R.string.case_input_hint);
            input.setMinLines(4);
            root.addView(input, params());
            root.addView(button(context, R.string.case_uppercase, v -> convert(TextUtilityEngine.upper(input.getText().toString()))), withTopMargin(context, 8));
            root.addView(button(context, R.string.case_lowercase, v -> convert(TextUtilityEngine.lower(input.getText().toString()))), withTopMargin(context, 6));
            root.addView(button(context, R.string.case_title, v -> convert(TextUtilityEngine.title(input.getText().toString()))), withTopMargin(context, 6));
            root.addView(button(context, R.string.case_sentence, v -> convert(TextUtilityEngine.sentence(input.getText().toString()))), withTopMargin(context, 6));
            output = outputField(context, true);
            root.addView(output, withTopMargin(context, 10));
            root.addView(button(context, R.string.text_utility_copy, v -> copy(context, output.getText().toString())), withTopMargin(context, 8));
        } else {
            first = field(context, R.string.random_minimum, InputType.TYPE_CLASS_NUMBER | InputType.TYPE_NUMBER_FLAG_SIGNED);
            second = field(context, R.string.random_maximum, InputType.TYPE_CLASS_NUMBER | InputType.TYPE_NUMBER_FLAG_SIGNED);
            first.setText("1");
            second.setText("100");
            root.addView(first, params());
            root.addView(second, withTopMargin(context, 8));
            result = label(context, "", 22, color(context, R.color.primary), true);
            result.setPadding(0, dp(context, 16), 0, 0);
            root.addView(result, params());
            root.addView(button(context, R.string.text_utility_generate, v -> generateRandom(context)), withTopMargin(context, 10));
        }
        return root;
    }

    private void generateUuid() { result.setText(TextUtilityEngine.uuid()); }

    private void generateLorem(Context context) {
        try {
            output.setText(TextUtilityEngine.lorem(parseInt(first)));
        } catch (RuntimeException error) {
            output.setText(context.getString(R.string.calculator_invalid_input));
        }
    }

    private void convert(String value) { output.setText(value); }

    private void generateRandom(Context context) {
        try {
            result.setText(String.valueOf(TextUtilityEngine.randomInt(parseInt(first), parseInt(second))));
        } catch (RuntimeException error) {
            result.setText(context.getString(R.string.random_invalid_range));
        }
    }

    private int parseInt(EditText edit) {
        String value = edit.getText().toString().trim();
        StringBuilder ascii = new StringBuilder();
        for (int i = 0; i < value.length(); i++) {
            char c = value.charAt(i);
            if (c >= '\u06F0' && c <= '\u06F9') c = (char) ('0' + c - '\u06F0');
            else if (c >= '\u0660' && c <= '\u0669') c = (char) ('0' + c - '\u0660');
            ascii.append(c);
        }
        return Integer.parseInt(ascii.toString());
    }

    private void copy(Context context, String value) {
        if (value == null || value.isEmpty()) return;
        ClipboardManager clipboard = (ClipboardManager) context.getSystemService(Context.CLIPBOARD_SERVICE);
        if (clipboard == null) return;
        clipboard.setPrimaryClip(ClipData.newPlainText("AX6", value));
        Toast.makeText(context, R.string.text_utility_copied, Toast.LENGTH_SHORT).show();
    }

    private EditText field(Context context, int hint, int inputType) {
        EditText edit = outputField(context, false);
        edit.setHint(hint);
        edit.setInputType(inputType);
        return edit;
    }

    private EditText outputField(Context context, boolean selectable) {
        EditText edit = new EditText(context);
        edit.setTextSize(14);
        edit.setTextColor(color(context, R.color.text_primary));
        edit.setHintTextColor(color(context, R.color.text_secondary));
        edit.setPadding(dp(context, 12), dp(context, 11), dp(context, 12), dp(context, 11));
        edit.setBackgroundResource(R.drawable.bg_search);
        edit.setSingleLine(false);
        edit.setMinLines(2);
        edit.setGravity(android.view.Gravity.TOP | android.view.Gravity.START);
        edit.setTextIsSelectable(selectable);
        if (selectable) edit.setKeyListener(null);
        return edit;
    }

    private Button button(Context context, int title, android.view.View.OnClickListener listener) {
        Button button = new Button(context);
        button.setText(title);
        button.setAllCaps(false);
        button.setTextColor(color(context, R.color.primary));
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(color(context, R.color.accent_soft));
        bg.setCornerRadius(dp(context, 12));
        button.setBackground(bg);
        button.setOnClickListener(listener);
        return button;
    }

    private TextView label(Context context, String value, int size, int tint, boolean bold) {
        TextView view = new TextView(context);
        view.setText(value);
        view.setTextSize(size);
        view.setTextColor(tint);
        if (bold) view.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        return view;
    }

    private int color(Context context, int id) { return context.getResources().getColor(id); }
    private int dp(Context context, int value) { return Math.round(value * context.getResources().getDisplayMetrics().density); }
    private LinearLayout.LayoutParams params() { return new LinearLayout.LayoutParams(-1, -2); }
    private LinearLayout.LayoutParams withTopMargin(Context context, int margin) {
        LinearLayout.LayoutParams lp = params();
        lp.topMargin = dp(context, margin);
        return lp;
    }
}
