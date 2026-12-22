package ir.ax6.nativeapp.core.tools;
import android.content.Context;import android.graphics.*;import android.view.View;import android.widget.*;import ir.ax6.nativeapp.R;
public final class MonitorTestScreen implements ToolScreen{
 private static final int[] TITLES={R.string.monitor_test_pattern,R.string.monitor_defective_pixels,R.string.monitor_uniformity,R.string.monitor_color_distances,R.string.monitor_gradients,R.string.monitor_sharpness,R.string.monitor_viewing_angle,R.string.monitor_gamma,R.string.monitor_response_time};
 private PatternView pattern;private TextView title;private int index=0,step=0;
 @Override public View createContent(Context c){LinearLayout root=new LinearLayout(c);root.setOrientation(1);TextView intro=new TextView(c);intro.setText(R.string.monitor_description);intro.setTextColor(c.getResources().getColor(R.color.text_secondary));root.addView(intro,new LinearLayout.LayoutParams(-1,-2));
 title=new TextView(c);title.setText(TITLES[0]);title.setTextSize(16);title.setTextColor(c.getResources().getColor(R.color.text_primary));root.addView(title,top(c,8));
 pattern=new PatternView(c);pattern.setBackgroundColor(Color.BLACK);root.addView(pattern,new LinearLayout.LayoutParams(-1,dp(c,420)));
 LinearLayout controls=new LinearLayout(c);Button prev=button(c,R.string.monitor_previous),next=button(c,R.string.monitor_next);controls.addView(prev,new LinearLayout.LayoutParams(0,-2,1));controls.addView(next,new LinearLayout.LayoutParams(0,-2,1));root.addView(controls,top(c,8));
 prev.setOnClickListener(v->select(-1));next.setOnClickListener(v->select(1));pattern.setOnClickListener(v->{step++;pattern.invalidate();});return root;}
 private void select(int delta){index=(index+delta+TITLES.length)%TITLES.length;step=0;title.setText(TITLES[index]);pattern.invalidate();}
 private final class PatternView extends View{
  final Paint p=new Paint(3);PatternView(Context c){super(c);setLayerType(View.LAYER_TYPE_SOFTWARE,null);}
  @Override protected void onDraw(Canvas c){super.onDraw(c);int w=getWidth(),h=getHeight();c.drawColor(Color.BLACK);switch(index){
   case 0:drawGrid(c,w,h);p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(3);p.setColor(Color.WHITE);c.drawCircle(w/2f,h/2f,Math.min(w,h)*.28f,p);p.setColor(Color.RED);c.drawCircle(w/2f,h/2f,Math.min(w,h)*.18f,p);p.setStyle(Paint.Style.FILL);bars(c,w,h);break;
   case 1:int[] px={Color.BLACK,Color.WHITE,Color.RED,Color.GREEN,Color.BLUE};c.drawColor(px[step%px.length]);break;
   case 2:{int[] grays={64,128,191};int gray=grays[step%3];c.drawColor(Color.rgb(gray,gray,gray));break;}
   case 3:for(int i=0;i<16;i++){int v=i*17;p.setColor(Color.rgb(v,v,v));c.drawRect(i*w/16f,0,(i+1)*w/16f,h/2f,p);p.setColor(Color.rgb(v,255-v,(i*31)%256));c.drawRect(i*w/16f,h/2f,(i+1)*w/16f,h,p);}break;
   case 4:p.setShader(new LinearGradient(0,0,w,h,new int[]{Color.BLACK,Color.WHITE},null,Shader.TileMode.CLAMP));c.drawRect(0,0,w,h,p);p.setShader(null);break;
   case 5:drawGrid(c,w,h);for(int x=0;x<w;x+=8)for(int y=0;y<h;y+=8){p.setColor(((x/8+y/8)&1)==0?Color.WHITE:Color.BLACK);c.drawRect(x,y,x+4,y+4,p);}break;
   case 6:for(int i=0;i<10;i++){p.setColor(Color.HSVToColor(new float[]{i*36,0.75f,0.8f}));c.drawCircle(w/2f,h/2f,Math.min(w,h)*(0.48f-i*.045f),p);}break;
   case 7:for(int i=0;i<256;i++){p.setColor(Color.rgb(i,i,i));c.drawRect(i*w/256f,0,(i+1)*w/256f,h,p);}break;
   case 8:for(int i=0;i<8;i++){p.setColor((i&1)==0?Color.WHITE:Color.BLACK);c.drawRect(i*w/8f,0,(i+1)*w/8f,h,p);}break;
  }}
  void drawGrid(Canvas c,int w,int h){p.setColor(Color.WHITE);p.setStrokeWidth(1);for(int x=0;x<w;x+=Math.max(4,w/40))c.drawLine(x,0,x,h,p);for(int y=0;y<h;y+=Math.max(4,h/40))c.drawLine(0,y,w,y,p);}
  void bars(Canvas c,int w,int h){int[] colors={Color.RED,Color.GREEN,Color.BLUE,Color.CYAN,Color.MAGENTA,Color.YELLOW,Color.WHITE};for(int i=0;i<colors.length;i++){p.setColor(colors[i]);c.drawRect(i*w/7f,h*.82f,(i+1)*w/7f,h,p);}}
 }
 private Button button(Context c,int id){Button b=new Button(c);b.setText(id);b.setAllCaps(false);return b;}
 private int dp(Context c,int d){return Math.round(d*c.getResources().getDisplayMetrics().density);}
 private LinearLayout.LayoutParams top(Context c,int d){LinearLayout.LayoutParams p=new LinearLayout.LayoutParams(-1,-2);p.topMargin=dp(c,d);return p;}
}
