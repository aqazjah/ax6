package ir.ax6.nativeapp.core.tools;

import java.io.ByteArrayOutputStream;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;

/** Base64 and URL encoding helpers. These are encodings, not encryption. */
public final class EncodingEngine {
    private static final String B64="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    private EncodingEngine(){}
    public static String base64Encode(String text,boolean urlSafe){ return base64Encode(text.getBytes(StandardCharsets.UTF_8),urlSafe); }
    public static String base64Encode(byte[] data,boolean urlSafe){
        String alphabet=urlSafe?B64.substring(0,62)+"-_":B64;StringBuilder out=new StringBuilder();
        for(int i=0;i<data.length;i+=3){int a=data[i]&255,b=i+1<data.length?data[i+1]&255:0,c=i+2<data.length?data[i+2]&255:0;out.append(alphabet.charAt(a>>2)).append(alphabet.charAt(((a&3)<<4)|(b>>4)));out.append(i+1<data.length?alphabet.charAt(((b&15)<<2)|(c>>6)):'=');out.append(i+2<data.length?alphabet.charAt(c&63):'=');}
        return out.toString();
    }
    public static String base64Decode(String input){ return new String(base64DecodeBytes(input),StandardCharsets.UTF_8); }
    public static byte[] base64DecodeBytes(String input){
        String s=input.replaceAll("\\s+","").replace('-','+').replace('_','/');if(s.length()%4==1)throw new IllegalArgumentException("Invalid Base64 length");while(s.length()%4!=0)s+="=";
        ByteArrayOutputStream out=new ByteArrayOutputStream();int buffer=0,bits=0;
        for(int i=0;i<s.length();i++){char c=s.charAt(i);if(c=='=')break;int v=B64.indexOf(c);if(v<0)throw new IllegalArgumentException("Invalid Base64 character");buffer=(buffer<<6)|v;bits+=6;if(bits>=8){bits-=8;out.write((buffer>>bits)&255);}}
        return out.toByteArray();
    }
    public static String urlEncode(String text,boolean component,boolean plusSpaces){
        byte[] bytes=text.getBytes(StandardCharsets.UTF_8);StringBuilder out=new StringBuilder();String safe="-_.!~*'()";
        if(!component)safe+=";/?:@&=+$,#";
        for(byte raw:bytes){int b=raw&255;char c=(char)b;if((c>='A'&&c<='Z')||(c>='a'&&c<='z')||(c>='0'&&c<='9')||safe.indexOf(c)>=0)out.append(c);else if(c==' '&&plusSpaces)out.append('+');else out.append('%').append("0123456789ABCDEF".charAt(b>>4)).append("0123456789ABCDEF".charAt(b&15));}
        return out.toString();
    }
    public static String urlDecode(String text)throws Exception{return URLDecoder.decode(text,"UTF-8");}
}
