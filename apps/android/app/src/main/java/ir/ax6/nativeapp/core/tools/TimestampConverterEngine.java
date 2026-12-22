package ir.ax6.nativeapp.core.tools;

import java.text.ParsePosition;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;

/** Unix timestamp and date-format conversions. */
public final class TimestampConverterEngine {
    private TimestampConverterEngine() { }
    public static Date fromUnix(String raw, boolean milliseconds) {
        long value = Long.parseLong(normalize(raw));
        if (!milliseconds && value > -1_000_000_000_000L && value <= 1_000_000_000_000L) value *= 1000L;
        return new Date(value);
    }
    public static long toUnixSeconds(Date date) { long ms=date.getTime(); long seconds=ms/1000L; return ms<0 && ms%1000L!=0 ? seconds-1L : seconds; }
    public static long toUnixMillis(Date date) { return date.getTime(); }
    public static String toLocal(Date date) {
        return new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss", Locale.US).format(date);
    }
    public static String toIso(Date date) {
        SimpleDateFormat format = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Locale.US);
        format.setTimeZone(TimeZone.getTimeZone("UTC"));
        return format.format(date);
    }
    public static Date fromLocal(String value) throws java.text.ParseException {
        return parse(value, new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss", Locale.US));
    }
    public static Date fromIso(String value) throws java.text.ParseException {
        SimpleDateFormat format = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Locale.US);
        format.setTimeZone(TimeZone.getTimeZone("UTC"));
        return parse(value, format);
    }
    private static Date parse(String value, SimpleDateFormat format) throws java.text.ParseException {
        format.setLenient(false);
        ParsePosition position = new ParsePosition(0);
        Date result = format.parse(value.trim(), position);
        if (result == null || position.getIndex() != value.trim().length()) throw new java.text.ParseException("Invalid date", Math.max(0, position.getErrorIndex()));
        return result;
    }
    private static String normalize(String value) {
        StringBuilder out = new StringBuilder();
        for (int i=0;i<value.trim().length();i++) {
            char c=value.trim().charAt(i);
            if(c>='\u06F0'&&c<='\u06F9') c=(char)('0'+c-'\u06F0');
            else if(c>='\u0660'&&c<='\u0669') c=(char)('0'+c-'\u0660');
            out.append(c);
        }
        return out.toString();
    }
}
