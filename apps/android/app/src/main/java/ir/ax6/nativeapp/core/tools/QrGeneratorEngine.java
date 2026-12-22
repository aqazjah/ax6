package ir.ax6.nativeapp.core.tools;
import com.google.zxing.BarcodeFormat;
import com.google.zxing.EncodeHintType;
import com.google.zxing.WriterException;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import com.google.zxing.qrcode.decoder.ErrorCorrectionLevel;
import java.util.EnumMap;
import java.util.Map;
public final class QrGeneratorEngine {
 private QrGeneratorEngine(){}
 public static BitMatrix encode(String text,ErrorCorrectionLevel level)throws WriterException{
  if(text==null||text.trim().isEmpty())throw new IllegalArgumentException("Text is required");
  Map<EncodeHintType,Object> hints=new EnumMap<>(EncodeHintType.class);hints.put(EncodeHintType.ERROR_CORRECTION,level);hints.put(EncodeHintType.MARGIN,4);hints.put(EncodeHintType.CHARACTER_SET,"UTF-8");
  return new QRCodeWriter().encode(text,BarcodeFormat.QR_CODE,0,0,hints);
 }
}
