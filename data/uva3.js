window.STUDY_DATA = window.STUDY_DATA || { uvas: [], roadmap: [] };

window.STUDY_DATA.uvas.push({
  id: "uva3",
  number: "UVA 3",
  title: "Técnicas Avanzadas de POO, Patrones GRASP y Principios SOLID",
  subtitle: "Polimorfismo estático (sobrecarga y reglas de promoción/casteo) y dinámico (sobrescritura @Override), traducción UML a Java, los 6 patrones GRASP y los 5 principios SOLID.",
  sourceFile: "2.md",
  bibliography: [
    "GUARDATI, Silvia (2015). Cap. 2 — Estructuras de datos básicas POO con JAVA (Alfaomega)",
    "CARMONA, Juan García (2012). SOLID Y GRASP. Buenas prácticas hacia el éxito en el desarrollo de software"
  ],
  cheatSheetSummary: "<strong>Mapa mental express de UVA 3:</strong> El polimorfismo opera en dos momentos: en <strong>compilación</strong> mediante <strong>Sobrecarga (Overloading)</strong> —mismo nombre y <em>distinta firma</em> en la misma clase, apoyada en la escalera de promoción automática <code>byte → short → int → long → float → double</code> (y <code>char → int</code>)—, y en <strong>ejecución</strong> mediante <strong>Sobrescritura (Overriding con <code>@Override</code>)</strong> —<em>misma firma</em> redefinida en una subclase—. Para diseñar sistemas limpios asignamos responsabilidades con <strong>GRASP</strong> (<em>Experto, Creador, Controlador, Alta Cohesión/Bajo Acoplamiento, Polimorfismo, Fabricación Pura</em>) y blindamos la arquitectura con <strong>SOLID</strong> (<em>SRP, OCP, LSP, ISP, DIP</em>).",
  topics: [
    {
      id: "uva3-sobrecarga-sobrescritura",
      code: "3.1",
      title: "Sobrecarga de Métodos (Overloading) y Reglas Exhaustivas de Promoción de Tipos (Casteo)",
      tags: ["Sobrecarga", "Overloading", "Firma", "Promoción de Tipos", "Casteo Automático", "Multiplicador"],
      highYield: true,
      story: {
        title: "La cafetera inteligente con tres ranuras distintas bajo el mismo botón 'Preparar'",
        content: `<p>Imaginá una cafetera profesional que tiene una sola acción llamada <strong><code>preparar(...)</code></strong>, pero reacciona según qué insumos le pases: si le pasás <code>(Capsula)</code> prepara un espresso rápido; si le pasás <code>(CafeMolido, int mililitrosAgua)</code> hace café filtrado; y si le pasás <code>(CafeMolido, int agua, double leche)</code> arma un capuchino.</p>
        <p>El nombre de la acción es siempre el mismo (<code>preparar</code>), todo vive adentro de la <strong>misma clase Cafetera</strong>, y el compilador ya sabe antes de encender la máquina cuál receta usar mirando la cantidad y tipos de ingredientes. Eso es <strong>Sobrecarga (Overloading)</strong>.</p>
        <p>¿Y qué pasa si la receta pide un vaso grande (<code>long</code> o <code>double</code>) y vos le traés un pocillo chico (<code>int</code>)? Como un pocillo entra sin derramarse adentro de un vaso grande, Java lo vuelca solo sin quejarse: esa es la <strong>Promoción Automática de Tipos</strong>.</p>`
      },
      technical: {
        content: `<p><strong>1. Sobrecarga de Métodos (Overloading — Polimorfismo en tiempo de compilación):</strong> Permite definir múltiples métodos (o constructores) con el <strong>mismo nombre dentro de una misma clase</strong>, siempre que se diferencien en su <strong>lista de parámetros (firma)</strong>.</p>
        <p>En Java existen <strong>dos maneras</strong> de sobrecargar (que además pueden combinarse en la misma clase):</p>
        <ul>
          <li><strong>A) Diferente número de argumentos:</strong> ej. <code>multiplicar(int a, int b)</code> y <code>multiplicar(int a, int b, int c)</code>.</li>
          <li><strong>B) Diferentes tipos de argumentos:</strong> ej. <code>multiplicar(int a, int b)</code> y <code>multiplicar(double a, double b)</code> (o distinto orden de tipos, como <code>(String, int)</code> vs. <code>(int, String)</code>).</li>
        </ul>
        <p><strong>2. Promoción automática de tipos (Casteo implícito en llamadas sobrecargadas):</strong> Cuando se invoca un método sobrecargado y no hay coincidencia exacta con los tipos pasados, Java promociona automáticamente el argumento desde un tipo de menor rango hacia uno superior.</p>
        <div class="diagram-flow">
          <div class="flow-step"><strong>byte</strong>8 bits</div>
          <span class="flow-arrow">→</span>
          <div class="flow-step"><strong>short</strong>16 bits (con signo)</div>
          <span class="flow-arrow">→</span>
          <div class="flow-step"><strong>int</strong> <em>(← también entra <strong>char</strong>)</em></div>
          <span class="flow-arrow">→</span>
          <div class="flow-step"><strong>long</strong>64 bits</div>
          <span class="flow-arrow">→</span>
          <div class="flow-step"><strong>float</strong>32 bits IEEE</div>
          <span class="flow-arrow">→</span>
          <div class="flow-step"><strong>double</strong>64 bits IEEE</div>
        </div>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Tipo Origen</th><th>Promociones Automáticas Permitidas en Java (Tabla exacta de cátedra)</th></tr>
            </thead>
            <tbody>
              <tr><td><code>byte</code></td><td><code>short</code>, <code>int</code>, <code>long</code>, <code>float</code> o <code>double</code></td></tr>
              <tr><td><code>short</code></td><td><code>int</code>, <code>long</code>, <code>float</code> o <code>double</code></td></tr>
              <tr><td><code>char</code></td><td><code>int</code>, <code>long</code>, <code>float</code> o <code>double</code> <em>(¡Ojo: NO pasa a <code>byte</code> ni a <code>short</code>!)</em></td></tr>
              <tr><td><code>int</code></td><td><code>long</code>, <code>float</code> o <code>double</code></td></tr>
              <tr><td><code>long</code></td><td><code>float</code> o <code>double</code></td></tr>
              <tr><td><code>float</code></td><td><code>double</code></td></tr>
            </tbody>
          </table>
        </div>`
      },
      examTrap: `<p><strong>¡Tres trampas clásicas de final con Sobrecarga!</strong><br>
      1. <strong>Cambiar SOLO el tipo de retorno NO sobrecarga:</strong> Si tenés <code>int calcular(int x)</code> y escribís <code>double calcular(int x)</code> en la misma clase, <strong>NO COMPILA</strong> (cuando alguien llama <code>calcular(5);</code> el compilador no sabría cuál elegir).<br>
      2. <strong>El caso especial de <code>char</code>:</strong> <code>char</code> salta directo a <code>int</code> (código Unicode numérico), nunca a <code>short</code> porque <code>char</code> no tiene signo (<code>0..65535</code>) y <code>short</code> sí (<code>-32768..32767</code>).<br>
      3. <strong>Ambigüedad:</strong> Si tenés <code>sumar(int, long)</code> y <code>sumar(long, int)</code> e invocás <code>sumar(5, 5)</code> con dos <code>int</code>, ¡da <strong>error de compilación por llamada ambigua</strong>!</p>`,
      example: {
        title: "Clase Multiplicador oficial de cátedra + Promoción Automática en Acción",
        explanation: "Combinamos cambio de cantidad de argumentos, cambio de tipos y promoción de char/int a long/double:",
        blocks: [
          {
            lang: "Java",
            label: "Sobrecarga combinada y resolución por promoción automática de tipos",
            code: `public class Multiplicador {
    // 1. Dos enteros
    public int multiplicar(int a, int b) {
        return a * b;
    }

    // 2. Sobrecarga por CANTIDAD de argumentos (tres enteros)
    public int multiplicar(int a, int b, int c) {
        return a * b * c;
    }

    // 3. Sobrecarga por TIPO de argumentos (dos doubles)
    public double multiplicar(double a, double b) {
        return a * b;
    }

    public static void main(String[] args) {
        Multiplicador m = new Multiplicador();

        byte b1 = 3, b2 = 4;
        // No existe multiplicar(byte, byte) -> promociona byte -> int y llama al (1)!
        int resEntero = m.multiplicar(b1, b2); // 12

        // Mezcla int y float -> no hay (int, float), promociona ambos a double y llama al (3)!
        double resDecimal = m.multiplicar(5, 2.5f); // 12.5
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "Mismo Nombre + Distinta Firma (Cantidad o Tipo) · Escalera B-S-I-L-F-D (+ C→I)",
        title: "Cómo recordar sobrecarga y toda la tabla de casteo sin fallar",
        content: `<p><strong>Escalera de promoción B-S-I-L-F-D:</strong> <em>"<strong>B</strong>uenos <strong>S</strong>oldados <strong>I</strong>ntentan <strong>L</strong>legar <strong>F</strong>irmes al <strong>D</strong>estino"</em> (<code>byte → short → int → long → float → double</code>), y el <strong><code>char</code></strong> se sube directo al vagón de <strong><code>int</code></strong>.<br>
        Regla de firma: <strong>"El retorno NO firma"</strong> (cambiar solo el tipo devuelto jamás sobrecarga).</p>`
      },
      relations: [
        {
          targetId: "uva1-clases-objetos",
          targetName: "Concepto de Firma (Signature) y Sobrecarga de Constructores",
          targetUva: "UVA 1",
          type: "Aplicación directa de Firma",
          explanation: "Usa la Firma definida en UVA 1.2 y habilita tener múltiples constructores en una clase (ej. constructor vacío y constructor completo en UVA 1.9)."
        },
        {
          targetId: "uva2-palabras-flujo",
          targetName: "Tipos Primitivos y Casteo Implícito vs. Explícito",
          targetUva: "UVA 2",
          type: "Regla del compilador javac",
          explanation: "La promoción automática de sobrecarga aplica únicamente casteo implícito (ensanchamiento). Nunca hace estrechamiento (double -> int) sin un casteo explícito (int)."
        },
        {
          targetId: "uva3-sobrescritura-uml",
          targetName: "Sobrescritura de Métodos (@Override)",
          targetUva: "UVA 3",
          type: "Contraparte dinámica",
          explanation: "Sobrecarga ocurre en la misma clase cambiando parámetros (resuelta en compilación por javac); Sobrescritura ocurre entre padre e hija manteniendo idéntica firma (resuelta en ejecución por la JVM)."
        },
        {
          targetId: "uva4-ordenamiento",
          targetName: "Collections.sort(lista) vs. Collections.sort(lista, comparator)",
          targetUva: "UVA 4",
          type: "Caso real en la biblioteca Java",
          explanation: "¡Mirá qué buen ejemplo para el oral! El método estático Collections.sort() de UVA 4 está SOBRECARGADO: una versión recibe 1 parámetro (usa Comparable) y la otra recibe 2 parámetros (lista + Comparator)."
        }
      ],
      glossary: [
        { term: "Sobrecarga (Overloading)", definition: "Definición de dos o más métodos o constructores con igual nombre pero diferente lista de parámetros dentro del mismo ámbito de clase." },
        { term: "Promoción de Tipos", definition: "Conversión implícita automática de un argumento primitivo hacia un tipo numérico de mayor capacidad cuando no existe coincidencia exacta de firma." }
      ],
      quiz: [
        {
          q: "Si una clase solo tiene el método 'void procesar(long x)' y lo invocás pasando un 'char' ('A') y luego pasando un 'double' (3.5), ¿qué ocurre en cada caso?",
          a: "Con 'char' ('A') COMPILA y funciona sin problemas porque según las reglas de promoción de Java, char puede promocionarse automáticamente a int, long, float o double. En cambio, con 'double' (3.5) DA ERROR DE COMPILACIÓN porque double es superior a long (ir hacia atrás requiere casteo explícito '(long) 3.5' con posible pérdida de decimales)."
        }
      ]
    },
    {
      id: "uva3-sobrescritura-uml",
      code: "3.2",
      title: "Sobrescritura (@Override), Sobrecarga vs. Sobrescritura y Traducción de UML a Java",
      tags: ["Sobrescritura", "Overriding", "@Override", "Vehiculo y Coche", "UML a Java", "Polimorfismo Dinámico"],
      highYield: true,
      story: {
        title: "La receta familiar heredada del abuelo que el nieto adapta sin cambiarle el nombre",
        content: `<p>El abuelo (<code>Vehiculo</code>) dejó escrito en el recetario familiar el procedimiento <code>acelerar(long velocidad)</code>. Su hijo deportivo (<code>Coche</code>) hereda todo el recetario: usa <code>detener()</code> tal cual lo escribió el abuelo, pero cuando le piden <strong>exactamente la misma orden <code>acelerar(long velocidad)</code></strong>, ejecuta su propia versión con inyección electrónica.</p>
        <p>Para que ningún error de ortografía arruine el reemplazo (por ejemplo, escribir sin querer <code>acelerar(int velocidad)</code>, lo cual sobrecargaría en vez de reemplazar), le pega arriba un sello fiscalizador: <strong><code>@Override</code></strong>. Si el nombre o los parámetros no coinciden milimétricamente con los del padre, el compilador frena todo y te avisa en el acto.</p>`
      },
      technical: {
        content: `<p><strong>1. Sobrescritura de Métodos (Overriding — Polimorfismo en tiempo de ejecución):</strong> Ocurre cuando una <strong>subclase redefine el comportamiento de un método heredado</strong> de su superclase (o implementa uno de una interfaz) <strong>manteniendo exactamente la misma firma</strong> (mismo nombre, mismos tipos y orden de parámetros, y retorno igual o subtipo covariante).</p>
        <ul>
          <li><strong>Rol de la anotación <code>@Override</code>:</strong> Instruye al compilador (<code>javac</code>) para verificar que el método realmente existe en la superclase o interfaz con esa firma exacta. Si escribiste mal el nombre o cambiaste un tipo por accidente, da error de compilación en vez de crear silenciosamente un método nuevo.</li>
          <li><strong>Restricciones de sobrescritura en Java:</strong> No se pueden sobrescribir métodos declarados <code>final</code>, <code>static</code> ni <code>private</code> (porque no son polimórficos), y la subclase <strong>no puede reducir la visibilidad</strong> del método heredado (ej. si en el padre es <code>public</code>, en la hija no puede pasar a <code>protected</code> ni <code>private</code>).</li>
        </ul>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Dimensión</th><th>Sobrecarga (Overloading)</th><th>Sobrescritura (Overriding)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Dónde ocurre</strong></td><td>Dentro de una <strong>misma clase</strong> (o entre heredados con distinta firma).</td><td>Obligatoriamente en jerarquía de <strong>Herencia / Interfaces</strong> (Padre → Hija).</td></tr>
              <tr><td><strong>Firma (Parámetros)</strong></td><td><strong>DEBE cambiar</strong> (distinta cantidad o tipos).</td><td><strong>DEBE ser idéntica</strong>.</td></tr>
              <tr><td><strong>Tipo de retorno</strong></td><td>Puede cambiar libremente (siempre que cambien los parámetros).</td><td>Debe ser idéntico (o subtipo covariante).</td></tr>
              <tr><td><strong>Cuándo se resuelve</strong></td><td>Tiempo de <strong>compilación</strong> (según el tipo declarado de la variable).</td><td>Tiempo de <strong>ejecución</strong> (según la instancia real en el Heap).</td></tr>
              <tr><td><strong>¿Aplica a constructores?</strong></td><td><strong>SÍ</strong> (múltiples constructores).</td><td><strong>NO</strong> (los constructores no se heredan).</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>2. Guía práctica UADE Connect (UVA 3.3) — Cómo pasar de un Diagrama UML a Java y cuándo usar Polimorfismo:</strong></p>
        <ul>
          <li><strong>De UML a Java en 5 pasos:</strong> 1) Nombre en cursiva o <code>&lt;&lt;abstract&gt;&gt;</code> → <code>public abstract class</code>; <code>&lt;&lt;interface&gt;&gt;</code> → <code>public interface</code>. 2) Flecha triangular continua <code>──▷</code> → <code>extends</code>; flecha triangular punteada <code>- - ▷</code> → <code>implements</code>. 3) Visibilidad <code>-</code>/<code>#</code>/<code>+</code> → <code>private</code>/<code>protected</code>/<code>public</code>. 4) Asociaciones <code>1</code> → atributo de referencia simple; <code>0..*</code> o <code>1..*</code> → arreglo o colección (<code>List&lt;T&gt;</code>). 5) Composición <code>◆</code> → instanciar/controlar ciclo de vida dentro del dueño; Agregación <code>◇</code> → recibir la referencia por constructor/setter.</li>
          <li><strong>Cuándo implementar Polimorfismo:</strong> Siempre que detectes código preguntando por el tipo de objeto (<code>if (tipo.equals("VIP")) ... else if ...</code> o <code>instanceof</code> repetidos) para variar un algoritmo. Creás el método en la superclase/interfaz y que cada subclase lo sobrescriba con <code>@Override</code>.</li>
        </ul>`
      },
      examTrap: `<p><strong>Trampa sutil de examen con <code>@Override</code> y tipos:</strong> Mirá el ejemplo oficial de cátedra: <code>Vehiculo</code> define <code>acelerar(long velocidad)</code>. Si en <code>Coche extends Vehiculo</code> escribís <code>public void acelerar(int velocidad)</code> <strong>SIN</strong> <code>@Override</code>, el código compila, ¡pero <strong>NO estás sobrescribiendo, estás sobrecargando</strong>! Si tenés <code>Vehiculo v = new Coche(); v.acelerar(100L);</code> se ejecutará el del padre y no el del coche. ¡Por eso <code>@Override</code> es buena práctica obligatoria!</p>`,
      example: {
        title: "Ejemplo oficial Vehiculo ← Coche con @Override",
        explanation: "Código exacto de la Exposición de Experto 1 de UVA 3 demostrado en despacho polimórfico:",
        blocks: [
          {
            lang: "Java",
            label: "Jerarquía Vehiculo -> Coche con sobrescritura validada por @Override",
            code: `public class Vehiculo {
    protected long velocidadActual = 0;

    public void acelerar(long velocidad) {
        this.velocidadActual += velocidad;
    }

    public void detener() {
        this.velocidadActual = 0;
    }

    public String obtenerEstado() {
        return "Vehículo genérico a " + velocidadActual + " km/h";
    }
}

public class Coche extends Vehiculo {
    @Override
    public void acelerar(long velocidad) {
        // Comportamiento específico redefinido en Coche (ej. modo turbo +10%)
        this.velocidadActual += Math.round(velocidad * 1.10);
    }

    @Override
    public String obtenerEstado() {
        return "Coche en ruta a " + velocidadActual + " km/h";
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "SobreCARGA = Cambia CARGA (parámetros) · SobreESCRITURA = RE-ESCRIBE igual firma (@Override)",
        title: "Distinción instantánea que nunca se confunde",
        content: `<p>Mirá la palabra misma:<br>
        • Sobre<strong>CARGA</strong> → le cambiás la <strong>carga</strong> de parámetros en la misma clase (compilación).<br>
        • Sobre<strong>ESCRITURA</strong> → <strong>reescribís</strong> el cuerpo respetando idéntica firma en la hija con <code>@Override</code> (ejecución).</p>`
      },
      relations: [
        {
          targetId: "uva1-herencia-polimorfismo",
          targetName: "Herencia y Polimorfismo (Animal.speak / Persona.saludar)",
          targetUva: "UVA 1",
          type: "Implementación técnica en Java",
          explanation: "La sobrescritura con @Override es el mecanismo concreto del lenguaje Java que hace funcionar el Polimorfismo de herencia presentado en UVA 1."
        },
        {
          targetId: "uva3-solid",
          targetName: "Principio de Sustitución de Liskov (LSP) y Abierto/Cerrado (OCP)",
          targetUva: "UVA 3",
          type: "Regla de seguridad al sobrescribir",
          explanation: "Sobrescribir mal (por ejemplo, lanzar UnsupportedOperationException o contradecir lo que prometía el método del padre) viola directamente el Principio de Sustitución de Liskov (LSP)."
        },
        {
          targetId: "uva4-equals-hashcode",
          targetName: "Sobrescritura de equals(), hashCode() y compareTo()",
          targetUva: "UVA 4",
          type: "Uso intensivo en Colecciones",
          explanation: "En UVA 4 aplicamos @Override sobre equals(Object obj) y hashCode() heredados de Object. Si por error escribís equals(Persona p) en vez de equals(Object obj), sobrecargás en vez de sobrescribir y HashSet falla por completo!"
        }
      ],
      glossary: [
        { term: "Sobrescritura (Overriding)", definition: "Redefinición en una subclase del cuerpo de un método heredado conservando exactamente su misma firma y contrato." },
        { term: "@Override", definition: "Anotación estándar de Java que obliga al compilador a verificar que el método está sobrescribiendo válidamente uno de una superclase o interfaz." }
      ],
      quiz: [
        {
          q: "Compará Sobrecarga y Sobrescritura en 4 ejes: dónde se definen, cómo es la firma, en qué momento se resuelven y si aplican a métodos static o constructores.",
          a: "1) Dónde: Sobrecarga en la misma clase (o subclase con otra firma); Sobrescritura entre superclase/interfaz y subclase. 2) Firma: Sobrecarga exige distinta lista de parámetros; Sobrescritura exige idéntica firma. 3) Momento: Sobrecarga se resuelve en tiempo de compilación; Sobrescritura en tiempo de ejecución (despacho dinámico). 4) Constructores y static: pueden sobrecargarse, pero NO pueden sobrescribirse."
        }
      ]
    },
    {
      id: "uva3-grasp",
      code: "3.3",
      title: "Patrones GRASP: Los 6 Patrones de Asignación de Responsabilidades + Refactorización",
      tags: ["GRASP", "Experto en Información", "Creador", "Controlador", "Polimorfismo", "Fabricación Pura"],
      highYield: true,
      story: {
        title: "Cómo organizar una pizzería sin que el cajero amase, hornee y guarde las facturas en la AFIP",
        content: `<p>Estás diseñando un sistema y tenés 15 tareas sueltas: calcular el total de una venta, crear los renglones del ticket, atender el clic de la pantalla, guardar en un archivo <code>.txt</code>... <strong>¿A qué clase le das cada responsabilidad?</strong> Para responder esa pregunta exacta existen los patrones <strong>GRASP</strong>:</p>
        <p>• ¿Quién calcula el total de la venta? Quien ya tiene la lista de renglones y precios: la clase <code>Venta</code> (<strong>Experto en Información</strong>).<br>
        • ¿Quién hace el <code>new RenglonVenta()</code>? Como <code>Venta</code> contiene estrechamente a sus renglones, los crea ella misma (<strong>Creador</strong>).<br>
        • ¿Quién recibe el clic del botón de la ventana y coordina sin mezclarse con botones gráficos? Un coordinador intermediario (<strong>Controlador</strong>).<br>
        • ¿Quién calcula el recargo distinto si pagan con Efectivo, Tarjeta o QR? En vez de un <code>switch</code> gigante, cada medio de pago calcula el suyo (<strong>Polimorfismo</strong>).<br>
        • ¿Y quién escribe en el archivo <code>ventas.txt</code>? Si hacés que <code>Venta</code> escriba archivos, arruinás su <strong>Alta Cohesión</strong> y aumentás su <strong>Acoplamiento</strong>; entonces inventás una clase artificial que no existe en la pizzería física —<code>RepositorioVentasArchivo</code>— solo para mantener limpio el diseño (<strong>Fabricación Pura</strong>).</p>`
      },
      technical: {
        content: `<p><strong>¿Qué es GRASP?</strong> Acrónimo de <em>General Responsibility Assignment Software Patterns</em> (Patrones generales de software para asignación de responsabilidades en diseño OO). Más que plantillas rígidas de código, son <strong>principios/buenas prácticas fundamentales para decidir qué clase debe asumir cada responsabilidad</strong>.</p>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Patrón GRASP</th><th>Regla de Asignación (¿A quién le doy la responsabilidad?)</th><th>Problema que evita</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Experto en información</strong></td>
                <td>Asignar la responsabilidad a la clase que <strong>posee la información (atributos) necesaria</strong> para cumplirla.</td>
                <td>Evita clases anémicas donde otra clase saca todos los datos con getters para calcular afuera (fomenta cohesión y ocultamiento).</td>
              </tr>
              <tr>
                <td><strong>2. Creador (Creator)</strong></td>
                <td>La clase <code>B</code> debe ser responsable de instanciar (<code>new</code>) a <code>A</code> si <code>B</code> <strong>contiene, compone, agrega, registra o usa estrechamente</strong> a <code>A</code> (o posee sus datos iniciales).</td>
                <td>Evita que cualquier clase externa acople su código haciendo <code>new</code> de partes internas de otra entidad.</td>
              </tr>
              <tr>
                <td><strong>3. Controlador (Controller)</strong></td>
                <td>Asignar el manejo de eventos del sistema/UI a una clase <strong>intermediaria entre la vista y el dominio</strong> que recibe la petición y delega el trabajo al modelo.</td>
                <td>Evita meter lógica de negocio adentro de ventanas gráficas (<code>JFrame</code> / botones) acoplando UI con negocio.</td>
              </tr>
              <tr>
                <td><strong>4. Alta cohesión – Bajo acoplamiento</strong></td>
                <td>Patrones evaluativos permanentes: mantener responsabilidades de cada clase <strong>estrechamente enfocadas</strong> y minimizar dependencias entre clases.</td>
                <td>Evita "Clases Dios" inmanejables y el efecto cascada donde un cambio rompe medio sistema.</td>
              </tr>
              <tr>
                <td><strong>5. Polimorfismo</strong></td>
                <td>Cuando un comportamiento varía según el tipo, asignar la responsabilidad mediante <strong>operaciones polimórficas</strong> en las subclases/implementaciones.</td>
                <td>Elimina largas cadenas rígidas de <code>if/else</code> o <code>switch/case</code> preguntando por tipos.</td>
              </tr>
              <tr>
                <td><strong>6. Fabricación pura (Pure Fabrication)</strong></td>
                <td>Crear una <strong>clase artificial que NO representa un concepto del dominio real</strong> (ej. persistencia, logs, envío de mails) cuando dárselo al Experto rompería la Alta Cohesión.</td>
                <td>Preserva Alta Cohesión, Bajo Acoplamiento y reutilización de servicios técnicos.</td>
              </tr>
            </tbody>
          </table>
        </div>`
      },
      examTrap: `<p><strong>Pregunta muy fina de oral:</strong> <em>"¿Cuándo NO le doy una responsabilidad al Experto en Información?"</em><br>
      ¡Respuesta brillante! <strong>Cuando hacerlo violaría la Alta Cohesión y el Bajo Acoplamiento.</strong> Ejemplo clásico: <code>Factura</code> tiene todos sus datos (es la Experta en sus datos), pero si le ponés el método <code>guardarEnArchivoTxt()</code> a <code>Factura</code>, la acoplás al sistema de archivos y bajás su cohesión. Ahí interviene <strong>Fabricación Pura</strong> creando <code>RepositorioFacturaArchivo</code>.</p>`,
      example: {
        title: "Ejercicio Clave Oficial de UVA 3.3: Clase que viola GRASP vs. Solución refactorizada en Java",
        explanation: "Cumplimos exactamente los 3 puntos de la consigna de UADE Connect (1. clase que viola GRASP, 2. solución aplicando los patrones, 3. codificación en Java):",
        blocks: [
          {
            lang: "Java",
            label: "1) Violación de GRASP vs. 2 y 3) Refactorización con Experto, Creador, Polimorfismo y Fabricación Pura",
            code: `import java.util.ArrayList;
import java.util.List;

// ❌ ANTES (Viola GRASP): el main/UI calcula subtotales sacando getters (viola Experto),
// usa if/else por tipo de descuento (viola Polimorfismo) y guarda archivo en la entidad (viola Cohesión).

// ✅ DESPUÉS (Aplica los 6 patrones GRASP):

// GRASP Polimorfismo: estrategia de descuento sin if/switch por tipo
interface PoliticaDescuento {
    double aplicar(double montoBruto);
}

class DescuentoEstudiante implements PoliticaDescuento {
    @Override
    public double aplicar(double montoBruto) { return montoBruto * 0.85; }
}

class ItemVenta {
    private String descripcion;
    private int cantidad;
    private double precioUnitario;

    public ItemVenta(String descripcion, int cantidad, double precioUnitario) {
        this.descripcion = descripcion;
        this.cantidad = cantidad;
        this.precioUnitario = precioUnitario;
    }

    // GRASP Experto en Información: ItemVenta tiene cantidad y precio -> calcula su subtotal!
    public double calcularSubtotal() {
        return cantidad * precioUnitario;
    }
}

class Venta {
    private List<ItemVenta> items = new ArrayList<>();
    private PoliticaDescuento descuento;

    public Venta(PoliticaDescuento descuento) {
        this.descuento = descuento;
    }

    // GRASP Creador: Venta compone a ItemVenta -> Venta es responsable de hacer 'new ItemVenta'
    public void agregarItem(String descripcion, int cantidad, double precioUnitario) {
        items.add(new ItemVenta(descripcion, cantidad, precioUnitario));
    }

    // GRASP Experto + Polimorfismo: Venta suma sus ítems y delega el descuento polimórfico
    public double calcularTotalFinal() {
        double suma = 0;
        for (ItemVenta item : items) {
            suma += item.calcularSubtotal();
        }
        return descuento.aplicar(suma);
    }
}

// GRASP Fabricación Pura: clase artificial fuera del dominio comercial para persistir con Alta Cohesión
class RepositorioVentaArchivo {
    public void guardarResumen(Venta venta) {
        double total = venta.calcularTotalFinal();
        // Lógica de escritura en archivo desacoplada de Venta
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "E.C.C. · A.P.F. ('El Chef Crea y Controla con Alta Pureza y Forma')",
        title: "Recordá los 6 patrones GRASP de la cátedra sin olvidarte ninguno",
        content: `<p><strong>E</strong>xperto en información · <strong>C</strong>reador · <strong>C</strong>ontrolador · <strong>A</strong>lta cohesión / Bajo acoplamiento · <strong>P</strong>olimorfismo · <strong>F</strong>abricación pura.<br>
        Frase ancla: <em>"<strong>E</strong>l <strong>C</strong>hef <strong>C</strong>ontrola con <strong>A</strong>lta <strong>P</strong>ureza y <strong>F</strong>orma"</em>.</p>`
      },
      relations: [
        {
          targetId: "uva1-cohesion-acoplamiento",
          targetName: "Métricas de Calidad: Cohesión y Acoplamiento",
          targetUva: "UVA 1",
          type: "Brújula de todos los GRASP",
          explanation: "El cuadrante Bueno™ (Alta Cohesión + Bajo Acoplamiento) visto en UVA 1 es el criterio rector con el que GRASP evalúa todas las demás decisiones (como cuándo preferir Fabricación Pura sobre Experto)."
        },
        {
          targetId: "uva1-relaciones-objetos",
          targetName: "Composición y Agregación",
          targetUva: "UVA 1",
          type: "Condición del patrón Creador",
          explanation: "Si en tu Diagrama de Clases UML de UVA 1 dibujaste una Composición (B ◆── A), automáticamente sabés que B cumple la regla de GRASP Creador para instanciar a A."
        },
        {
          targetId: "uva6-swing-mvc",
          targetName: "Arquitectura MVC en Java Swing",
          targetUva: "UVA 6",
          type: "Aplicación directa de GRASP Controlador",
          explanation: "La 'C' de Model-View-Controller en Swing (UVA 6) es literalmente la implementación arquitectónica del patrón GRASP Controlador intermediando entre JFrame/JPanel y el Modelo."
        },
        {
          targetId: "tpo-alojamiento",
          targetName: "TPO Integrador: GestorAlojamiento y RepositorioArchivo",
          targetUva: "TPO",
          type: "Defensa oral obligatoria",
          explanation: "En el TPO del Grupo 5: GestorAlojamiento es el Controlador GRASP, Pedido es Creador y Experto sobre DetallePedido, y RepositorioArchivo es Fabricación Pura."
        }
      ],
      glossary: [
        { term: "GRASP", definition: "Conjunto de patrones generales de asignación de responsabilidades en diseño orientado a objetos que guían qué clase debe hacer cada tarea." },
        { term: "Experto en Información", definition: "Principio GRASP que asigna una operación a la clase que cuenta con los atributos/datos necesarios para resolverla." },
        { term: "Fabricación Pura", definition: "Clase inventada por razones de diseño técnico (no existente en el dominio real) para sostener alta cohesión y bajo acoplamiento." }
      ],
      quiz: [
        {
          q: "Explicá qué rol cumplen Experto en Información, Creador, Controlador y Fabricación Pura en un sistema de pedidos con interfaz gráfica y guardado en archivo de texto.",
          a: "1) Controlador (ej. GestorPedidos): recibe el evento desde la ventana gráfica sin mezclar UI con negocio. 2) Creador: Pedido instancia internamente sus DetallePedido porque los compone estrechamente. 3) Experto en Información: DetallePedido calcula su subtotal (cantidad * precio) y Pedido suma sus detalles porque poseen esos datos. 4) Fabricación Pura (ej. RepositorioArchivos): clase artificial fuera del dominio comercial encargada de escribir el archivo .txt para no contaminar la cohesión de Pedido."
        }
      ]
    },
    {
      id: "uva3-solid",
      code: "3.4",
      title: "Los 5 Principios SOLID: Diseño Escalable, Mantenible y Desacoplado",
      tags: ["SOLID", "SRP", "OCP", "LSP", "ISP", "DIP", "Interfaces"],
      highYield: true,
      story: {
        title: "Las 5 leyes de oro del taller mecánico modular",
        content: `<p>Para que un sistema crezca sin derrumbarse, Robert C. Martin agrupó cinco principios cuyo acrónimo es <strong>S.O.L.I.D.</strong> Pensalos como un taller modular:</p>
        <p>• <strong>S (Responsabilidad Única):</strong> Un destornillador solo atornilla; no le sueldes una cafetera ni una linterna encima (<em>una sola razón para cambiar</em>).<br>
        • <strong>O (Abierto/Cerrado):</strong> Si comprás una consola de videojuegos, podés enchufarle juegos nuevos (<em>abierta a extensión</em>) sin tener que desarmar la placa madre con un soldador cada vez (<em>cerrada a modificación</em>).<br>
        • <strong>L (Sustitución de Liskov):</strong> Si una receta pide un <code>Pato</code> que nada y vos le mandás un <code>PatoDeJugueteSinPilas</code> que explota al tocar el agua, rompiste la promesa del padre: todo hijo debe poder reemplazar a su padre sin romper el programa.<br>
        • <strong>I (Segregación de Interfaces):</strong> No obligues a una impresora básica blanco y negro a firmar un contrato gigante con botones <code>enviarFax()</code> y <code>abrocharFolletos()</code> que no tiene; partí el contrato en interfaces chiquitas.<br>
        • <strong>D (Inversión de Dependencias):</strong> Tu lámpara de escritorio no viene soldada directo al cable de la pared de la fábrica: ambos respetan el enchufe estándar (<em>una interfaz abstracta</em>).</p>`
      },
      technical: {
        content: `<p><strong>¿Qué es SOLID?</strong> Cinco principios fundamentales de diseño orientados a simplificar el desarrollo, optimizar la escalabilidad, bajar costos de mantenimiento, promover <strong>cohesión fuerte</strong> y minimizar el <strong>acoplamiento</strong>:</p>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Letra</th><th>Principio</th><th>Definición Exacta de Cátedra</th><th>Cómo se logra en Java</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>S</strong></td>
                <td><strong>Single Responsibility</strong><br><em>(Responsabilidad Única)</em></td>
                <td>Una clase debe tener <strong>solo una razón para cambiar</strong>, es decir, una única tarea o responsabilidad específica.</td>
                <td>Separar lógica de negocio, presentación (UI) y persistencia en clases distintas.</td>
              </tr>
              <tr>
                <td><strong>O</strong></td>
                <td><strong>Open / Closed</strong><br><em>(Abierto / Cerrado)</em></td>
                <td>Las entidades de software deben estar <strong>abiertas para la extensión, pero cerradas para la modificación</strong>.</td>
                <td>Programar contra una clase abstracta o <code>interface</code>; agregar nuevos casos creando nuevas subclases en vez de editar un <code>switch</code>.</td>
              </tr>
              <tr>
                <td><strong>L</strong></td>
                <td><strong>Liskov Substitution</strong><br><em>(Sustitución de Liskov)</em></td>
                <td>Los objetos de una clase derivada deben poder <strong>sustituir a los de la clase base sin alterar la correcta ejecución</strong> del programa.</td>
                <td>Respetar el contrato del padre al hacer <code>@Override</code> (no lanzar sorpresas ni invalidar invariantes; ej. un Pingüino no debe heredar <code>volar()</code> si no vuela).</td>
              </tr>
              <tr>
                <td><strong>I</strong></td>
                <td><strong>Interface Segregation</strong><br><em>(Segregación de Interfaces)</em></td>
                <td><strong>No se debe forzar a las clases a implementar interfaces que no utilizan</strong>; diseñar múltiples interfaces específicas y compactas.</td>
                <td>Dividir una "interfaz gorda" en interfaces cohesivas por rol (ej. <code>Imprimible</code>, <code>Escaneable</code>).</td>
              </tr>
              <tr>
                <td><strong>D</strong></td>
                <td><strong>Dependency Inversion</strong><br><em>(Inversión de Dependencias)</em></td>
                <td>Los módulos de alto nivel no deben depender de los de bajo nivel; <strong>ambos deben depender de abstracciones (interfaces)</strong>, y los detalles deben depender de las abstracciones.</td>
                <td>El controlador recibe un <code>IRepositorio</code> por constructor en vez de hacer <code>new RepositorioTxt()</code> acoplado adentro.</td>
              </tr>
            </tbody>
          </table>
        </div>`
      },
      examTrap: `<p><strong>Cómo distinguir rápido ISP vs. SRP y OCP vs. DIP en el examen:</strong><br>
      • <strong>SRP</strong> habla de una <strong>CLASE</strong> con demasiadas responsabilidades internas; <strong>ISP</strong> habla de una <strong>INTERFAZ</strong> demasiado gorda que obliga a sus implementadores a dejar métodos vacíos o con error.<br>
      • <strong>OCP</strong> es el <em>objetivo</em> frente al cambio (agregar funcionalidad nueva sin tocar código probado); <strong>DIP</strong> es la <em>estructura de dependencias</em> (que alto nivel y bajo nivel apunten ambos hacia una interfaz abstracta).</p>`,
      example: {
        title: "Los 5 principios SOLID trabajando juntos en un módulo limpio de Java",
        explanation: "Mirá cómo interfaces pequeñas (ISP), inversión de dependencias (DIP), extensión sin modificación (OCP), sustitución limpia (LSP) y responsabilidad única (SRP) encajan en pocas líneas:",
        blocks: [
          {
            lang: "Java",
            label: "Aplicación integral de S-O-L-I-D en notificaciones y persistencia",
            code: `// [I - ISP]: Interfaces específicas y compactas en lugar de una interfaz gigante
public interface Notificador {
    void enviar(String destinatario, String mensaje);
}

public interface RepositorioAuditoria {
    void registrarEvento(String detalle);
}

// [O - OCP] y [L - LSP]: Podemos agregar NotificadorWhatsApp mañana sin tocar ServicioRegistro,
// y cualquier implementación sustituye limpiamente a Notificador sin romper el flujo.
public class NotificadorEmail implements Notificador {
    @Override
    public void enviar(String destinatario, String mensaje) { /* envía correo */ }
}

public class NotificadorSMS implements Notificador {
    @Override
    public void enviar(String destinatario, String mensaje) { /* envía SMS */ }
}

// [S - SRP]: ServicioAlerta tiene una sola responsabilidad (coordinar la alerta)
// [D - DIP]: Alto nivel depende de ABSTRACCIONES (Notificador, RepositorioAuditoria), no de clases concretas!
public class ServicioAlerta {
    private final Notificador notificador;
    private final RepositorioAuditoria auditoria;

    public ServicioAlerta(Notificador notificador, RepositorioAuditoria auditoria) {
        this.notificador = notificador;
        this.auditoria = auditoria;
    }

    public void alertarUsuario(String destino, String texto) {
        notificador.enviar(destino, texto);
        auditoria.registrarEvento("Alerta enviada a " + destino);
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "S.O.L.I.D. = 1 Razón · Sin Cirugía · Hijo Fiel · Contratos Chicos · Enchufe Abstracto",
        title: "Las 5 frases gatillo para clavar la definición en el oral",
        content: `<p><strong>S</strong>RP = <em>1 sola razón para cambiar</em>.<br>
        <strong>O</strong>CP = <em>Extender sin hacer cirugía al código existente</em>.<br>
        <strong>L</strong>SP = <em>Hijo fiel: sustituye al padre sin sorpresas</em>.<br>
        <strong>I</strong>SP = <em>Contratos chicos a medida (nadie firma métodos que no usa)</em>.<br>
        <strong>D</strong>IP = <em>Enchufe abstracto: alto y bajo nivel dependen de interfaces</em>.</p>`
      },
      relations: [
        {
          targetId: "uva1-herencia-polimorfismo",
          targetName: "Herencia Compuesta Simulada con Múltiples Interfaces",
          targetUva: "UVA 1",
          type: "Base sintáctica de ISP",
          explanation: "¿Por qué podemos aplicar Segregación de Interfaces (ISP) dividiendo una interfaz grande en 3 chiquitas sin problema? ¡Porque en UVA 1 vimos que una clase Java puede hacer 'implements InterfazA, InterfazB, InterfazC'!"
        },
        {
          targetId: "uva3-grasp",
          targetName: "Sinergia GRASP ↔ SOLID",
          targetUva: "UVA 3",
          type: "Dos caras del buen diseño",
          explanation: "SRP refuerza Alta Cohesión y Fabricación Pura; OCP se apoya en GRASP Polimorfismo; y DIP materializa el Bajo Acoplamiento."
        },
        {
          targetId: "uva4-ordenamiento",
          targetName: "Interfaz Comparator<T> como ejemplo vivo de OCP y SRP",
          targetUva: "UVA 4",
          type: "Aplicación en el JDK",
          explanation: "Comparator<T> en UVA 4 cumple OCP y SRP a la perfección: podés agregar infinitos criterios nuevos de ordenamiento (PorNombre, PorPrecio) en clases nuevas SIN modificar jamás la clase Producto original."
        },
        {
          targetId: "tpo-alojamiento",
          targetName: "Arquitectura del TPO (Huesped, IGestionEstadia, IRepositorio)",
          targetUva: "TPO",
          type: "Justificación completa del TPO",
          explanation: "El TPO aplica SRP por entidad, OCP/LSP en la jerarquía abstracta Huesped -> Periodista/Seguridad/Eclesiastico, ISP en IGestionEstadia vs IGestionMantenimiento, y DIP entre GestorAlojamiento e IRepositorio."
        }
      ],
      glossary: [
        { term: "SRP (Responsabilidad Única)", definition: "Principio SOLID que dicta que cada clase debe encapsular una única responsabilidad y tener solo un motivo para modificarse." },
        { term: "OCP (Abierto/Cerrado)", definition: "Principio SOLID según el cual el comportamiento de un módulo debe poder extenderse agregando código nuevo sin alterar el código fuente ya probado." },
        { term: "LSP (Sustitución de Liskov)", definition: "Principio SOLID que exige que toda instancia de una subclase sea intercambiable donde se espera su superclase preservando la corrección del sistema." },
        { term: "ISP (Segregación de Interfaces)", definition: "Principio SOLID que promueve varias interfaces pequeñas y específicas antes que una interfaz monolítica con métodos innecesarios para algunos clientes." },
        { term: "DIP (Inversión de Dependencias)", definition: "Principio SOLID donde tanto las políticas de alto nivel como los detalles de bajo nivel dependen de abstracciones (interfaces)." }
      ],
      quiz: [
        {
          q: "Si una clase 'GestorAlojamiento' tiene adentro el atributo 'private RepositorioArchivoTxt repo = new RepositorioArchivoTxt();', ¿qué principio SOLID está violando y cómo lo corregís?",
          a: "Está violando el Principio de Inversión de Dependencias (DIP) —y también el Abierto/Cerrado (OCP)— porque un módulo de alto nivel (GestorAlojamiento) depende directamente de un módulo concreto de bajo nivel (RepositorioArchivoTxt). Se corrige creando la interfaz 'IRepositorio', haciendo que RepositorioArchivoTxt la implemente, y haciendo que GestorAlojamiento declare 'private final IRepositorio repo;' recibiendo la abstracción por constructor."
        }
      ]
    }
  ]
});
