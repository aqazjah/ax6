package ir.ax6.nativeapp.core.tools;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.res.ColorStateList;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.SeekBar;
import android.widget.TextView;
import android.widget.Toast;

import ir.ax6.nativeapp.R;

/** Fully offline random password generator backed by SecureRandom. */
public final class PasswordGeneratorScreen implements ToolScreen {
    private int length = 20;
    private TextView lengthValue;
    private EditText output;
    private CheckBox lowercase;
    private CheckBox uppercase;
    private CheckBox numbers;
    private CheckBox symbols;

    @Override public View createContent(Context context) {
        LinearLayout root = new LinearLayout(context);
        root.setOrientation(LinearLayout.VERTICAL);
        TextView intro = label(context, context.getString(R.string.password_generator_description), 13,
                color(context, R.color.text_secondary), false);
        intro.setPadding(0, 0, 0, dp(context, 12));
        root.addView(intro, params());

        LinearLayout lengthRow = new LinearLayout(context);
        lengthRow.setGravity(Gravity.CENTER_VERTICAL);
        TextView lengthTitle = label(context, context.getString(R.string.password_generator_length), 14,
                color(context, R.color.text_primary), true);
        lengthRow.addView(lengthTitle, new LinearLayout.LayoutParams(0, -2, 1));
        lengthValue = label(context, String.valueOf(length), 16, color(context, R.color.primary), true);
        lengthRow.addView(lengthValue, params());
        root.addView(lengthRow, params());

        SeekBar lengthBar = new SeekBar(context);
        lengthBar.setMax(56);
        lengthBar.setProgress(length - 8);
        lengthBar.setProgressTintList(ColorStateList.valueOf(color(context, R.color.primary)));
        lengthBar.setThumbTintList(ColorStateList.valueOf(color(context, R.color.primary)));
        root.addView(lengthBar, params());
        lengthBar.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
            @Override public void onProgressChanged(SeekBar seekBar, int progress, boolean fromUser) {
                length = progress + 8;
                lengthValue.setText(String.valueOf(length));
            }
            @Override public void onStartTrackingTouch(SeekBar seekBar) { }
            @Override public void onStopTrackingTouch(SeekBar seekBar) { }
        });

        lowercase = option(context, R.string.password_generator_lowercase, true);
        uppercase = option(context, R.string.password_generator_uppercase, true);
        numbers = option(context, R.string.password_generator_numbers, true);
        symbols = option(context, R.string.password_generator_symbols, true);
        root.addView(lowercase, params());
        root.addView(uppercase, params());
        root.addView(numbers, params());
        root.addView(symbols, params());

        output = new EditText(context);
        output.setSingleLine(true);
        output.setTextSize(16);
        output.setTypeface(Typeface.MONOSPACE, Typeface.BOLD);
        output.setTextColor(color(context, R.color.text_primary));
        output.setSelectAllOnFocus(true);
        output.setTextIsSelectable(true);
        output.setInputType(android.text.InputType.TYPE_CLASS_TEXT
                | android.text.InputType.TYPE_TEXT_VARIATION_VISIBLE_PASSWORD);
        output.setPadding(dp(context, 12), dp(context, 12), dp(context, 12), dp(context, 12));
        output.setBackgroundResource(R.drawable.bg_search);
        LinearLayout.LayoutParams outputParams = params();
        outputParams.topMargin = dp(context, 12);
        root.addView(output, outputParams);

        Button generate = actionButton(context, R.string.password_generator_generate);
        LinearLayout.LayoutParams generateParams = params();
        generateParams.topMargin = dp(context, 12);
        root.addView(generate, generateParams);
        generate.setOnClickListener(v -> regenerate(context));

        Button copy = actionButton(context, R.string.password_generator_copy);
        LinearLayout.LayoutParams copyParams = params();
        copyParams.topMargin = dp(context, 8);
        root.addView(copy, copyParams);
        copy.setOnClickListener(v -> copyPassword(context));
        regenerate(context);
        return root;
    }

    private void regenerate(Context context) {
        try {
            output.setText(PasswordGeneratorEngine.generate(length,
                    lowercase.isChecked(), uppercase.isChecked(),
                    numbers.isChecked(), symbols.isChecked()));
        } catch (IllegalArgumentException error) {
            output.setText("");
            Toast.makeText(context, R.string.password_generator_select_options, Toast.LENGTH_SHORT).show();
        }
    }

    private void copyPassword(Context context) {
        String value = output.getText().toString();
        if (value.isEmpty()) return;
        ClipboardManager clipboard = (ClipboardManager) context.getSystemService(Context.CLIPBOARD_SERVICE);
        if (clipboard == null) return;
        clipboard.setPrimaryClip(ClipData.newPlainText("AX6 password", value));
        Toast.makeText(context, R.string.password_generator_copied, Toast.LENGTH_SHORT).show();
    }

    private CheckBox option(Context context, int text, boolean checked) {
        CheckBox box = new CheckBox(context);
        box.setText(text);
        box.setTextSize(14);
        box.setTextColor(color(context, R.color.text_primary));
        box.setButtonTintList(ColorStateList.valueOf(color(context, R.color.primary)));
        box.setChecked(checked);
        return box;
    }

    private Button actionButton(Context context, int text) {
        Button button = new Button(context);
        button.setText(text);
        button.setAllCaps(false);
        button.setTextColor(color(context, R.color.primary));
        GradientDrawable background = new GradientDrawable();
        background.setColor(color(context, R.color.accent_soft));
        background.setCornerRadius(dp(context, 12));
        button.setBackground(background);
        return button;
    }

    private TextView label(Context context, String value, int size, int textColor, boolean bold) {
        TextView view = new TextView(context);
        view.setText(value);
        view.setTextSize(size);
        view.setTextColor(textColor);
        if (bold) view.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        return view;
    }

    private int color(Context context, int id) { return context.getResources().getColor(id); }
    private int dp(Context context, int value) {
        return Math.round(value * context.getResources().getDisplayMetrics().density);
    }
    private LinearLayout.LayoutParams params() { return new LinearLayout.LayoutParams(-1, -2); }
}
