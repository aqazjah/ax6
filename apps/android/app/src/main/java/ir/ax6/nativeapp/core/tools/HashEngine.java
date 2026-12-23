package ir.ax6.nativeapp.core.tools;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;

/** One-way message digests; no encryption or decryption is performed. */
public final class HashEngine {
    public static final String[] ALGORITHMS={"MD5","SHA-1","SHA-256","SHA-384","SHA-512"};
    private HashEngine(){}
    public static String digest(String text,String algorithm){ return digest(text.getBytes(StandardCharsets.UTF_8),algorithm); }
    public static String digest(byte[] input,String algorithm){
        try{byte[] bytes=MessageDigest.getInstance(algorithm).digest(input);StringBuilder out=new StringBuilder();for(byte b:bytes)out.append(String.format(java.util.Locale.ROOT,"%02x",b&255));return out.toString();}
        catch(Exception e){throw new IllegalArgumentException("Unsupported digest algorithm",e);}
    }
}
