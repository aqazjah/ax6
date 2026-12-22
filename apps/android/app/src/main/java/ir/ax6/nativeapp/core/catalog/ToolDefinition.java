package ir.ax6.nativeapp.core.catalog;

public final class ToolDefinition {
    private final String id;
    private final int titleResId;
    private final int categoryResId;

    public ToolDefinition(String id, int titleResId, int categoryResId) {
        this.id = id;
        this.titleResId = titleResId;
        this.categoryResId = categoryResId;
    }
    public String id() { return id; }
    public int titleResId() { return titleResId; }
    public int categoryResId() { return categoryResId; }
}
