package ir.ax6.nativeapp.core.tools;
import static org.junit.Assert.*;import org.junit.Test;
public class EncodingEngineTest{
 @Test public void base64RoundTripsUnicode(){String s="سلام AX6";assertEquals(s,EncodingEngine.base64Decode(EncodingEngine.base64Encode(s,false)));}
 @Test public void base64EncodesBinaryBytes(){byte[] data={0,1,2,(byte)255};assertEquals("AAEC/w==",EncodingEngine.base64Encode(data,false));assertEquals(4,EncodingEngine.base64DecodeBytes("AAEC/w==").length);}
 @Test public void base64UrlSafeRoundTrips(){String s="???";assertEquals(s,EncodingEngine.base64Decode(EncodingEngine.base64Encode(s,true)));}
 @Test public void urlComponentRoundTripsPersian() throws Exception{String s="سلام دنیا +";assertEquals(s,EncodingEngine.urlDecode(EncodingEngine.urlEncode(s,true,false)));}
 @Test public void uriModePreservesReservedCharacters(){assertEquals("https://a.test/x?q=1",EncodingEngine.urlEncode("https://a.test/x?q=1",false,false));}
}