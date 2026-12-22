package ir.ax6.nativeapp.core.tools;

import android.content.Context;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.Gravity;
import android.view.View;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;

import ir.ax6.nativeapp.R;

/** Fully offline native Word Counter screen. */
public final class WordCounterScreen implements ToolScreen {
    private TextView wordsValue;
    private TextView charactersValue;
    private TextView compactCharactersValue;
    private TextView paragraphsValue;
    private TextView readingValue;

    @Override public View createContent(Context context) {
        LinearLayout root = new LinearLayout(context);
        root.setOrientation(LinearLayout.VERTICAL);

        TextView intro = label(context, context.getString(R.string.word_counter_description), 13,
                context.getResources().getColor(R.color.text_secondary), false);
        intro.setPadding(0, 0, 0, dp(context, 12));
        root.addView(intro, matchWrap());

        EditText input = new EditText(context);
        input.setMinLines(7);
        input.setGravity(Gravity.TOP | Gravity.START);
        input.setTextSize(15);
        input.setTextColor(context.getResources().getColor(R.color.text_primary));
        input.setHintTextColor(context.getResources().getColor(R.color.text_secondary));
        input.setHint(R.string.word_counter_input_hint);
        input.setPadding(dp(context, 14), dp(context, 13), dp(context, 14), dp(context, 13));
        input.setBackgroundResource(R.drawable.bg_search);
        input.setInputType(android.text.InputType.TYPE_CLASS_TEXT
                | android.text.InputType.TYPE_TEXT_FLAG_MULTI_LINE
                | android.text.InputType.TYPE_TEXT_FLAG_CAP_SENTENCES);
        root.addView(input, matchWrap());

        TextView statsTitle = label(context, context.getString(R.string.word_counter_stats), 15,
                context.getResources().getColor(R.color.text_primary), true);
        statsTitle.setPadding(0, dp(context, 18), 0, dp(context, 10));
        root.addView(statsTitle, matchWrap());

        wordsValue = new TextView(context);
        charactersValue = new TextView(context);
        compactCharactersValue = new TextView(context);
        paragraphsValue = new TextView(context);
        readingValue = new TextView(context);

        addMetricRow(context, root,
                metric(context, R.string.word_counter_words, wordsValue),
                metric(context, R.string.word_counter_characters, charactersValue));
        addMetricRow(context, root,
                metric(context, R.string.word_counter_no_spaces, compactCharactersValue),
                metric(context, R.string.word_counter_paragraphs, paragraphsValue));

        TextView reading = label(context, "", 12, context.getResources().getColor(R.color.text_secondary), false);
        reading.setPadding(0, dp(context, 10), 0, 0);
        root.addView(reading, matchWrap());
        readingValue.setTag(reading);

        input.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int start, int count, int after) { }
            @Override public void onTextChanged(CharSequence s, int start, int before, int count) {
                update(context, s.toString(), reading);
            }
            @Override public void afterTextChanged(Editable editable) { }
        });
        update(context, "", reading);
        return root;
    }

    private void update(Context context, String text, TextView reading) {
        wordsValue.setText(String.valueOf(WordCounterMetrics.countWords(text)));
        charactersValue.setText(String.valueOf(WordCounterMetrics.countCharacters(text)));
        compactCharactersValue.setText(String.valueOf(WordCounterMetrics.countCharactersWithoutWhitespace(text)));
        paragraphsValue.setText(String.valueOf(WordCounterMetrics.countParagraphs(text)));
        reading.setText(context.getString(R.string.word_counter_reading_time,
                WordCounterMetrics.estimatedReadingMinutes(text)));
    }

    private LinearLayout metric(Context context, int titleRes, TextView value) {
        LinearLayout card = new LinearLayout(context);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setPadding(dp(context, 12), dp(context, 11), dp(context, 12), dp(context, 11));
        GradientDrawable background = new GradientDrawable();
        background.setColor(context.getResources().getColor(R.color.surface_card));
        background.setCornerRadius(dp(context, 14));
        background.setStroke(dp(context, 1), context.getResources().getColor(R.color.outline));
        card.setBackground(background);
        TextView title = label(context, context.getString(titleRes), 11,
                context.getResources().getColor(R.color.text_secondary), false);
        card.addView(title, matchWrap());
        value.setText("0");
        value.setTextSize(22);
        value.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        value.setTextColor(context.getResources().getColor(R.color.primary));
        value.setPadding(0, dp(context, 4), 0, 0);
        card.addView(value, matchWrap());
        return card;
    }

    private void addMetricRow(Context context, LinearLayout root, View first, View second) {
        LinearLayout row = new LinearLayout(context);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.addView(first, new LinearLayout.LayoutParams(0, -2, 1));
        LinearLayout.LayoutParams secondParams = new LinearLayout.LayoutParams(0, -2, 1);
        secondParams.setMarginStart(dp(context, 9));
        row.addView(second, secondParams);
        LinearLayout.LayoutParams rowParams = matchWrap();
        rowParams.bottomMargin = dp(context, 9);
        root.addView(row, rowParams);
    }

    private TextView label(Context context, String value, int size, int color, boolean bold) {
        TextView view = new TextView(context);
        view.setText(value);
        view.setTextSize(size);
        view.setTextColor(color);
        if (bold) view.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        return view;
    }

    private LinearLayout.LayoutParams matchWrap() {
        return new LinearLayout.LayoutParams(-1, -2);
    }

    private int dp(Context context, int value) {
        return Math.round(value * context.getResources().getDisplayMetrics().density);
    }
}
