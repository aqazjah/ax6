package ir.ax6.nativeapp.core.tools;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** Small strict JSON parser/formatter for offline use without runtime dependencies. */
public final class JsonFormatterEngine {
    private JsonFormatterEngine() { }
    public static String format(String source,int spaces,boolean tabs){Object value=new Parser(source).parse();return write(value,tabs?"\t":repeat(" ",Math.max(0,Math.min(8,spaces))),0);}
    public static String minify(String source){return write(new Parser(source).parse(),"",0);}
    public static String type(String source){Object v=new Parser(source).parse();if(v==null)return "null";if(v instanceof Map)return "object";if(v instanceof List)return "array";if(v instanceof String)return "string";if(v instanceof Boolean)return "boolean";return "number";}
    private static String write(Object v,String indent,int depth){
        if(v==null)return "null";
        if(v instanceof String)return quote((String)v);
        if(v instanceof Boolean||v instanceof BigDecimal)return v.toString();
        if(v instanceof List){List<?> a=(List<?>)v;if(a.isEmpty())return "[]";StringBuilder b=new StringBuilder("[");for(int i=0;i<a.size();i++){if(i>0)b.append(',');if(!indent.isEmpty())b.append('\n').append(repeat(indent,depth+1));b.append(write(a.get(i),indent,depth+1));}if(!indent.isEmpty())b.append('\n').append(repeat(indent,depth));return b.append(']').toString();}
        Map<?,?> m=(Map<?,?>)v;if(m.isEmpty())return "{}";StringBuilder b=new StringBuilder("{");int i=0;for(Map.Entry<?,?> e:m.entrySet()){if(i++>0)b.append(',');if(!indent.isEmpty())b.append('\n').append(repeat(indent,depth+1));b.append(quote((String)e.getKey())).append(indent.isEmpty()?":":": ").append(write(e.getValue(),indent,depth+1));}if(!indent.isEmpty())b.append('\n').append(repeat(indent,depth));return b.append('}').toString();
    }
    private static String quote(String s){StringBuilder b=new StringBuilder("\"");for(int i=0;i<s.length();i++){char c=s.charAt(i);switch(c){case '"':b.append("\\\"");break;case '\\':b.append("\\\\");break;case '\b':b.append("\\b");break;case '\f':b.append("\\f");break;case '\n':b.append("\\n");break;case '\r':b.append("\\r");break;case '\t':b.append("\\t");break;default:if(c<0x20)b.append(String.format("\\u%04x",(int)c));else b.append(c);}}return b.append('"').toString();}
    private static String repeat(String s,int n){StringBuilder b=new StringBuilder();for(int i=0;i<n;i++)b.append(s);return b.toString();}
    private static final class Parser{
        final String s;int p=0;Parser(String source){if(source==null)throw new IllegalArgumentException("JSON input is empty");s=source;}
        Object parse(){skip();Object v=value();skip();if(p!=s.length())fail("Unexpected trailing input");return v;}
        Object value(){skip();if(p>=s.length())return fail("Expected a value");char c=s.charAt(p);if(c=='{')return object();if(c=='[')return array();if(c=='"')return string();if(c=='t'){literal("true");return Boolean.TRUE;}if(c=='f'){literal("false");return Boolean.FALSE;}if(c=='n'){literal("null");return null;}return number();}
        Map<String,Object> object(){p++;skip();Map<String,Object> m=new LinkedHashMap<>();if(take('}'))return m;while(true){skip();if(p>=s.length()||s.charAt(p)!='"')fail("Expected object key");String k=string();skip();expect(':');Object v=value();m.put(k,v);skip();if(take('}'))return m;expect(',');}}
        List<Object> array(){p++;skip();List<Object>a=new ArrayList<>();if(take(']'))return a;while(true){a.add(value());skip();if(take(']'))return a;expect(',');}}
        String string(){expect('"');StringBuilder b=new StringBuilder();while(p<s.length()){char c=s.charAt(p++);if(c=='"')return b.toString();if(c<0x20)fail("Control character in string");if(c=='\\'){if(p>=s.length())fail("Incomplete escape");char e=s.charAt(p++);switch(e){case '"':case '\\':case '/':b.append(e);break;case 'b':b.append('\b');break;case 'f':b.append('\f');break;case 'n':b.append('\n');break;case 'r':b.append('\r');break;case 't':b.append('\t');break;case 'u':if(p+4>s.length())fail("Incomplete unicode escape");try{b.append((char)Integer.parseInt(s.substring(p,p+4),16));}catch(NumberFormatException ex){fail("Invalid unicode escape");}p+=4;break;default:fail("Invalid escape");}}else b.append(c);}return fail("Unterminated string");}
        BigDecimal number(){int start=p;if(take('-')){}if(take('0')){if(p<s.length()&&Character.isDigit(s.charAt(p)))fail("Leading zero");}else{digits();}if(take('.'))digits();if(take('e')||take('E')){if(!take('+'))take('-');digits();}try{return new BigDecimal(s.substring(start,p));}catch(Exception e){return fail("Invalid number");}}
        void digits(){int start=p;while(p<s.length()&&s.charAt(p)>='0'&&s.charAt(p)<='9')p++;if(start==p)fail("Expected digit");}
        void literal(String x){if(!s.startsWith(x,p))fail("Invalid literal");p+=x.length();}
        void skip(){while(p<s.length()&&Character.isWhitespace(s.charAt(p)))p++;}
        boolean take(char c){if(p<s.length()&&s.charAt(p)==c){p++;return true;}return false;}
        void expect(char c){if(!take(c))fail("Expected '"+c+"'");}
        <T>T fail(String msg){throw new IllegalArgumentException(msg+" at position "+p);}
    }
}
