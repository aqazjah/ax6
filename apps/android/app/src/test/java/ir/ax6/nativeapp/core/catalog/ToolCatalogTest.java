package ir.ax6.nativeapp.core.catalog;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;
import org.junit.Test;
import java.util.HashSet;
import java.util.Set;

public class ToolCatalogTest {
    @Test public void fullDistributionContainsAllTwentyTwoTools() {
        assertEquals(22, ToolCatalog.all().size());
        assertEquals(22, ToolCatalog.visible(false).size());
    }

    @Test public void bazaarBuildTemporarilyHoldsFourAdjacentTools() {
        assertEquals(18, ToolCatalog.visible(true).size());
        assertTrue(BazaarToolPolicy.isOnReviewHold("base64"));
        assertTrue(BazaarToolPolicy.isOnReviewHold("password-generator"));
        assertFalse(BazaarToolPolicy.isOnReviewHold("word-counter"));
    }

    @Test public void idsAreUnique() {
        Set<String> ids = new HashSet<>();
        for (ToolDefinition tool : ToolCatalog.all()) {
            assertFalse("Duplicate tool id: " + tool.id(), ids.contains(tool.id()));
            ids.add(tool.id());
        }
    }

    @Test public void searchesByToolTitle() {
        assertTrue(ToolCatalog.matchesQuery("password-generator", "Password Generator", "Security", "password"));
    }
    @Test public void searchesByCategory() {
        assertTrue(ToolCatalog.matchesQuery("bmi-calculator", "BMI Calculator", "Calculators", "calculator"));
    }
    @Test public void searchesByStableId() {
        assertTrue(ToolCatalog.matchesQuery("word-counter", "Word Counter", "Text", "word-counter"));
    }
    @Test public void searchIsCaseInsensitiveWithRootLocaleRules() {
        assertTrue(ToolCatalog.matchesQuery("uuid-generator", "UUID Generator", "Development", "UUID"));
    }
    @Test public void noMatchReturnsFalse() {
        assertFalse(ToolCatalog.matchesQuery("word-counter", "Word Counter", "Text", "not-a-tool"));
    }
    @Test public void blankQueryMatchesEverything() {
        assertTrue(ToolCatalog.matchesQuery("word-counter", "Word Counter", "Text", "  "));
    }
}
