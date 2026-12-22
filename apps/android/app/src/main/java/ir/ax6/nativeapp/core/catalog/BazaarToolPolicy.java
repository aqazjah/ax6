package ir.ax6.nativeapp.core.catalog;

import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.Set;

/** Conservative Bazaar distribution hold list pending written clarification from the store. */
public final class BazaarToolPolicy {
    private static final Set<String> REVIEW_HOLD = Collections.unmodifiableSet(new HashSet<>(Arrays.asList(
            "password-generator", "base64", "url-encoder", "hash-generator"
    )));
    private BazaarToolPolicy() { }
    public static boolean isOnReviewHold(String toolId) { return REVIEW_HOLD.contains(toolId); }
}
