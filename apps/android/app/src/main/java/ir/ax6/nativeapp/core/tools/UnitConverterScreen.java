package ir.ax6.nativeapp.core.tools;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.graphics.Typeface;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.View;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.Spinner;
import android.widget.TextView;
import android.widget.Toast;
import ir.ax6.nativeapp.R;

public final class UnitConverterScreen implements ToolScreen {
    private static final String[] KEYS={"Length","Weight","Temperature","Volume","Area","Speed","Time","Data"};
    private final int[] LABELS={R.string.unit_length,R.string.unit_weight,R.string.unit_temperature,R.string.unit_volume,R.string.unit_area,R.string.unit_speed,R.string.unit_time,R.string.unit_data};
    private Spinner category,from,to;
    private EditText input;
    private TextView output;
    private boolean updating;

    @Override public View createContent(Context context) {
        LinearLayout root=new LinearLayout(context);root.setOrientation(LinearLayout.VERTICAL);
        root.addView(label(context,R.string.unit_description,13,false),params());
        category=new Spinner(context);
        String[] cats=new String[KEYS.length];for(int i=0;i<cats.length;i++)cats[i]=context.getString(LABELS[i]);
        category.setAdapter(adapter(context,cats));root.addView(category,top(context,8));
        from=new Spinner(context);to=new Spinner(context);
        root.addView(label(context,R.string.unit_from,12,false),top(context,10));root.addView(from,params());
        root.addView(label(context,R.string.unit_to,12,false),top(context,8));root.addView(to,params());
        input=new EditText(context);input.setSingleLine(true);input.setHint("0");input.setInputType(8194);
        input.setTextColor(context.getResources().getColor(R.color.text_primary));input.setBackgroundResource(R.drawable.bg_search);
        root.addView(input,top(context,10));
        output=label(context,"",18,true);output.setTextColor(context.getResources().getColor(R.color.primary));root.addView(output,top(context,12));
        Button swap=button(context,R.string.unit_swap);root.addView(swap,top(context,10));
        Button copy=button(context,R.string.unit_copy);root.addView(copy,top(context,6));
        category.setOnItemSelectedListener(new SimpleSelection(){@Override public void selected(int position){fillUnits(context,position);}});
        from.setOnItemSelectedListener(new SimpleSelection(){@Override public void selected(int p){convert(context);}});
        to.setOnItemSelectedListener(new SimpleSelection(){@Override public void selected(int p){convert(context);}});
        input.addTextChangedListener(watcher(()->convert(context)));
        swap.setOnClickListener(v->{int a=from.getSelectedItemPosition(),b=to.getSelectedItemPosition();String result=output.getText().toString();from.setSelection(b);to.setSelection(a);if(!result.isEmpty())input.setText(result);});
        copy.setOnClickListener(v->copy(context,output.getText().toString()));
        category.setSelection(0);
        return root;
    }
    private void fillUnits(Context c,int position){
        updating=true;
        String[] units=UnitConverterEngine.units(KEYS[position]);
        from.setAdapter(adapter(c,units));to.setAdapter(adapter(c,units));
        from.setSelection(0);to.setSelection(units.length>1?1:0);
        updating=false;convert(c);
    }
    private void convert(Context c){
        if(updating||from.getSelectedItem()==null||to.getSelectedItem()==null)return;
        try{double value=Double.parseDouble(normalize(input.getText().toString()));
            output.setText(UnitConverterEngine.format(UnitConverterEngine.convert(KEYS[category.getSelectedItemPosition()],from.getSelectedItem().toString(),to.getSelectedItem().toString(),value)));
        }catch(RuntimeException e){output.setText("");}
    }
    private String normalize(String s){return s.trim().replace('٫','.').replace('٬',',').replace(",",".").replace('۰','0').replace('۱','1').replace('۲','2').replace('۳','3').replace('۴','4').replace('۵','5').replace('۶','6').replace('۷','7').replace('۸','8').replace('۹','9').replace('٠','0').replace('١','1').replace('٢','2').replace('٣','3').replace('٤','4').replace('٥','5').replace('٦','6').replace('٧','7').replace('٨','8').replace('٩','9');}
    private void copy(Context c,String s){if(s.isEmpty())return;ClipboardManager cm=(ClipboardManager)c.getSystemService(Context.CLIPBOARD_SERVICE);if(cm!=null){cm.setPrimaryClip(ClipData.newPlainText("AX6",s));Toast.makeText(c,R.string.text_utility_copied,Toast.LENGTH_SHORT).show();}}
    private ArrayAdapter<String> adapter(Context c,String[] values){ArrayAdapter<String>a=new ArrayAdapter<>(c,android.R.layout.simple_spinner_item,values);a.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);return a;}
    private TextView label(Context c,int res,int size,boolean bold){TextView t=new TextView(c);t.setText(res);t.setTextSize(size);t.setTextColor(c.getResources().getColor(R.color.text_primary));if(bold)t.setTypeface(Typeface.DEFAULT,Typeface.BOLD);return t;}
    private TextView label(Context c,String s,int size,boolean bold){TextView t=new TextView(c);t.setText(s);t.setTextSize(size);t.setTextColor(c.getResources().getColor(R.color.text_primary));if(bold)t.setTypeface(Typeface.DEFAULT,Typeface.BOLD);return t;}
    private Button button(Context c,int res){Button b=new Button(c);b.setText(res);b.setAllCaps(false);return b;}
    private LinearLayout.LayoutParams params(){return new LinearLayout.LayoutParams(-1,-2);}
    private LinearLayout.LayoutParams top(Context c,int d){LinearLayout.LayoutParams p=params();p.topMargin=Math.round(d*c.getResources().getDisplayMetrics().density);return p;}
    private TextWatcher watcher(Runnable r){return new TextWatcher(){public void beforeTextChanged(CharSequence s,int st,int count,int after){}public void onTextChanged(CharSequence s,int st,int before,int count){r.run();}public void afterTextChanged(Editable e){}};}
    private abstract static class SimpleSelection implements android.widget.AdapterView.OnItemSelectedListener{
        public abstract void selected(int p);
        public void onItemSelected(android.widget.AdapterView<?> p,View v,int position,long id){selected(position);}
        public void onNothingSelected(android.widget.AdapterView<?> p){}
    }
}
