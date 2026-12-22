package ir.ax6.nativeapp.core.tools;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.Map;

/** Unit conversion definitions and pure conversion logic matching the web tool's categories. */
public final class UnitConverterEngine {
    private static final Map<String, Double> LENGTH = map(
            "m",1d,"km",1000d,"cm",0.01d,"mm",0.001d,"µm",1e-6,"mile",1609.344,"yard",0.9144,"foot",0.3048,"inch",0.0254,"nautical_mile",1852d);
    private static final Map<String, Double> WEIGHT = map(
            "kg",1d,"g",0.001d,"mg",1e-6,"tonne",1000d,"lb",0.45359237,"oz",0.028349523125,"stone",6.35029318);
    private static final Map<String, Double> VOLUME = map(
            "L",1d,"mL",0.001d,"m3",1000d,"gallon_US",3.785411784,"gallon_UK",4.54609,"quart_US",0.946352946,"pint_US",0.473176473,"cup_US",0.2365882365,"fl_oz_US",0.0295735295625,"tbsp",0.01478676478125,"tsp",0.00492892159375);
    private static final Map<String, Double> AREA = map(
            "m2",1d,"km2",1e6,"cm2",0.0001,"hectare",10000d,"acre",4046.8564224,"sq_mile",2589988.110336,"sq_foot",0.09290304,"sq_inch",0.00064516);
    private static final Map<String, Double> SPEED = map(
            "m/s",1d,"km/h",1000d/3600d,"mph",1609.344/3600d,"knot",1852d/3600d,"ft/s",0.3048);
    private static final Map<String, Double> TIME = map(
            "second",1d,"minute",60d,"hour",3600d,"day",86400d,"week",604800d,"millisecond",0.001d,"year",31557600d);
    private static final Map<String, Double> DATA = map(
            "byte",1d,"bit",0.125d,"KB",1000d,"KiB",1024d,"MB",1e6,"MiB",1048576d,"GB",1e9,"GiB",1073741824d,"TB",1e12,"TiB",1099511627776d);

    private UnitConverterEngine() { }
    private static Map<String, Double> map(Object... pairs) {
        Map<String, Double> result = new LinkedHashMap<>();
        for (int i=0;i<pairs.length;i+=2) result.put((String)pairs[i], (Double)pairs[i+1]);
        return result;
    }
    public static String[] categories() { return new String[]{"Length","Weight","Temperature","Volume","Area","Speed","Time","Data"}; }
    public static String[] units(String category) {
        if ("Temperature".equals(category)) return new String[]{"C","F","K"};
        Map<String,Double> values = values(category);
        return values.keySet().toArray(new String[0]);
    }
    private static Map<String,Double> values(String category) {
        switch(category) {
            case "Length": return LENGTH; case "Weight": return WEIGHT; case "Volume": return VOLUME;
            case "Area": return AREA; case "Speed": return SPEED; case "Time": return TIME; case "Data": return DATA;
            default: throw new IllegalArgumentException("Unknown category");
        }
    }
    public static double convert(String category, String from, String to, double value) {
        if (Double.isNaN(value) || Double.isInfinite(value)) throw new IllegalArgumentException("Invalid value");
        if (from.equals(to)) return value;
        if ("Temperature".equals(category)) {
            double c = "C".equals(from) ? value : "F".equals(from) ? (value-32)*5/9 : value-273.15;
            return "C".equals(to) ? c : "F".equals(to) ? c*9/5+32 : c+273.15;
        }
        Map<String,Double> units = values(category);
        if (!units.containsKey(from) || !units.containsKey(to)) throw new IllegalArgumentException("Invalid unit");
        return value * units.get(from) / units.get(to);
    }
    public static String format(double value) {
        if (Double.isNaN(value) || Double.isInfinite(value)) return "-";
        return BigDecimal.valueOf(value).stripTrailingZeros().toString();
    }
}
