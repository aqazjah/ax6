package ir.ax6.nativeapp.core.tools;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Calendar;

/** Pure local calculation functions for the native calculator tools. */
public final class CalculatorEngine {
    private CalculatorEngine() { }

    public static double bmi(double weightKg, double heightCm) {
        if (!finite(weightKg) || !finite(heightCm) || weightKg <= 0 || heightCm <= 0) {
            throw new IllegalArgumentException("Weight and height must be positive finite values");
        }
        double meters = heightCm / 100.0;
        return round(weightKg / (meters * meters), 1);
    }

    public static double percentageOf(double percentage, double value) {
        if (!finite(percentage) || !finite(value)) {
            throw new IllegalArgumentException("Values must be finite");
        }
        return round((percentage / 100.0) * value, 2);
    }

    public static TipBreakdown tip(double bill, double percentage, int people) {
        if (!finite(bill) || !finite(percentage) || bill < 0 || percentage < 0 || people < 1) {
            throw new IllegalArgumentException("Invalid bill, percentage or people count");
        }
        double tip = round(bill * percentage / 100.0, 2);
        double total = round(bill + tip, 2);
        return new TipBreakdown(tip, total, round(total / people, 2));
    }

    public static Age age(Calendar birth, Calendar today) {
        if (birth == null || today == null) throw new IllegalArgumentException("Dates are required");
        Calendar b = (Calendar) birth.clone();
        Calendar t = (Calendar) today.clone();
        clearTime(b);
        clearTime(t);
        if (b.after(t)) throw new IllegalArgumentException("Birth date is in the future");
        int years = 0;
        int months = 0;
        Calendar cursor = (Calendar) b.clone();
        while (true) {
            Calendar next = (Calendar) cursor.clone();
            next.add(Calendar.YEAR, 1);
            if (next.after(t)) break;
            cursor = next;
            years++;
        }
        while (true) {
            Calendar next = (Calendar) cursor.clone();
            next.add(Calendar.MONTH, 1);
            if (next.after(t)) break;
            cursor = next;
            months++;
        }
        int days = 0;
        while (true) {
            Calendar next = (Calendar) cursor.clone();
            next.add(Calendar.DAY_OF_MONTH, 1);
            if (next.after(t)) break;
            cursor = next;
            days++;
        }
        return new Age(years, months, days);
    }

    private static boolean finite(double value) {
        return !Double.isNaN(value) && !Double.isInfinite(value);
    }

    private static void clearTime(Calendar value) {
        value.set(Calendar.HOUR_OF_DAY, 0);
        value.set(Calendar.MINUTE, 0);
        value.set(Calendar.SECOND, 0);
        value.set(Calendar.MILLISECOND, 0);
    }

    private static double round(double value, int scale) {
        return BigDecimal.valueOf(value).setScale(scale, RoundingMode.HALF_UP).doubleValue();
    }

    public static final class TipBreakdown {
        public final double tip;
        public final double total;
        public final double perPerson;
        TipBreakdown(double tip, double total, double perPerson) {
            this.tip = tip; this.total = total; this.perPerson = perPerson;
        }
    }

    public static final class Age {
        public final int years;
        public final int months;
        public final int days;
        Age(int years, int months, int days) {
            this.years = years; this.months = months; this.days = days;
        }
    }
}
