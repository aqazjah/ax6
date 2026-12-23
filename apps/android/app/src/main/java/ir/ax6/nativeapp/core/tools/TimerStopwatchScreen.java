package ir.ax6.nativeapp.core.tools;
import android.content.Context;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.view.View;
import android.widget.*;
import android.graphics.Typeface;
import ir.ax6.nativeapp.R;

public final class TimerStopwatchScreen implements ToolScreen {
 private final Handler handler=new Handler(Looper.getMainLooper());
 private final Runnable tick=this::update;
 private TextView display,hint;
 private EditText minutes,seconds;
 private LinearLayout laps;
 private Button startButton;
 private boolean stopwatchMode,running,timerHasStarted;
 private long timerRemaining=300000,timerEnd,stopwatchAccum,stopwatchStart;
 public View createContent(Context c){
  LinearLayout root=new LinearLayout(c);root.setOrientation(LinearLayout.VERTICAL);
  TextView intro=new TextView(c);intro.setText(R.string.timer_description);root.addView(intro,lp());
  LinearLayout tabs=new LinearLayout(c);Button timer=button(c,R.string.timer_mode),sw=button(c,R.string.stopwatch_mode);
  tabs.addView(timer,new LinearLayout.LayoutParams(0,-2,1));tabs.addView(sw,new LinearLayout.LayoutParams(0,-2,1));root.addView(tabs,top(c,8));
  display=new TextView(c);display.setTextSize(34);display.setTypeface(Typeface.MONOSPACE,Typeface.BOLD);display.setGravity(android.view.Gravity.CENTER);display.setTextColor(c.getResources().getColor(R.color.primary));root.addView(display,top(c,16));
  LinearLayout fields=new LinearLayout(c);minutes=field(c,R.string.timer_minutes,"5");seconds=field(c,R.string.timer_seconds,"0");
  fields.addView(minutes,new LinearLayout.LayoutParams(0,-2,1));fields.addView(seconds,new LinearLayout.LayoutParams(0,-2,1));root.addView(fields,top(c,8));
  LinearLayout controls=new LinearLayout(c);startButton=button(c,R.string.timer_start);Button reset=button(c,R.string.timer_reset),lap=button(c,R.string.timer_lap);
  controls.addView(startButton,new LinearLayout.LayoutParams(0,-2,1));controls.addView(reset,new LinearLayout.LayoutParams(0,-2,1));controls.addView(lap,new LinearLayout.LayoutParams(0,-2,1));root.addView(controls,top(c,8));
  laps=new LinearLayout(c);laps.setOrientation(LinearLayout.VERTICAL);root.addView(laps,top(c,8));hint=new TextView(c);root.addView(hint,top(c,6));
  timer.setOnClickListener(v->setMode(false,c));sw.setOnClickListener(v->setMode(true,c));startButton.setOnClickListener(v->toggle(c));reset.setOnClickListener(v->reset(c));lap.setOnClickListener(v->recordLap(c));
  root.addOnAttachStateChangeListener(new View.OnAttachStateChangeListener(){public void onViewAttachedToWindow(View v){}public void onViewDetachedFromWindow(View v){pause();handler.removeCallbacksAndMessages(null);}});
  setMode(false,c);return root;
 }
 private void setMode(boolean sw,Context c){pause();stopwatchMode=sw;minutes.setVisibility(sw?View.GONE:View.VISIBLE);seconds.setVisibility(sw?View.GONE:View.VISIBLE);laps.removeAllViews();stopwatchAccum=0;timerRemaining=readTimer();timerHasStarted=false;startButton.setText(R.string.timer_start);hint.setText("");update();}
 private void toggle(Context c){if(running){pause();startButton.setText(R.string.timer_start);}else{if(!stopwatchMode&&!timerHasStarted){timerRemaining=readTimer();timerHasStarted=true;}if(!stopwatchMode&&timerRemaining<=0)timerRemaining=readTimer();running=true;if(stopwatchMode)stopwatchStart=SystemClock.elapsedRealtime();else timerEnd=SystemClock.elapsedRealtime()+timerRemaining;startButton.setText(R.string.timer_pause);handler.post(tick);}}
 private void pause(){if(!running)return;if(stopwatchMode)stopwatchAccum+=SystemClock.elapsedRealtime()-stopwatchStart;else timerRemaining=Math.max(0,timerEnd-SystemClock.elapsedRealtime());running=false;handler.removeCallbacks(tick);}
 private void reset(Context c){pause();if(stopwatchMode){stopwatchAccum=0;laps.removeAllViews();}else timerRemaining=readTimer();timerHasStarted=false;startButton.setText(R.string.timer_start);hint.setText("");update();}
 private void recordLap(Context c){if(!stopwatchMode)return;long elapsed=stopwatchAccum+(running?SystemClock.elapsedRealtime()-stopwatchStart:0);TextView t=new TextView(c);t.setText("Lap "+(laps.getChildCount()+1)+"  "+TimerEngine.formatStopwatch(elapsed));t.setTextColor(c.getResources().getColor(R.color.text_primary));laps.addView(t,lp());}
 private void update(){long now=SystemClock.elapsedRealtime();if(stopwatchMode)display.setText(TimerEngine.formatStopwatch(stopwatchAccum+(running?now-stopwatchStart:0)));else{long left=running?Math.max(0,timerEnd-now):timerRemaining;display.setText(TimerEngine.formatTimer(left));if(running&&left==0){running=false;timerRemaining=0;handler.removeCallbacks(tick);startButton.setText(R.string.timer_start);hint.setText(R.string.timer_finished);}}if(running)handler.postDelayed(tick,40);}
 private long readTimer(){try{long m=Math.max(0,Long.parseLong(minutes.getText().toString()));long s=Math.max(0,Math.min(59,Long.parseLong(seconds.getText().toString())));return Math.min(180,m)*60000+s*1000;}catch(Exception e){return 300000;}}
 private EditText field(Context c,int hint,String value){EditText e=new EditText(c);e.setHint(hint);e.setText(value);e.setInputType(android.text.InputType.TYPE_CLASS_NUMBER);e.setSingleLine(true);e.setTextColor(c.getResources().getColor(R.color.text_primary));e.setBackgroundResource(R.drawable.bg_search);return e;}
 private Button button(Context c,int id){Button b=new Button(c);b.setText(id);b.setAllCaps(false);return b;}
 private LinearLayout.LayoutParams lp(){return new LinearLayout.LayoutParams(-1,-2);}
 private LinearLayout.LayoutParams top(Context c,int d){LinearLayout.LayoutParams p=lp();p.topMargin=Math.round(d*c.getResources().getDisplayMetrics().density);return p;}
}
