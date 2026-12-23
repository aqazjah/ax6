package ir.ax6.nativeapp.core.tools;
public final class ImageResizeEngine {
 private ImageResizeEngine(){}
 public static Dimensions calculate(int originalWidth,int originalHeight,int targetWidth,int targetHeight,boolean keepRatio){
  if(originalWidth<1||originalHeight<1||targetWidth<1||targetHeight<1||targetWidth>8192||targetHeight>8192)throw new IllegalArgumentException("Invalid image dimensions");
  if(!keepRatio)return new Dimensions(targetWidth,targetHeight);
  double scale=Math.min(targetWidth/(double)originalWidth,targetHeight/(double)originalHeight);
  scale=Math.max(1d/Math.max(originalWidth,originalHeight),scale);
  return new Dimensions(Math.max(1,(int)Math.round(originalWidth*scale)),Math.max(1,(int)Math.round(originalHeight*scale)));
 }
 public static final class Dimensions{public final int width,height;Dimensions(int w,int h){width=w;height=h;}}
}
