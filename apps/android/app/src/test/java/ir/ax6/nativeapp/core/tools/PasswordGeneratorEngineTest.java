package ir.ax6.nativeapp.core.tools;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import java.security.SecureRandom;
import org.junit.Test;

public class PasswordGeneratorEngineTest {
    @Test public void generatesRequestedLength() {
        assertEquals(24, PasswordGeneratorEngine.generate(24, true, true, true, true).length());
    }

    @Test public void includesEverySelectedCharacterSet() {
        String password = PasswordGeneratorEngine.generate(32, true, true, true, true);
        assertTrue(password.matches("(?s).*[a-z].*"));
        assertTrue(password.matches("(?s).*[A-Z].*"));
        assertTrue(password.matches("(?s).*[0-9].*"));
        assertTrue(password.matches("(?s).*[!@#$%^&*()\\-_=+\\[\\]{};:,.?].*"));
    }

    @Test public void neverUsesCharactersFromDisabledSets() {
        String password = PasswordGeneratorEngine.generate(40, false, true, false, false);
        assertTrue(password.matches("[A-Z]+"));
    }

    @Test(expected = IllegalArgumentException.class)
    public void rejectsEmptyCharacterSelection() {
        PasswordGeneratorEngine.generate(16, false, false, false, false);
    }

    @Test(expected = IllegalArgumentException.class)
    public void rejectsLengthTooShortForSelectedSets() {
        PasswordGeneratorEngine.generate(2, true, true, true, false);
    }

    @Test public void supportsSingleSelectedSetAtItsMinimumLength() {
        String password = PasswordGeneratorEngine.generate(1, false, false, true, false,
                new SecureRandom());
        assertEquals(1, password.length());
        assertTrue(password.matches("[0-9]"));
    }
}
