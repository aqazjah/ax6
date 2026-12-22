package ir.ax6.nativeapp.core.tools;

/** HEX, RGB, HSL and WCAG contrast calculations. */
public final class ColorEngine {
    private ColorEngine() { }
    public static Rgb parseHex(String value) {
        if(value==null) throw new IllegalArgumentException("Color is required");
        String s=value.trim().replace("#","");
        if(s.length()==3) s=""+s.charAt(0)+s.charAt(0)+s.charAt(1)+s.charAt(1)+s.charAt(2)+s.charAt(2);
        if(!s.matches("(?i)[0-9a-f]{6}")) throw new IllegalArgumentException("Invalid HEX");
        return new Rgb(Integer.parseInt(s.substring(0,2),16),Integer.parseInt(s.substring(2,4),16),Integer.parseInt(s.substring(4,6),16));
    }
    public static String hex(Rgb c) { return String.format(java.util.Locale.ROOT,"#%02X%02X%02X",c.r,c.g,c.b); }
    public static String rgb(Rgb c) { return "rgb("+c.r+", "+c.g+", "+c.b+")"; }
    public static Hsl toHsl(Rgb c) {
        double r=c.r/255d,g=c.g/255d,b=c.b/255d,max=Math.max(r,Math.max(g,b)),min=Math.min(r,Math.min(g,b));
        double h=0,s=0,l=(max+min)/2;
        if(max!=min){double d=max-min;s=l>0.5?d/(2-max-min):d/(max+min);
            if(max==r)h=(g-b)/d+(g<b?6:0);else if(max==g)h=(b-r)/d+2;else h=(r-g)/d+4;h/=6;}
        return new Hsl((int)Math.round(h*360),(int)Math.round(s*100),(int)Math.round(l*100));
    }
    public static Rgb fromHsl(int h,int s,int l) {
        double hh=((h%360)+360)%360/360d, ss=s/100d,ll=l/100d;
        double r,g,b;
        if(ss==0){r=g=b=ll;}else{
            double q=ll<0.5?ll*(1+ss):ll+ss-ll*ss,p=2*ll-q;
            r=hue(p,q,hh+1d/3);g=hue(p,q,hh);b=hue(p,q,hh-1d/3);
        }
        return new Rgb((int)Math.round(r*255),(int)Math.round(g*255),(int)Math.round(b*255));
    }
    private static double hue(double p,double q,double t){if(t<0)t++;if(t>1)t--;if(t<1d/6)return p+(q-p)*6*t;if(t<0.5)return q;if(t<2d/3)return p+(q-p)*(2d/3-t)*6;return p;}
    private static double channel(int c){double n=c/255d;return n<=0.04045?n/12.92:Math.pow((n+0.055)/1.055,2.4);}
    public static double contrast(Rgb a,Rgb b){double x=0.2126*channel(a.r)+0.7152*channel(a.g)+0.0722*channel(a.b);double y=0.2126*channel(b.r)+0.7152*channel(b.g)+0.0722*channel(b.b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);}
    public static final class Rgb { public final int r,g,b; public Rgb(int r,int g,int b){this.r=r;this.g=g;this.b=b;} }
    public static final class Hsl { public final int h,s,l; public Hsl(int h,int s,int l){this.h=h;this.s=s;this.l=l;} public String toString(){return "hsl("+h+", "+s+"%, "+l+"%)";} }
}
