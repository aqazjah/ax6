package ir.ax6.nativeapp.core.catalog;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import org.junit.Test;
import java.util.HashSet;
import java.util.Set;

public class ToolCatalogTest {
    @Test public void containsTwentyTwoTools() {
        assertEquals(22, ToolCatalog.all().size());
    }
    @Test public void idsAreUnique() {
        Set<String> ids = new HashSet<>();
        for (ToolDefinition tool : ToolCatalog.all()) {
            assertFalse("Duplicate tool id: " + tool.id(), ids.contains(tool.id()));
            ids.add(tool.id());
        }
    }
}
