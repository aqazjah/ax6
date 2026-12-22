package ir.ax6.nativeapp.core.tools;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.View;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import ir.ax6.nativeapp.R;
import java.util.Date;

public final class TimestampConverterScreen implements ToolScreen {
    private EditText unix,local,iso;
    private CheckBox milliseconds;
    private boolean updating;
    private Date currentDate;
    private TextView status;
    @Override public View createContent(Context c){
        LinearLayout root=new LinearLayout(c);root.setOrientation(LinearLayout.VERTICAL);
        root.addView(label(c,R.string.timestamp_description),params());
        unix=field(c,R.string.timestamp_unix,android.text.InputType.TYPE_CLASS_NUMBER|android.text.InputType.TYPE_NUMBER_FLAG_SIGNED);
        milliseconds=new CheckBox(c);milliseconds.setText(R.string.timestamp_milliseconds);milliseconds.setTextColor(c.getResources().getColor(R.color.text_primary));
        root.addView(unix,top(c,8));root.addView(milliseconds,params());
        local=field(c,R.string.timestamp_local,android.text.InputType.TYPE_CLASS_TEXT);
        iso=field(c,R.string.timestamp_iso,android.text.InputType.TYPE_CLASS_TEXT);
        root.addView(local,top(c,8));root.addView(iso,top(c,8));
        status=label(c,"",13);root.addView(status,top(c,8));
        Button now=button(c,R.string.timestamp_now);root.addView(now,top(c,10));
        Button copyUnix=button(c,R.string.timestamp_copy_unix);root.addView(copyUnix,top(c,6));
        Button copyIso=button(c,R.string.timestamp_copy_iso);root.addView(copyIso,top(c,6));
        unix.addTextChangedListener(watch(()->fromUnix(c)));
        local.addTextChangedListener(watch(()->fromLocal(c)));
        iso.addTextChangedListener(watch(()->fromIso(c)));
        milliseconds.setOnCheckedChangeListener((v,checked)->{if(currentDate!=null)apply(c,currentDate);else fromUnix(c);});
        now.setOnClickListener(v->apply(c,new Date()));
        copyUnix.setOnClickListener(v->copy(c,unix.getText().toString()));
        copyIso.setOnClickListener(v->copy(c,iso.getText().toString()));
        apply(c,new Date());return root;
    }
    private void fromUnix(Context c){if(updating||unix.getText().length()==0)return;try{apply(c,TimestampConverterEngine.fromUnix(unix.getText().toString(),milliseconds.isChecked()));}catch(RuntimeException e){error(c);}}
    private void fromLocal(Context c){if(updating||local.getText().length()==0)return;try{apply(c,TimestampConverterEngine.fromLocal(local.getText().toString()));}catch(Exception e){error(c);}}
    private void fromIso(Context c){if(updating||iso.getText().length()==0)return;try{apply(c,TimestampConverterEngine.fromIso(iso.getText().toString()));}catch(Exception e){error(c);}}
    private void apply(Context c,Date d){currentDate=d;updating=true;unix.setText(String.valueOf(milliseconds.isChecked()?TimestampConverterEngine.toUnixMillis(d):TimestampConverterEngine.toUnixSeconds(d)));local.setText(TimestampConverterEngine.toLocal(d));iso.setText(TimestampConverterEngine.toIso(d));status.setText("");updating=false;}
    private void error(Context c){status.setText(R.string.timestamp_invalid);}
    private void copy(Context c,String s){ClipboardManager cm=(ClipboardManager)c.getSystemService(Context.CLIPBOARD_SERVICE);if(cm!=null&&!s.isEmpty()){cm.setPrimaryClip(ClipData.newPlainText("AX6 timestamp",s));Toast.makeText(c,R.string.text_utility_copied,Toast.LENGTH_SHORT).show();}}
    private EditText field(Context c,int hint,int type){EditText e=new EditText(c);e.setHint(hint);e.setSingleLine(true);e.setInputType(type);e.setTextColor(c.getResources().getColor(R.color.text_primary));e.setBackgroundResource(R.drawable.bg_search);return e;}
    private TextView label(Context c,String value,int size){TextView t=new TextView(c);t.setText(value);t.setTextSize(size);t.setTextColor(c.getResources().getColor(R.color.text_secondary));return t;}
    private TextView label(Context c,int id){TextView t=new TextView(c);t.setText(id);t.setTextSize(13);t.setTextColor(c.getResources().getColor(R.color.text_secondary));return t;}
    private Button button(Context c,int id){Button b=new Button(c);b.setText(id);b.setAllCaps(false);return b;}
    private LinearLayout.LayoutParams params(){return new LinearLayout.LayoutParams(-1,-2);}
    private LinearLayout.LayoutParams top(Context c,int d){LinearLayout.LayoutParams p=params();p.topMargin=Math.round(d*c.getResources().getDisplayMetrics().density);return p;}
    private TextWatcher watch(Runnable r){return new TextWatcher(){public void beforeTextChanged(CharSequence s,int st,int count,int after){}public void onTextChanged(CharSequence s,int st,int before,int count){r.run();}public void afterTextChanged(Editable e){}};}
}
