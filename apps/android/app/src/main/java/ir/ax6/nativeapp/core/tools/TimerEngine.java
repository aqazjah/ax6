package ir.ax6.nativeapp.core.tools;
import java.util.Locale;
public final class TimerEngine {
 private TimerEngine(){}
 public static String formatStopwatch(long ms){long centis=(Math.max(0,ms)%1000)/10;long sec=Math.max(0,ms)/1000;long s=sec%60,m=(sec/60)%60,h=sec/3600;return String.format(Locale.ROOT,"%02d:%02d:%02d.%02d",h,m,s,centis);}
 public static String formatTimer(long ms){long sec=(Math.max(0,ms)+999)/1000;return String.format(Locale.ROOT,"%02d:%02d",sec/60,sec%60);}
}
