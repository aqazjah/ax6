package ir.ax6.nativeapp.core.tools;
import static org.junit.Assert.*;import org.junit.Test;
public class HashEngineTest{
 @Test public void computesKnownSha256(){assertEquals("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",HashEngine.digest("abc","SHA-256"));}
 @Test public void supportsFiveAlgorithms(){assertEquals(5,HashEngine.ALGORITHMS.length);assertEquals(32,HashEngine.digest("x","MD5").length());}
}