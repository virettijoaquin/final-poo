window.STUDY_DATA = window.STUDY_DATA || { uvas: [], roadmap: [] };

window.STUDY_DATA.uvas.push({
  id: "uva4",
  number: "UVA 4",
  title: "Framework de Colecciones, Comparación de Objetos y Ordenamiento en Java",
  subtitle: "Jerarquía Collection (List, Set) y Map, cursores Iterator, contratos y reglas de equals() y hashCode(), ordenamiento natural (Comparable) y personalizado (Comparator).",
  sourceFile: "2.md",
  bibliography: [
    "GUARDATI, Silvia (2015). Cap. 4, 5 y 6 — Estructuras de datos básicas POO con JAVA (Alfaomega)"
  ],
  cheatSheetSummary: "<strong>Mapa mental express de UVA 4:</strong> Para superar el tamaño fijo de los arreglos, Java provee colecciones dinámicas: de la interfaz raíz <strong><code>Collection</code></strong> nacen <strong><code>List</code></strong> (ordenada por índice, <em>acepta duplicados</em>: <code>ArrayList</code>, <code>LinkedList</code>, <code>Vector</code>) y <strong><code>Set</code></strong> (<em>sin duplicados</em>: <code>HashSet</code>, <code>LinkedHashSet</code>, <code>SortedSet/TreeSet</code>); mientras que <strong><code>Map</code></strong> (pares clave única → valor: <code>HashMap</code>, <code>LinkedHashMap</code>, <code>SortedMap/TreeMap</code>) <strong>NO hereda de <code>Collection</code></strong>. Para que <code>HashSet/HashMap</code> funcionen bien debemos sobrescribir juntos <strong><code>equals()</code> y <code>hashCode()</code></strong>, y para ordenar usamos <strong><code>Comparable</code> (<code>compareTo</code>, orden natural interno)</strong> o <strong><code>Comparator</code> (<code>compare</code>, criterios externos)</strong>.",
  topics: [
    {
      id: "uva4-colecciones",
      code: "4.1",
      title: "Framework de Colecciones: List, Set, Map e Iterator",
      tags: ["Collection", "List", "Set", "Map", "ArrayList vs LinkedList", "HashSet vs TreeSet", "Iterator"],
      highYield: true,
      story: {
        title: "La fila del cine con tickets repetidos, el club VIP sin clones y el guardarropa con fichas",
        content: `<p>Ya vimos en UVA 2 que un arreglo común es una caja de plástico rígida: si compraste de 10 lugares y llega el invitado 11, te quedaste corto. Las <strong>Colecciones</strong> son contenedores elásticos que crecen y se achican solos, organizados en tres familias según qué regla de admisión necesites:</p>
        <p>• <strong><code>List</code> (La fila numerada):</strong> Cada elemento tiene su butaca <code>0, 1, 2...</code> y <strong>se permiten repetidos</strong> (Juan puede comprar dos lugares en la lista).</p>
        <p>• <strong><code>Set</code> (El padrón / diccionario sin duplicados):</strong> Como un diccionario donde una palabra no aparece dos veces: si intentás meter un elemento que ya estaba, simplemente lo rechaza. <strong>Cero duplicados.</strong></p>
        <p>• <strong><code>Map</code> (El guardarropa con ficha Clave → Valor):</strong> Dejás tu campera (el <em>Valor</em>) y te dan una ficha única con número o DNI (la <em>Clave</em>). Dos personas distintas pueden tener la misma campera negra (valores repetidos), ¡pero <strong>jamás hay dos fichas con la misma Clave</strong>! Y ojo al dato de examen: el guardarropa <code>Map</code> está en el mismo edificio, pero <strong>NO es hijo de <code>Collection</code></strong>.</p>`
      },
      technical: {
        content: `<p><strong>1. Jerarquía oficial del Framework de Colecciones (<code>java.util</code>):</strong></p>
        <ul>
          <li>De la interfaz raíz <strong><code>Collection&lt;E&gt;</code></strong> heredan <strong><code>List&lt;E&gt;</code></strong> y <strong><code>Set&lt;E&gt;</code></strong>.</li>
          <li><strong><code>Map&lt;K, V&gt;</code></strong> forma parte del framework de colecciones, pero <strong>NO hereda de <code>Collection</code></strong> porque almacena pares/tuplas <code>(clave, valor)</code> en lugar de elementos individuales sueltos.</li>
          <li>Junto a las interfaces, Java provee las clases utilitarias con métodos estáticos <strong><code>Collections</code></strong> y <strong><code>Arrays</code></strong> (ordenación, búsqueda, etc.).</li>
        </ul>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Interfaz</th><th>Reglas Fundamentales y Métodos Clave</th><th>Implementaciones y Cuándo Elegir Cada Una</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong><code>List</code></strong><br><em>(Hija de Collection)</em></td>
                <td>Secuencia ordenada posicionalmente. <strong>Permite duplicados</strong>. Acceso por índice.<br>Métodos: <code>add(o)</code> / <code>add(pos, o)</code>, <code>get(pos)</code>, <code>remove(pos)</code>, <code>size()</code>.</td>
                <td>• <strong><code>ArrayList</code></strong>: arreglo dinámico; acceso aleatorio <code>get(i)</code> rapidísimo <code>O(1)</code>.<br>• <strong><code>LinkedList</code></strong>: nodos enlazados; inserción/borrado rápido en extremos.<br>• <strong><code>Vector</code></strong>: lista clásica <strong>sincronizada</strong> (legada/multihilo).</td>
              </tr>
              <tr>
                <td><strong><code>Set</code></strong><br><em>(Hija de Collection)</em></td>
                <td>Conjunto <strong>SIN elementos duplicados</strong> (analogía de cátedra: <em>"similar a un diccionario"</em>). Sin acceso por índice <code>get(i)</code>.</td>
                <td>• <strong><code>HashSet</code></strong>: tabla hash; el más común y rápido <code>O(1)</code>, no garantiza ningún orden.<br>• <strong><code>LinkedHashSet</code></strong>: tabla hash + lista; recuerda el <strong>orden de inserción</strong>.<br>• <strong><code>SortedSet</code> / <code>TreeSet</code></strong>: árbol rojo-negro; mantiene elementos <strong>ordenados</strong> (natural o <code>Comparator</code>).</td>
              </tr>
              <tr>
                <td><strong><code>Map</code></strong><br><em>(NO hereda de Collection)</em></td>
                <td>Conjunto de tuplas <strong>Clave → Valor</strong> con <strong>claves únicas</strong> (si hacés <code>put</code> con clave repetida, pisa el valor anterior).<br>Métodos: <code>put(k, v)</code>, <code>get(k)</code>, <code>size()</code>, <code>clear()</code>, <code>keySet()</code>, <code>values()</code>.</td>
                <td>• <strong><code>HashMap</code></strong>: acceso constante <code>O(1)</code> con buena función hash; sin orden.<br>• <strong><code>LinkedHashMap</code></strong>: preserva el <strong>orden de inserción</strong> de claves.<br>• <strong><code>SortedMap</code> / <code>TreeMap</code></strong>: mantiene las <strong>claves ordenadas</strong> en forma ascendente.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>2. Recorrido mediante Cursores (<code>Iterator</code>):</strong> Mientras que una <code>List</code> puede recorrerse por índice (<code>for (int pos = 0; pos &lt; miLista.size(); pos++)</code>), un <code>Set</code> no tiene índices posicionales. El cursor estándar <strong><code>Iterator</code></strong> permite recorrer uniformemente cualquier <code>Collection</code> (<code>List</code> o <code>Set</code>) mediante <code>hasNext()</code> (¿queda otro?) y <code>next()</code> (dame el siguiente y avanzá el cursor).</p>`
      },
      examTrap: `<p><strong>Tres preguntas clásicas de examen en UVA 4.1:</strong><br>
      1. <em>"¿<code>Map</code> extiende de <code>Collection</code>?"</em> → <strong>¡FALSO!</strong> Es la trampa #1 de colecciones. <code>Map</code> tiene su propia raíz aparte porque maneja pares <code>(K, V)</code> (por eso usa <code>put</code> en vez de <code>add</code>), aunque podés obtener vistas <code>Collection</code> con <code>map.keySet()</code> (devuelve un <code>Set</code>) y <code>map.values()</code>.<br>
      2. <em>"¿Cuándo elijo <code>ArrayList</code> vs. <code>LinkedList</code>?"</em> → Si leés mucho por posición (<code>get(pos)</code>), gana <strong><code>ArrayList</code></strong>; si insertás y eliminás constantemente al principio/medio sin buscar por índice, conviene <strong><code>LinkedList</code></strong>.<br>
      3. <em>"¿Qué diferencia hay entre <code>Collection</code> (sin s) y <code>Collections</code> (con s)?"</em> → <code>Collection</code> es la <strong>interfaz raíz</strong>; <code>Collections</code> es una <strong>clase utilitaria</strong> con métodos <code>static</code> como <code>Collections.sort(lista)</code>.</p>`,
      example: {
        title: "Uso práctico de List, Set, Map y recorrido con Iterator",
        explanation: "Incluye los métodos exactos de Map y el patrón de cursor Iterator de la diapositiva de cátedra:",
        blocks: [
          {
            lang: "Java",
            label: "List vs. Set vs. Map y recorrido con cursor Iterator",
            code: `import java.util.*;

public class DemoColecciones {
    public static void main(String[] args) {
        // 1. LIST: mantiene orden de llegada y acepta duplicados
        List<String> turnos = new ArrayList<>();
        turnos.add("Ana");
        turnos.add("Carlos");
        turnos.add("Ana"); // Permitido -> size() es 3, turnos.get(0) es "Ana"

        // 2. SET: elimina duplicados automáticamente
        Set<String> invitadosUnicos = new HashSet<>(turnos); // Solo quedan "Ana" y "Carlos" (size = 2)

        // Recorrido universal con cursor Iterator (patrón oficial de cátedra):
        for (Iterator<String> it = invitadosUnicos.iterator(); it.hasNext(); ) {
            String nombre = it.next();
            System.out.println("Invitado en Set: " + nombre);
        }

        // 3. MAP (NO hereda de Collection): pares Clave única -> Valor
        Map<Integer, String> legajos = new TreeMap<>(); // TreeMap ordena por clave ascendente!
        legajos.put(1050, "Carlos");
        legajos.put(1012, "Ana");
        legajos.put(1050, "Carlos Gómez"); // Misma clave -> actualiza el valor!

        String alumno = legajos.get(1012);     // "Ana"
        Set<Integer> claves = legajos.keySet(); // [1012, 1050] (ordenadas por TreeMap)
        Collection<String> nombres = legajos.values();
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "Hash = Rápido sin orden · Linked = Orden de llegada · Tree = Ordenado A-Z/1-9",
        title: "Dominá las 6 implementaciones (Set y Map) con una sola regla de prefijos",
        content: `<p>Mirá qué magia: tanto en <code>Set</code> como en <code>Map</code> los 3 prefijos hacen <strong>exactamente lo mismo</strong>:<br>
        • <strong><code>Hash</code></strong> (<code>HashSet</code> / <code>HashMap</code>) = Velocidad máxima <code>O(1)</code>, <strong>desordenado</strong> (usa <code>hashCode</code>).<br>
        • <strong><code>LinkedHash</code></strong> (<code>LinkedHashSet</code> / <code>LinkedHashMap</code>) = Recuerda el <strong>orden en que los insertaste</strong>.<br>
        • <strong><code>Tree</code></strong> (<code>TreeSet</code> / <code>TreeMap</code>) = Árbol que los mantiene <strong>ordenados de menor a mayor</strong> (usa <code>Comparable/Comparator</code>).</p>`
      },
      relations: [
        {
          targetId: "uva1-primitivos-wrappers",
          targetName: "Clases Wrapper (Integer, Double) obligatorias en Genéricos",
          targetUva: "UVA 1",
          type: "Restricción de tipos",
          explanation: "Ninguna colección (List, Set ni Map) acepta tipos primitivos crudos: siempre debemos parametrizarlas con objetos o Wrappers de UVA 1, como Map<Integer, String>."
        },
        {
          targetId: "uva2-arreglos",
          targetName: "Arreglos de Tamaño Fijo vs. Colecciones Dinámicas",
          targetUva: "UVA 2",
          type: "Superación de inmutabilidad",
          explanation: "En UVA 2 el arreglo tenía tamaño fijo (.length); en UVA 4 ArrayList encapsula un arreglo interno que se redimensiona solo y expone su cantidad actual con .size()."
        },
        {
          targetId: "uva3-solid",
          targetName: "Polimorfismo y DIP: declarar la Interfaz (List) e instanciar la Clase (ArrayList)",
          targetUva: "UVA 3",
          type: "Buena práctica SOLID",
          explanation: "Escribir 'List<Auto> autos = new ArrayList<>();' aplica DIP y Bajo Acoplamiento: tu código depende de la abstracción List, pudiendo cambiar mañana a new LinkedList<>() en una sola línea."
        },
        {
          targetId: "uva4-equals-hashcode",
          targetName: "Contratos de equals()/hashCode() y Comparable/Comparator",
          targetUva: "UVA 4",
          type: "Motor interno de Set y Map",
          explanation: "HashSet y HashMap dependen de hashCode() y equals() para detectar duplicados/claves; mientras que TreeSet y TreeMap dependen de Comparable o Comparator para mantener el árbol ordenado."
        }
      ],
      glossary: [
        { term: "Interfaz Collection", definition: "Interfaz raíz de la jerarquía de grupos de objetos individuales en Java, de la cual derivan List y Set (pero no Map)." },
        { term: "Iterator (Cursor)", definition: "Objeto patrón cursor que permite recorrer secuencialmente los elementos de cualquier colección mediante hasNext() y next() sin exponer su estructura interna." },
        { term: "Interfaz Map", definition: "Estructura de datos de tuplas clave-valor que asocia cada clave única a un valor; integra el framework de colecciones sin extender Collection." }
      ],
      quiz: [
        {
          q: "Compará List, Set y Map indicando: si heredan de Collection, cómo tratan a los duplicados y qué diferencia hay entre usar Hash, LinkedHash y Tree.",
          a: "List y Set heredan de Collection; Map NO hereda de Collection. List mantiene orden posicional por índice y permite duplicados; Set no permite elementos duplicados; Map almacena pares clave-valor donde las claves no admiten duplicados (los valores sí). En Set y Map: Hash (HashSet/HashMap) prioriza velocidad O(1) sin garantizar orden; LinkedHash preserva el orden de inserción; y Tree (TreeSet/TreeMap) mantiene los elementos o claves ordenados ascendentemente."
        }
      ]
    },
    {
      id: "uva4-equals-hashcode",
      code: "4.2",
      title: "Igualdad e Identidad: Contratos y Reglas de equals() y hashCode()",
      tags: ["equals", "hashCode", "Buckets", "Colisiones", "Primo 31", "Simetría", "Transitividad", "Consistencia"],
      highYield: true,
      story: {
        title: "El archivo gigante con cajones numerados (buckets) de la oficina de DNI",
        content: `<p>Imaginá una oficina con 1 millón de fichas de personas. Si metés todas las fichas en una sola pila y querés saber si ya está <em>"Ana, 25 años"</em>, tendrías que revisar las 1.000.000 de fichas una por una con lupa (<strong><code>equals()</code></strong>): ¡tardarías horas!</p>
        <p>En cambio, un <code>HashSet</code> o <code>HashMap</code> arma 1.000 cajones numerados (<strong>buckets</strong>). Cuando llega una ficha, primero le aplica una fórmula matemática rapidísima a sus datos que devuelve un número entero de cajón: ese número es el <strong><code>hashCode()</code></strong> (por ejemplo, cajón <code>#412</code>). Vas directo al cajón <code>#412</code> (que tiene apenas 1 o 2 fichas adentro) y recién ahí comparás con lupa (<strong><code>equals()</code></strong>) si ya estaba Ana.</p>
        <p>Ahora pensá qué desastre pasaría si dos fichas de la misma Ana fueran iguales según <code>equals()</code>, ¡pero tu fórmula rota mandara una al cajón <code>#412</code> y la otra al cajón <code>#899</code>! Nunca la encontrarías y meterías duplicados en un <code>HashSet</code>. Por eso la ley sagrada de Java dice: <strong>si dos objetos son iguales según <code>equals()</code>, están OBLIGADOS a dar exactamente el mismo <code>hashCode()</code></strong>.</p>`
      },
      technical: {
        content: `<p><strong>1. Comparar igualdad con <code>equals(Object anotherObject)</code>:</strong></p>
        <ul>
          <li>Heredado de la clase raíz <code>Object</code>. Su implementación original solo compara referencias de memoria (<code>this == anotherObject</code>, es decir, si apuntan a la misma celda del Heap).</li>
          <li>Debemos <strong>sobrescribirlo (<code>@Override</code>)</strong> cuando queremos igualdad lógica/semántica (comparar el estado interno de los atributos).</li>
          <li><strong>Las 3 reglas obligatorias de <code>equals()</code> destacadas por la cátedra:</strong>
            <ol>
              <li><strong>Simetría:</strong> Si <code>a.equals(b)</code> retorna <code>true</code>, entonces <code>b.equals(a)</code> también debe retornar <code>true</code> (y viceversa).</li>
              <li><strong>Transitividad:</strong> Si <code>a.equals(b)</code> es <code>true</code> y <code>b.equals(c)</code> es <code>true</code>, entonces <code>a.equals(c)</code> debe ser <code>true</code>.</li>
              <li><strong>Consistencia:</strong> Mientras no cambien los atributos que intervienen en la comparación, invocar <code>a.equals(b)</code> múltiples veces debe arrojar siempre el mismo resultado.</li>
            </ol>
            <em>(Más reflexividad <code>a.equals(a) == true</code> y nulidad <code>a.equals(null) == false</code>).</em>
          </li>
        </ul>
        <p><strong>2. Distribución en estructuras Hash con <code>hashCode()</code>:</strong></p>
        <ul>
          <li>Retorna un número entero (<code>int</code>) utilizado por <code>HashSet</code> y <code>HashMap</code> para calcular en qué <strong>bucket (cubo/casillero)</strong> guardar y buscar el objeto en tiempo casi constante <code>O(1)</code>.</li>
          <li><strong>Las 3 reglas obligatorias de <code>hashCode()</code> de la cátedra:</strong>
            <ol>
              <li><strong>Consistencia interna:</strong> Debe devolver el mismo entero durante toda la ejecución mientras no se modifiquen los atributos usados en <code>equals()</code>.</li>
              <li><strong>Consistencia con <code>equals()</code>:</strong> <strong>Si <code>a.equals(b)</code> es <code>true</code>, entonces <code>a.hashCode() == b.hashCode()</code> DEBE ser verdadero sin excepción.</strong></li>
              <li><strong>Manejo de colisiones:</strong> Si dos objetos son <em>distintos</em> según <code>equals()</code>, <strong>NO es obligatorio</strong> que tengan distinto <code>hashCode()</code> (cuando coinciden ocurre una <em>colisión de hash</em> en el mismo bucket, que la colección resuelve desambiguando con <code>equals()</code>), pero minimizar colisiones mejora drásticamente el rendimiento.</li>
            </ol>
          </li>
          <li><strong>¿Por qué el número primo <code>31</code>?</strong> Para combinar hashes de varios atributos reduciendo colisiones (ej. clase <code>Book</code> multiplicando por <code>31</code>), ya que al ser primo impar dispersa bien los bits y la JVM lo optimiza rápido (<code>31 * i == (i &lt;&lt; 5) - i</code>).</li>
        </ul>`
      },
      examTrap: `<p><strong>PREGUNTA TRAMPA DE VERDADERO/FALSO EN CASI TODOS LOS FINALES:</strong><br>
      • <em>"Si <code>a.equals(b)</code> es <code>true</code> → ¿<code>a.hashCode() == b.hashCode()</code>?"</em> → <strong>VERDADERO (Obligatorio por contrato).</strong><br>
      • <em>"Si <code>a.hashCode() == b.hashCode()</code> → ¿entonces <code>a.equals(b)</code> es necesariamente <code>true</code>?"</em> → <strong>¡FALSO!</strong> Dos objetos completamente distintos pueden caer por azar en el mismo entero (eso se llama <strong>colisión de hash</strong>); van al mismo bucket y ahí <code>equals()</code> confirma que son distintos.</p>`,
      example: {
        title: "Implementación canónica de equals() y hashCode() (Ejemplos Person y Book de cátedra)",
        explanation: "Seguimos exactamente los pasos de validación de la presentación (identidad, nulidad, getClass, casteo, atributos y primo 31):",
        blocks: [
          {
            lang: "Java",
            label: "Sobrescritura completa y consistente de equals() y hashCode() con primo 31",
            code: `import java.util.Objects;

public class Book {
    private String title;
    private String author;

    public Book(String title, String author) {
        this.title = title;
        this.author = author;
    }

    @Override
    public boolean equals(Object obj) {
        // 1. ¿Apuntan exactamente a la misma dirección en el Heap?
        if (this == obj) return true;
        // 2. ¿Es null o de una clase distinta?
        if (obj == null || getClass() != obj.getClass()) return false;
        // 3. Casteo seguro y comparación de atributos relevantes
        Book other = (Book) obj;
        return Objects.equals(this.title, other.title) &&
               Objects.equals(this.author, other.author);
    }

    @Override
    public int hashCode() {
        // Combinación clásica de cátedra usando el número primo 31 para minimizar colisiones
        int result = (title != null) ? title.hashCode() : 0;
        result = 31 * result + ((author != null) ? author.hashCode() : 0);
        return result;
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "S.T.C. para equals · 'Iguales ⇒ Mismo Cajón (pero Mismo Cajón ⇏ Iguales)' + Primo 31",
        title: "Las reglas de oro para no caer en ningún Verdadero/Falso",
        content: `<p>• Reglas de <code>equals()</code> = <strong>S.T.C.</strong>: <strong>S</strong>imetría, <strong>T</strong>ransitividad, <strong>C</strong>onsistencia.<br>
        • Ley de pareja inseparable: <em>"Si sobrescribís <code>equals()</code>, estás obligado a sobrescribir <code>hashCode()</code> usando los mismos atributos"</em>.<br>
        • Flecha de una sola mano: <code>equals true ⟹ mismo hashCode</code> (SIEMPRE); <code>mismo hashCode ⟹ puede ser colisión</code>.</p>`
      },
      relations: [
        {
          targetId: "uva1-origen-filosofia",
          targetName: "Herencia del Modelo Superior Object",
          targetUva: "UVA 1",
          type: "Origen de ambos métodos",
          explanation: "Todas las clases tienen equals() y hashCode() porque en UVA 1 vimos que todas heredan implícitamente del patrón supremo java.lang.Object."
        },
        {
          targetId: "uva2-memoria-referencias",
          targetName: "Direcciones en el Heap vs. Estado Interno",
          targetUva: "UVA 2",
          type: "Identidad (==) vs. Igualdad (equals)",
          explanation: "El operador == de UVA 2 compara identidad física (si ambas variables apuntan a la misma coordenada del Heap); equals() sobrescrito compara equivalencia de estado entre dos objetos distintos del Heap."
        },
        {
          targetId: "uva3-sobrescritura-uml",
          targetName: "Sobrescritura (@Override) y Casteo Explícito",
          targetUva: "UVA 3 y UVA 2",
          type: "Firma estricta Object",
          explanation: "La firma debe ser exactamente public boolean equals(Object obj) con @Override y casteo explícito interno. Si pusieras equals(Book b), sería Sobrecarga y HashSet seguiría llamando al equals de Object!"
        }
      ],
      glossary: [
        { term: "Bucket (Cubo)", definition: "Compartimento interno de una tabla hash (HashSet/HashMap) seleccionado a partir del hashCode() donde se alojan los objetos." },
        { term: "Colisión de Hash", definition: "Situación válida en la que dos objetos distintos según equals() producen el mismo número entero de hashCode() y caen en el mismo bucket." }
      ],
      quiz: [
        {
          q: "¿Qué problema concreto ocurre en un HashSet<Persona> si sobrescribís equals() en Persona comparando por DNI, pero te olvidás de sobrescribir hashCode()?",
          a: "Se rompe el contrato fundamental entre equals y hashCode: dos instancias nuevas con el mismo DNI darán true en equals(), pero como heredan el hashCode() de Object (basado en su dirección de memoria distinta en el Heap), tendrán distinto hashCode y caerán en buckets diferentes. En consecuencia, el HashSet NO detectará que ya estaba y permitirá insertar Personas duplicadas con el mismo DNI (y contains() devolverá false)."
        }
      ]
    },
    {
      id: "uva4-ordenamiento",
      code: "4.3",
      title: "Ordenamiento en Java: Comparable (Orden Natural) vs. Comparator (Personalizado) + Ejercicio Auto",
      tags: ["Comparable", "compareTo", "Comparator", "compare", "Collections.sort", "LinkedList<Auto>"],
      highYield: true,
      story: {
        title: "El orden natural de estatura en el ADN vs. los jueces invitados con distintas planillas",
        content: `<p>Tenés una lista de alumnos y les decís: <em>"¡Ordénense!"</em>. Si cada alumno ya sabe de nacimiento cómo compararse con el de al lado por su número de legajo (porque lo lleva adentro de su propia clase), se acomodan solos sin pedir ayuda a nadie: ese orden por defecto grabado adentro de la clase es <strong><code>Comparable</code> (orden natural, método <code>compareTo(otro)</code>)</strong>.</p>
        <p>Pero diez minutos después llega el profesor de Educación Física y quiere ordenarlos por altura, y después llega Secretaría y quiere ordenarlos alfabéticamente por apellido, ¡y encima no podés editar el código de la clase <code>Alumno</code>! Entonces contratás a un <strong>árbitro externo</strong> con su propia tablita para comparar de a dos (<code>compare(a, b)</code>): ese juez externo intercambiable es <strong><code>Comparator</code> (orden personalizado)</strong>.</p>`
      },
      technical: {
        content: `<p>Java provee dos interfaces complementarias para ordenar colecciones (<code>Collections.sort</code>, <code>TreeSet</code>, <code>TreeMap</code>) y arreglos (<code>Arrays.sort</code>):</p>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Característica</th><th><code>Comparable&lt;T&gt;</code> (Orden Natural)</th><th><code>Comparator&lt;T&gt;</code> (Orden Personalizado)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Paquete</strong></td><td><code>java.lang.Comparable</code> (no requiere import).</td><td><code>java.util.Comparator</code> (requiere import).</td></tr>
              <tr><td><strong>Dónde se implementa</strong></td><td><strong>Adentro de la propia clase</strong> a ordenar (<code>class Person implements Comparable&lt;Person&gt;</code>).</td><td><strong>En una clase externa separada</strong> (o lambda) sin tocar la clase original (<code>class NameComparator implements Comparator&lt;Person&gt;</code>).</td></tr>
              <tr><td><strong>Firma del método</strong></td><td><strong><code>int compareTo(T other)</code></strong> (1 parámetro: compara <code>this</code> contra <code>other</code>).</td><td><strong><code>int compare(T obj1, T obj2)</code></strong> (2 parámetros: compara <code>obj1</code> contra <code>obj2</code>).</td></tr>
              <tr><td><strong>Cuántos criterios permite</strong></td><td><strong>1 solo</strong> (el orden natural único de esa clase).</td><td><strong>Múltiples / infinitos</strong> (un Comparator por nombre, otro por edad, otro descendente...).</td></tr>
              <tr><td><strong>Cómo se invoca</strong></td><td><code>Collections.sort(lista);</code></td><td><code>Collections.sort(lista, new NameComparator());</code></td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Convención universal del entero retornado (tanto en <code>compareTo</code> como en <code>compare</code>):</strong></p>
        <ul>
          <li><strong>Número negativo (<code>&lt; 0</code>):</strong> el primer objeto (<code>this</code> u <code>obj1</code>) es <strong>menor</strong> que el segundo (va antes en orden ascendente).</li>
          <li><strong>Cero (<code>0</code>):</strong> ambos objetos tienen el <strong>mismo peso de orden</strong>.</li>
          <li><strong>Número positivo (<code>&gt; 0</code>):</strong> el primer objeto es <strong>mayor</strong> que el segundo (va después en orden ascendente).</li>
        </ul>`
      },
      examTrap: `<p><strong>No confundas los nombres de los métodos en código escrito a mano:</strong><br>
      • <code>Compara<strong>ble</strong></code> → método <code>compare<strong>To</strong>(T otro)</code> (recibe <strong>1</strong> objeto porque el otro soy yo, <code>this</code>).<br>
      • <code>Compara<strong>tor</strong></code> → método <code><strong>compare</strong>(T a, T b)</code> (recibe <strong>2</strong> objetos porque el juez es un tercero externo).<br>
      Y buena práctica técnica: para comparar dos <code>int</code> usá <code>Integer.compare(this.anio, otro.anio)</code> (como enseña la cátedra) en lugar de restar <code>this.anio - otro.anio</code> para evitar overflow si hubiera negativos extremos.</p>`,
      example: {
        title: "Ejercicio Clave Oficial de UVA 4.3: Ordenar un LinkedList<Auto> con Comparable y Comparator",
        explanation: "Resolvemos completo el ejercicio de UADE Connect: clase <code>Auto</code> (<code>marca</code>, <code>anio</code>) en un <code>LinkedList&lt;Auto&gt;</code> ordenada naturalmente por año y externamente por marca:",
        blocks: [
          {
            lang: "Java",
            label: "Solución completa al Ejercicio Clave de UVA 4.3 (LinkedList<Auto>)",
            code: `import java.util.Collections;
import java.util.Comparator;
import java.util.LinkedList;
import java.util.List;

// 1. Orden natural interno implementando Comparable<Auto> (ej. por año ascendente)
public class Auto implements Comparable<Auto> {
    private String marca;
    private int anio;

    public Auto(String marca, int anio) {
        this.marca = marca;
        this.anio = anio;
    }

    public String getMarca() { return marca; }
    public int getAnio() { return anio; }

    @Override
    public int compareTo(Auto otro) {
        // Negativo si this.anio < otro.anio | 0 si iguales | Positivo si mayor
        return Integer.compare(this.anio, otro.anio);
    }
}

// 2. Orden personalizado externo implementando Comparator<Auto> (ej. alfabético por marca)
class ComparadorAutoPorMarca implements Comparator<Auto> {
    @Override
    public int compare(Auto a1, Auto a2) {
        return a1.getMarca().compareTo(a2.getMarca()); // String ya implementa Comparable!
    }
}

// 3. Uso sobre un LinkedList<Auto>:
class DemoOrdenamientoAutos {
    public static void main(String[] args) {
        List<Auto> flota = new LinkedList<>();
        flota.add(new Auto("Toyota", 2024));
        flota.add(new Auto("Ford", 2019));
        flota.add(new Auto("Audi", 2022));

        // A) Ordena usando el orden natural (Comparable -> por año: 2019, 2022, 2024)
        Collections.sort(flota);

        // B) Ordena usando criterio externo (Comparator -> por marca: Audi, Ford, Toyota)
        Collections.sort(flota, new ComparadorAutoPorMarca());
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "-ble = ADENTRO (compareTo 1) · -tor = ÁRBITRO AFUERA (compare 2) · (- , 0 , +)",
        title: "Sufijos en inglés que te soplan la respuesta",
        content: `<p>• <code>Compara<strong>ble</strong></code> (<em>"yo soy comparable"</em>) → va <strong>adentro</strong> de la entidad, recibe <strong>1</strong> rival: <code>compareTo(otro)</code>.<br>
        • <code>Compara<strong>tor</strong></code> (<em>"el comparador / árbitro"</em>) → clase <strong>afuera</strong>, recibe a los <strong>2</strong> competidores: <code>compare(a, b)</code>.<br>
        • Regla de signos: <strong>Primero &lt; Segundo → Negativo</strong> · <strong>Iguales → 0</strong> · <strong>Primero &gt; Segundo → Positivo</strong>.</p>`
      },
      relations: [
        {
          targetId: "uva3-solid",
          targetName: "Principio Abierto/Cerrado (OCP) y Sobrecarga de Collections.sort",
          targetUva: "UVA 3",
          type: "Diseño extensible",
          explanation: "Comparator aplica OCP (extendés formas de ordenar sin modificar la clase Auto) y Collections.sort aplica Sobrecarga al ofrecer sort(List) y sort(List, Comparator)."
        },
        {
          targetId: "uva4-colecciones",
          targetName: "TreeSet y TreeMap (Colecciones Auto-Ordenadas)",
          targetUva: "UVA 4",
          type: "Requisito obligatorio en ejecución",
          explanation: "Si metés objetos Auto adentro de un new TreeSet<>() y Auto NO implementa Comparable (ni le pasaste un Comparator al constructor del TreeSet), Java lanza ClassCastException al intentar ordenarlos!"
        },
        {
          targetId: "uva1-pilares-ocultamiento",
          targetName: "Ocultamiento y Getters en Comparadores Externos",
          targetUva: "UVA 1",
          type: "Acceso controlado desde afuera",
          explanation: "Mientras que compareTo() vive adentro de Auto y accede directo a this.anio (private), un Comparator externo vive en otra clase y accede respetando el ocultamiento mediante a1.getMarca()."
        }
      ],
      glossary: [
        { term: "Comparable<T>", definition: "Interfaz implementada por una clase para definir su único ordenamiento natural por defecto mediante el método compareTo(T o)." },
        { term: "Comparator<T>", definition: "Interfaz implementada en clases externas para definir criterios de ordenamiento alternativos y desacoplados mediante compare(T o1, T o2)." }
      ],
      quiz: [
        {
          q: "¿Cuándo elegirías usar Comparator en vez de Comparable? ¿Y qué pasa si querés invertir el orden de ascendente a descendente?",
          a: "Elegís Comparator cuando: 1) necesitás más de un criterio distinto de ordenamiento para la misma clase (por precio, por nombre, por fecha), o 2) no podés o no querés modificar el código fuente de la clase original (respetando Open/Closed). Para invertir de ascendente a descendente basta con invertir el orden de los operandos en la comparación —por ejemplo Integer.compare(otro.anio, this.anio) o a2.getMarca().compareTo(a1.getMarca())— (o usar .reversed())."
        }
      ]
    }
  ]
});
