package ir.ax6.nativeapp.core.tools;

import android.app.DatePickerDialog;
import android.content.Context;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.text.InputType;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import ir.ax6.nativeapp.R;
import java.text.DateFormat;
import java.util.Calendar;
import java.util.Locale;

/** Shared native UI for the four simple calculators in this tranche. */
public final class CalculatorScreen implements ToolScreen {
    private final String toolId;
    private EditText first;
    private EditText second;
    private EditText third;
    private TextView output;
    private TextView birthLabel;
    private Calendar birthDate;

    public CalculatorScreen(String toolId) { this.toolId = toolId; }

    @Override public View createContent(Context context) {
        LinearLayout root = new LinearLayout(context);
        root.setOrientation(LinearLayout.VERTICAL);
        TextView intro = label(context, context.getString(R.string.calculator_description), 13,
                color(context, R.color.text_secondary), false);
        intro.setPadding(0, 0, 0, dp(context, 12));
        root.addView(intro, params());

        if ("age-calculator".equals(toolId)) {
            Button choose = button(context, R.string.calculator_select_birth_date);
            root.addView(choose, params());
            birthLabel = label(context, "", 14, color(context, R.color.text_primary), false);
            birthLabel.setPadding(0, dp(context, 12), 0, dp(context, 12));
            root.addView(birthLabel, params());
            choose.setOnClickListener(v -> showDatePicker(context));
        } else {
            if ("bmi-calculator".equals(toolId)) {
                first = field(context, R.string.calculator_weight_kg);
                second = field(context, R.string.calculator_height_cm);
                root.addView(first, params());
                root.addView(second, withTopMargin(context, 8));
            } else if ("percentage-calculator".equals(toolId)) {
                first = field(context, R.string.calculator_percentage);
                second = field(context, R.string.calculator_value);
                root.addView(first, params());
                root.addView(second, withTopMargin(context, 8));
            } else {
                first = field(context, R.string.calculator_bill_amount);
                second = field(context, R.string.calculator_tip_percent);
                third = field(context, R.string.calculator_people);
                root.addView(first, params());
                root.addView(second, withTopMargin(context, 8));
                root.addView(third, withTopMargin(context, 8));
            }
            Button calculate = button(context, R.string.calculator_calculate);
            root.addView(calculate, withTopMargin(context, 12));
            calculate.setOnClickListener(v -> calculate(context));
        }

        output = label(context, "", 15, color(context, R.color.primary), true);
        output.setPadding(0, dp(context, 18), 0, 0);
        root.addView(output, params());
        return root;
    }

    private void showDatePicker(Context context) {
        Calendar now = Calendar.getInstance();
        Calendar initial = birthDate == null ? (Calendar) now.clone() : (Calendar) birthDate.clone();
        DatePickerDialog dialog = new DatePickerDialog(context, (view, year, month, day) -> {
            birthDate = Calendar.getInstance();
            birthDate.clear();
            birthDate.set(year, month, day);
            birthLabel.setText(context.getString(R.string.calculator_birth_date,
                    DateFormat.getDateInstance(DateFormat.MEDIUM, Locale.getDefault()).format(birthDate.getTime())));
            calculate(context);
        }, initial.get(Calendar.YEAR), initial.get(Calendar.MONTH), initial.get(Calendar.DAY_OF_MONTH));
        dialog.getDatePicker().setMaxDate(now.getTimeInMillis());
        dialog.show();
    }

    private void calculate(Context context) {
        try {
            if ("age-calculator".equals(toolId)) {
                if (birthDate == null) throw new IllegalArgumentException("Date required");
                CalculatorEngine.Age age = CalculatorEngine.age(birthDate, Calendar.getInstance());
                output.setText(context.getString(R.string.calculator_age_result, age.years, age.months, age.days));
            } else if ("bmi-calculator".equals(toolId)) {
                double bmi = CalculatorEngine.bmi(parse(first), parse(second));
                int category = bmi < 18.5 ? R.string.calculator_bmi_underweight
                        : bmi < 25 ? R.string.calculator_bmi_normal
                        : bmi < 30 ? R.string.calculator_bmi_overweight : R.string.calculator_bmi_obese;
                output.setText(context.getString(R.string.calculator_bmi_value, number(bmi))
                        + " — " + context.getString(category));
            } else if ("percentage-calculator".equals(toolId)) {
                double percentage = parse(first), value = parse(second);
                output.setText(context.getString(R.string.calculator_percentage_result,
                        number(percentage), number(value), number(CalculatorEngine.percentageOf(percentage, value))));
            } else {
                double peopleValue = parse(third);
                if (peopleValue != Math.rint(peopleValue) || peopleValue > Integer.MAX_VALUE) {
                    throw new IllegalArgumentException("People count must be a whole number");
                }
                CalculatorEngine.TipBreakdown tip = CalculatorEngine.tip(parse(first), parse(second),
                        (int) peopleValue);
                output.setText(context.getString(R.string.calculator_tip_result,
                        number(tip.tip), number(tip.total), number(tip.perPerson)));
            }
        } catch (RuntimeException error) {
            output.setText(error.getMessage() != null && error.getMessage().contains("future")
                    ? context.getString(R.string.calculator_age_future)
                    : context.getString(R.string.calculator_invalid_input));
        }
    }

    private EditText field(Context context, int hint) {
        EditText edit = new EditText(context);
        edit.setSingleLine(true);
        edit.setHint(hint);
        edit.setTextSize(15);
        edit.setTextColor(color(context, R.color.text_primary));
        edit.setHintTextColor(color(context, R.color.text_secondary));
        edit.setInputType(InputType.TYPE_CLASS_NUMBER | InputType.TYPE_NUMBER_FLAG_DECIMAL
                | InputType.TYPE_NUMBER_FLAG_SIGNED);
        edit.setPadding(dp(context, 12), dp(context, 11), dp(context, 12), dp(context, 11));
        edit.setBackgroundResource(R.drawable.bg_search);
        return edit;
    }

    private Button button(Context context, int text) {
        Button button = new Button(context);
        button.setText(text);
        button.setAllCaps(false);
        button.setTextColor(color(context, R.color.primary));
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(color(context, R.color.accent_soft));
        bg.setCornerRadius(dp(context, 12));
        button.setBackground(bg);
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

    private double parse(EditText edit) {
        String value = edit.getText().toString().trim();
        StringBuilder ascii = new StringBuilder();
        for (int i = 0; i < value.length(); i++) {
            char c = value.charAt(i);
            if (c >= '\u06F0' && c <= '\u06F9') c = (char) ('0' + c - '\u06F0');
            else if (c >= '\u0660' && c <= '\u0669') c = (char) ('0' + c - '\u0660');
            else if (c == '\u066B' || c == '٫') c = '.';
            ascii.append(c);
        }
        return Double.parseDouble(ascii.toString());
    }

    private String number(double value) { return String.format(Locale.getDefault(), "%.2f", value); }
    private int color(Context context, int id) { return context.getResources().getColor(id); }
    private int dp(Context context, int value) { return Math.round(value * context.getResources().getDisplayMetrics().density); }
    private LinearLayout.LayoutParams params() { return new LinearLayout.LayoutParams(-1, -2); }
    private LinearLayout.LayoutParams withTopMargin(Context context, int margin) {
        LinearLayout.LayoutParams lp = params();
        lp.topMargin = dp(context, margin);
        return lp;
    }
}
