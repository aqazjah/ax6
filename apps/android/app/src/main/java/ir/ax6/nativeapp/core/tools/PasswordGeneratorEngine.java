package ir.ax6.nativeapp.core.tools;

import java.security.SecureRandom;

/** Cryptographically secure password generation with at least one character from each selected set. */
public final class PasswordGeneratorEngine {
    private static final String LOWER = "abcdefghijklmnopqrstuvwxyz";
    private static final String UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    private static final String DIGITS = "0123456789";
    private static final String SYMBOLS = "!@#$%^&*()-_=+[]{};:,.?";
    private static final SecureRandom RANDOM = new SecureRandom();

    private PasswordGeneratorEngine() { }

    public static String generate(int length, boolean lowercase, boolean uppercase,
                                  boolean numbers, boolean symbols) {
        return generate(length, lowercase, uppercase, numbers, symbols, RANDOM);
    }

    static String generate(int length, boolean lowercase, boolean uppercase,
                           boolean numbers, boolean symbols, SecureRandom random) {
        if (random == null) throw new IllegalArgumentException("Random source is required");
        StringBuilder pool = new StringBuilder();
        StringBuilder password = new StringBuilder();

        if (lowercase) appendSet(pool, password, LOWER, random);
        if (uppercase) appendSet(pool, password, UPPER, random);
        if (numbers) appendSet(pool, password, DIGITS, random);
        if (symbols) appendSet(pool, password, SYMBOLS, random);

        if (pool.length() == 0) throw new IllegalArgumentException("Select at least one character set");
        if (length < password.length()) {
            throw new IllegalArgumentException("Length must fit every selected character set");
        }
        while (password.length() < length) {
            password.append(pool.charAt(random.nextInt(pool.length())));
        }
        for (int i = password.length() - 1; i > 0; i--) {
            int j = random.nextInt(i + 1);
            char current = password.charAt(i);
            password.setCharAt(i, password.charAt(j));
            password.setCharAt(j, current);
        }
        return password.toString();
    }

    private static void appendSet(StringBuilder pool, StringBuilder password,
                                  String characters, SecureRandom random) {
        pool.append(characters);
        password.append(characters.charAt(random.nextInt(characters.length())));
    }
}
