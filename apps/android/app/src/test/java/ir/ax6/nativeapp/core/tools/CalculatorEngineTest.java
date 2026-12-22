package ir.ax6.nativeapp.core.tools;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;
import java.util.Calendar;
import java.util.GregorianCalendar;
import org.junit.Test;

public class CalculatorEngineTest {
    @Test public void calculatesBmi() {
        assertEquals(22.9, CalculatorEngine.bmi(70, 175), 0.01);
    }
    @Test public void rejectsInvalidBmiInputs() {
        try { CalculatorEngine.bmi(70, 0); throw new AssertionError("Expected validation"); }
        catch (IllegalArgumentException expected) { assertTrue(true); }
    }
    @Test public void calculatesPercentage() {
        assertEquals(25.0, CalculatorEngine.percentageOf(10, 250), 0.001);
    }
    @Test public void calculatesTipAndSplit() {
        CalculatorEngine.TipBreakdown result = CalculatorEngine.tip(100, 15, 4);
        assertEquals(15.0, result.tip, 0.001);
        assertEquals(115.0, result.total, 0.001);
        assertEquals(28.75, result.perPerson, 0.001);
    }
    @Test public void calculatesAgeAcrossMonthBoundary() {
        Calendar birth = new GregorianCalendar(2000, Calendar.JANUARY, 31);
        Calendar today = new GregorianCalendar(2000, Calendar.MARCH, 1);
        CalculatorEngine.Age age = CalculatorEngine.age(birth, today);
        assertEquals(0, age.years);
        assertEquals(1, age.months);
        assertEquals(1, age.days);
    }
    @Test public void rejectsFutureBirthDate() {
        try {
            CalculatorEngine.age(new GregorianCalendar(2030, Calendar.JANUARY, 1),
                    new GregorianCalendar(2029, Calendar.JANUARY, 1));
            throw new AssertionError("Expected validation");
        } catch (IllegalArgumentException expected) { assertTrue(true); }
    }
}
