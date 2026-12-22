package ir.ax6.nativeapp.core.tools;

import android.content.Context;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;
import ir.ax6.nativeapp.R;

public final class ContrastCheckerScreen implements ToolScreen {
    private EditText foreground,background;
    private TextView ratio,sample,aaN,aaL,aaaN,aaaL;
    @Override public View createContent(Context c){
        LinearLayout root=new LinearLayout(c);root.setOrientation(LinearLayout.VERTICAL);
        TextView intro=new TextView(c);intro.setText(R.string.contrast_description);intro.setTextColor(c.getResources().getColor(R.color.text_secondary));root.addView(intro,params());
        foreground=field(c,R.string.contrast_foreground,"#000000");background=field(c,R.string.contrast_background,"#FFFFFF");
        root.addView(foreground,top(c,8));root.addView(background,top(c,8));
        LinearLayout row=new LinearLayout(c);row.setOrientation(LinearLayout.HORIZONTAL);
        Button check=button(c,R.string.contrast_check);Button swap=button(c,R.string.contrast_swap);
        row.addView(check,new LinearLayout.LayoutParams(0,-2,1));row.addView(swap,new LinearLayout.LayoutParams(0,-2,1));root.addView(row,top(c,8));
        ratio=label(c,"",18,true);root.addView(ratio,top(c,12));
        sample=label(c,"AX6 — Sample text",18,true);sample.setPadding(dp(c,14),dp(c,18),dp(c,14),dp(c,18));root.addView(sample,top(c,8));
        aaN=label(c,"",13,false);aaL=label(c,"",13,false);aaaN=label(c,"",13,false);aaaL=label(c,"",13,false);
        root.addView(aaN,top(c,10));root.addView(aaL,top(c,4));root.addView(aaaN,top(c,4));root.addView(aaaL,top(c,4));
        check.setOnClickListener(v->calculate(c));swap.setOnClickListener(v->{String t=foreground.getText().toString();foreground.setText(background.getText());background.setText(t);calculate(c);});
        calculate(c);return root;
    }
    private void calculate(Context c){
        try{
            ColorEngine.Rgb fg=ColorEngine.parseHex(foreground.getText().toString()),bg=ColorEngine.parseHex(background.getText().toString());
            double value=ColorEngine.contrast(fg,bg);ratio.setText(c.getString(R.string.contrast_ratio,String.format(java.util.Locale.ROOT,"%.2f",value)));
            sample.setTextColor(Color.rgb(fg.r,fg.g,fg.b));GradientDrawable d=new GradientDrawable();d.setColor(Color.rgb(bg.r,bg.g,bg.b));d.setCornerRadius(dp(c,12));sample.setBackground(d);
            aaN.setText(status(c,R.string.contrast_aa_normal,value>=4.5));aaL.setText(status(c,R.string.contrast_aa_large,value>=3));aaaN.setText(status(c,R.string.contrast_aaa_normal,value>=7));aaaL.setText(status(c,R.string.contrast_aaa_large,value>=4.5));
        }catch(RuntimeException e){ratio.setText(R.string.color_invalid);sample.setBackgroundColor(Color.TRANSPARENT);}
    }
    private String status(Context c,int label,boolean pass){return c.getString(label)+" — "+c.getString(pass?R.string.contrast_pass:R.string.contrast_fail);}
    private EditText field(Context c,int hint,String value){EditText e=new EditText(c);e.setHint(hint);e.setText(value);e.setSingleLine(true);e.setTextColor(c.getResources().getColor(R.color.text_primary));e.setBackgroundResource(R.drawable.bg_search);return e;}
    private Button button(Context c,int id){Button b=new Button(c);b.setText(id);b.setAllCaps(false);return b;}
    private TextView label(Context c,String s,int size,boolean bold){TextView t=new TextView(c);t.setText(s);t.setTextSize(size);t.setTextColor(c.getResources().getColor(R.color.text_primary));if(bold)t.setTypeface(android.graphics.Typeface.DEFAULT,android.graphics.Typeface.BOLD);return t;}
    private int dp(Context c,int d){return Math.round(d*c.getResources().getDisplayMetrics().density);}
    private LinearLayout.LayoutParams params(){return new LinearLayout.LayoutParams(-1,-2);}
    private LinearLayout.LayoutParams top(Context c,int d){LinearLayout.LayoutParams p=params();p.topMargin=dp(c,d);return p;}
}
