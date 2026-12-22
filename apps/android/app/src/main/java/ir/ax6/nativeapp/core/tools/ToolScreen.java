package ir.ax6.nativeapp.core.tools;

import android.content.Context;
import android.view.View;
import android.content.Intent;

/** Contract for native tool screens added in later migration phases. */
public interface ToolScreen {
    View createContent(Context context);
    default void onActivityResult(int requestCode, int resultCode, Intent data) { }
}
