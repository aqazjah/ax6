package ir.ax6.nativeapp.core.tools;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.SeekBar;
import android.widget.TextView;
import android.widget.Toast;
import ir.ax6.nativeapp.R;

public final class ColorPickerScreen implements ToolScreen {
    private EditText hex;
    private TextView preview,rgbText,hslText;
    private SeekBar red,green,blue;
    private boolean updating;
    @Override public View createContent(Context c){
        LinearLayout root=new LinearLayout(c);root.setOrientation(LinearLayout.VERTICAL);
        TextView intro=new TextView(c);intro.setText(R.string.color_description);intro.setTextColor(c.getResources().getColor(R.color.text_secondary));root.addView(intro,params());
        hex=new EditText(c);hex.setSingleLine(true);hex.setHint(R.string.color_hex);hex.setText("#3DD6C6");hex.setTextColor(c.getResources().getColor(R.color.text_primary));hex.setBackgroundResource(R.drawable.bg_search);root.addView(hex,top(c,8));
        Button apply=button(c,R.string.color_apply);root.addView(apply,top(c,6));
        preview=new TextView(c);preview.setText("AX6");preview.setTextSize(24);preview.setPadding(dp(c,18),dp(c,22),dp(c,18),dp(c,22));preview.setTextColor(Color.BLACK);root.addView(preview,top(c,10));
        red=slider(c,root,"R");green=slider(c,root,"G");blue=slider(c,root,"B");
        rgbText=label(c,"",14);hslText=label(c,"",14);root.addView(rgbText,top(c,8));root.addView(hslText,top(c,4));
        LinearLayout actions=new LinearLayout(c);actions.setOrientation(LinearLayout.HORIZONTAL);
        actions.addView(button(c,R.string.color_copy_hex),new LinearLayout.LayoutParams(0,-2,1));
        actions.addView(button(c,R.string.color_copy_rgb),new LinearLayout.LayoutParams(0,-2,1));
        actions.addView(button(c,R.string.color_copy_hsl),new LinearLayout.LayoutParams(0,-2,1));root.addView(actions,top(c,8));
        hex.addTextChangedListener(watch(()->{if(!updating)applyHex(c);}));
        apply.setOnClickListener(v->applyHex(c));
        actions.getChildAt(0).setOnClickListener(v->copy(c,hex.getText().toString()));
        actions.getChildAt(1).setOnClickListener(v->copy(c,rgbText.getText().toString()));
        actions.getChildAt(2).setOnClickListener(v->copy(c,hslText.getText().toString()));
        apply(c,new ColorEngine.Rgb(61,214,198));return root;
    }
    private SeekBar slider(Context c,LinearLayout root,String name){
        TextView title=label(c,name,12);root.addView(title,top(c,6));
        SeekBar bar=new SeekBar(c);bar.setMax(255);root.addView(bar,params());
        bar.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener(){public void onProgressChanged(SeekBar b,int p,boolean user){if(user&&!updating)apply(c,new ColorEngine.Rgb(red.getProgress(),green.getProgress(),blue.getProgress()));}public void onStartTrackingTouch(SeekBar b){}public void onStopTrackingTouch(SeekBar b){}});
        return bar;
    }
    private void applyHex(Context c){try{apply(c,ColorEngine.parseHex(hex.getText().toString()));}catch(RuntimeException e){preview.setText(R.string.color_invalid);}}
    private void apply(Context c,ColorEngine.Rgb color){
        updating=true;String value=ColorEngine.hex(color);hex.setText(value);red.setProgress(color.r);green.setProgress(color.g);blue.setProgress(color.b);
        preview.setText(value);preview.setTextColor((color.r*299+color.g*587+color.b*114)>150000?Color.BLACK:Color.WHITE);
        GradientDrawable bg=new GradientDrawable();bg.setColor(Color.rgb(color.r,color.g,color.b));bg.setCornerRadius(dp(c,12));preview.setBackground(bg);
        ColorEngine.Hsl hsl=ColorEngine.toHsl(color);rgbText.setText(ColorEngine.rgb(color));hslText.setText(hsl.toString());updating=false;
    }
    private void copy(Context c,String value){ClipboardManager cm=(ClipboardManager)c.getSystemService(Context.CLIPBOARD_SERVICE);if(cm!=null){cm.setPrimaryClip(ClipData.newPlainText("AX6 color",value));Toast.makeText(c,R.string.text_utility_copied,Toast.LENGTH_SHORT).show();}}
    private Button button(Context c,int id){Button b=new Button(c);b.setText(id);b.setAllCaps(false);return b;}
    private TextView label(Context c,String s,int size){TextView t=new TextView(c);t.setText(s);t.setTextSize(size);t.setTextColor(c.getResources().getColor(R.color.text_primary));return t;}
    private int dp(Context c,int d){return Math.round(d*c.getResources().getDisplayMetrics().density);}
    private LinearLayout.LayoutParams params(){return new LinearLayout.LayoutParams(-1,-2);}
    private LinearLayout.LayoutParams top(Context c,int d){LinearLayout.LayoutParams p=params();p.topMargin=dp(c,d);return p;}
    private TextWatcher watch(Runnable r){return new TextWatcher(){public void beforeTextChanged(CharSequence s,int st,int count,int after){}public void onTextChanged(CharSequence s,int st,int before,int count){r.run();}public void afterTextChanged(Editable e){}};}
}
