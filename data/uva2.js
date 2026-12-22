window.STUDY_DATA = window.STUDY_DATA || { uvas: [], roadmap: [] };

window.STUDY_DATA.uvas.push({
  id: "uva2",
  number: "UVA 2",
  title: "Funcionamiento de los Lenguajes POO (Arquitectura Java, Sintaxis y Arreglos)",
  subtitle: "Lenguajes post-procesados, engranajes JDK/JRE/JVM y CLASSPATH, memoria Stack/Heap/Class, tipos de referencia, nomenclatura, las 50 palabras reservadas, static vs. instancia, control de flujo, casteo y arreglos.",
  sourceFile: "1.md",
  bibliography: [
    "GUARDATI, Silvia (2015). Cap. 2 y 3 — Estructuras de datos básicas POO con JAVA (Alfaomega)"
  ],
  cheatSheetSummary: "<strong>Mapa mental express de UVA 2:</strong> Java es un lenguaje <strong>post-procesado</strong>: <code>javac</code> (del <strong>JDK</strong>) traduce <code>.java</code> a <strong>Bytecode (<code>.class</code>)</strong> neutral; dentro del <strong>JRE</strong> (guiado por la variable del SO <strong><code>CLASSPATH</code></strong>), el <strong>ClassLoader</strong> lo sube a memoria y la <strong>JVM</strong> (junto con <strong>JIT, Garbage Collector, Exception Handler y Memory Manager</strong>) lo ejecuta sobre las áreas de RAM <strong>Class, Stack y Heap</strong>. Todo código sigue convenciones autoexplicativas (<strong>PascalCase</strong> clases, <strong>camelCase</strong> métodos/variables, <strong>UPPER_SNAKE</strong> constantes), respeta las <strong>50 palabras reservadas</strong> y distingue primitivos (valor directo) de referencias (apuntadores al Heap, incluidos los <strong>Arreglos</strong> de tamaño fijo indexados de <code>0</code> a <code>length - 1</code>).",
  topics: [
    {
      id: "uva2-jvm-arquitectura",
      code: "2.1",
      title: "Arquitectura Java: JDK, JRE, JVM, Flujo de Compilación/Ejecución y CLASSPATH",
      tags: ["JDK", "JRE", "JVM", "Bytecode", "JIT", "ClassLoader", "CLASSPATH", "Post-procesado"],
      highYield: true,
      story: {
        title: "La receta universal, las cocinas de cada país y el mapa de las alacenas",
        content: `<p>Si escribís un programa en C tradicional para Windows, es como traducir un libro directamente al alemán: en Alemania lo leen rapidísimo, pero en Japón (Linux) o Francia (Mac) no entienden ni una palabra. Tenés que recompilar para cada máquina.</p>
        <p>Java inventó una jugada brillante (por eso la guía lo llama <strong>lenguaje post-procesado</strong>): vos escribís tu código humano (<code>.java</code>) en tu taller completo de carpintería (el <strong>JDK</strong>), y el compilador <code>javac</code> NO lo traduce a Windows ni a Mac, sino a un esperanto intermedio universal llamado <strong>Bytecode (<code>.class</code>)</strong>.</p>
        <p>Ese archivo <code>.class</code> viaja a cualquier computadora del planeta que tenga instalada la consola reproductora (el <strong>JRE</strong>). Al llegar, el recepcionista (<strong>ClassLoader</strong>) busca las librerías mirando el GPS del sistema operativo (el <strong><code>CLASSPATH</code></strong>) y le entrega el bytecode al motor traductor local (la <strong>JVM</strong>), que incluso tiene un turbo (el compilador <strong>JIT</strong>) para traducir al vuelo las partes más usadas al idioma exacto del procesador físico.</p>`
      },
      technical: {
        content: `<p><strong>1. Los tres engranajes de la plataforma Java (relación de inclusión: <code>JDK ⊃ JRE ⊃ JVM</code>):</strong></p>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Componente</th><th>Nombre Completo</th><th>Rol Principal y Qué Contiene</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>JDK</strong></td>
                <td><em>Java Development Kit</em></td>
                <td><strong>Paquete completo de desarrollo</strong> para crear, compilar y depurar programas Java. <strong>Contiene al JRE completo</strong> + herramientas de desarrollo como el compilador <code>javac</code>.</td>
              </tr>
              <tr>
                <td><strong>JRE</strong></td>
                <td><em>Java Runtime Environment</em></td>
                <td><strong>Entorno de ejecución</strong> necesario para hacer funcionar programas ya compilados (<code>.class</code> / <code>.jar</code>). <strong>Contiene a la JVM</strong>, las bibliotecas estándar de Java y el acceso al <code>CLASSPATH</code>.</td>
              </tr>
              <tr>
                <td><strong>JVM</strong></td>
                <td><em>Java Virtual Machine</em></td>
                <td><strong>Motor virtual interno</strong> encargado de leer, verificar, interpretar o compilar <strong>Just-In-Time (JIT)</strong> el bytecode y ejecutarlo sobre la plataforma específica (SO + Hardware).</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>2. Flujo completo de Compilación y Ejecución (las 4 etapas exactas del diagrama de cátedra):</strong></p>
        <div class="diagram-flow">
          <div class="flow-step"><strong>1. Compilación</strong>Archivo fuente (<code>.java</code>) → Compilador (<code>javac</code>) → Bytecode (<code>.class</code>)</div>
          <span class="flow-arrow">→</span>
          <div class="flow-step"><strong>2. Carga en JRE</strong><code>.class</code> ingresa al JRE → <strong>ClassLoader</strong> lo carga en memoria</div>
          <span class="flow-arrow">→</span>
          <div class="flow-step"><strong>3. Subsistemas JVM/JRE</strong>Operan <strong>JIT</strong>, <strong>Garbage Collector</strong>, <strong>Exception Handler</strong> y <strong>Memory Manager</strong></div>
          <span class="flow-arrow">→</span>
          <div class="flow-step"><strong>4. RAM y Plataforma</strong>Áreas <strong>Stack, Class y Heap</strong> → SO y Hardware físico</div>
        </div>
        <p><strong>3. Variable CLASSPATH:</strong> Es una <strong>variable de entorno del Sistema Operativo</strong> (o parámetro de ejecución) a la que accede el <strong>JRE</strong> para ubicar el directorio o área donde residen nuestras clases compiladas y todas las bibliotecas/librerías del lenguaje necesarias para que la JVM opere y ejecute los programas.</p>`
      },
      examTrap: `<p><strong>Tres preguntas trampa frecuentes en el final:</strong><br>
      1. <em>"¿Qué es portable (independiente de la plataforma): el Bytecode (.class) o la JVM?"</em> → <strong>¡El Bytecode (<code>.class</code>) es neutral/portable!</strong> La <strong>JVM NO es portable</strong>: existe una implementación específica de JVM para Windows, otra para Linux y otra para macOS; justamente gracias a que cada SO tiene su propia JVM, tu mismo <code>.class</code> corre en todos lados.<br>
      2. <em>"¿Puedo compilar código con solo tener instalado el JRE?"</em> → <strong>NO</strong>, porque <code>javac</code> viene en el <strong>JDK</strong>, no en el JRE.<br>
      3. <em>"¿Quién usa el CLASSPATH?"</em> → Según la definición exacta de cátedra, es el espacio definido en el <strong>Sistema Operativo</strong> al que accede el <strong>JRE</strong> para localizar las librerías necesarias para que la JVM ejecute el programa.</p>`,
      example: {
        title: "El viaje real de un archivo desde la terminal hasta la JVM",
        explanation: "Comandos reales que materializan las etapas del diagrama de la cátedra:",
        blocks: [
          {
            lang: "Bash / Java",
            label: "Etapa 1 (JDK: javac) -> Etapa 2/3/4 (JRE + CLASSPATH + JVM: java)",
            code: `# ETAPA 1 — Compilación con el JDK:
# Toma Hola.java y genera el bytecode neutral Hola.class
javac Hola.java

# ETAPA 2, 3 y 4 — Ejecución con el JRE / JVM indicando el CLASSPATH (-cp):
# El JRE ubica las clases y librerías en el CLASSPATH, el ClassLoader carga Hola.class,
# y la JVM (con JIT + Memory Manager + GC + Exception Handler) ejecuta main()!
java -cp ".:./lib/*" Hola`
          }
        ]
      },
      mnemonic: {
        acronym: "JDK > JRE > JVM = Taller > Consola > Motor (+ C.J.G.E.M.)",
        title: "Muñecas rusas de Java y los 5 internos de ejecución",
        content: `<p>Muñecas rusas de afuera hacia adentro: <strong>JDK</strong> (<strong>D</strong>evelopment = Taller con <code>javac</code>) contiene a <strong>JRE</strong> (<strong>R</strong>untime = Consola + librerías + <code>CLASSPATH</code>), que contiene a <strong>JVM</strong> (<strong>M</strong>achine = Motor intérprete + JIT).</p>
        <p>Los 5 actores internos del diagrama de ejecución (<strong>C.J.G.E.M.</strong>): <strong>C</strong>lassLoader (carga), <strong>J</strong>IT (acelera al vuelo), <strong>G</strong>arbage Collector (limpia Heap), <strong>E</strong>xception Handler (atrapa fallos), <strong>M</strong>emory Manager (administra Stack/Class/Heap).</p>`
      },
      relations: [
        {
          targetId: "uva1-ciclo-vida-constructores",
          targetName: "Ausencia de Destructores y Garbage Collector",
          targetUva: "UVA 1",
          type: "Conexión directa de subsistema",
          explanation: "El Garbage Collector mencionado en UVA 1 como reemplazo de los destructores de C++ es uno de los 4 subsistemas internos del entorno JRE/JVM que operan junto al Memory Manager."
        },
        {
          targetId: "uva5-excepciones",
          targetName: "Manejo de Excepciones (Checked en javac vs. Unchecked en Exception Handler)",
          targetUva: "UVA 5",
          type: "Dos tiempos del diagrama",
          explanation: "Mirá cómo este flujo explica toda la UVA 5: las Checked Exceptions (como IOException) las exige obligatoriamente javac en la Etapa 1 (compilación), mientras que las Unchecked (como NullPointerException) estallan en la Etapa 3 y las procesa el Exception Handler de la JVM!"
        },
        {
          targetId: "uva6-swing-mvc",
          targetName: "Independencia de Plataforma de Java Swing",
          targetUva: "UVA 6",
          type: "Beneficio directo de la JVM",
          explanation: "En UVA 6 la cátedra destaca que Java Swing es independiente de la plataforma (superando a AWT) precisamente porque dibuja sus componentes ejecutándose sobre la JVM."
        }
      ],
      glossary: [
        { term: "Bytecode (.class)", definition: "Código intermedio neutral respecto del hardware generado por javac a partir del código fuente .java para ser ejecutado por cualquier JVM." },
        { term: "JIT (Just-In-Time Compiler)", definition: "Compilador interno de la JVM que traduce en tiempo de ejecución el bytecode frecuente a código máquina nativo para maximizar el rendimiento." },
        { term: "ClassLoader", definition: "Componente del JRE/JVM responsable de localizar (usando el CLASSPATH) y cargar dinámicamente los archivos .class en memoria." },
        { term: "CLASSPATH", definition: "Variable de entorno del SO consultada por el JRE para encontrar las clases de usuario y bibliotecas necesarias en tiempo de ejecución." }
      ],
      quiz: [
        {
          q: "Describí paso a paso qué ocurre desde que escribís 'MiPrograma.java' hasta que corre en el hardware, nombrando todos los componentes del diagrama de la cátedra.",
          a: "1) El código fuente (.java) pasa por el compilador javac (parte del JDK) y se transforma en bytecode neutral (.class). 2) El archivo .class ingresa al JRE (que ubica librerías mediante la variable de entorno CLASSPATH), donde el ClassLoader lo carga en memoria. 3) En ejecución operan con la JVM el compilador JIT, el Garbage Collector, el Exception Handler y el Memory Manager. 4) Se administra la RAM dividida en áreas Stack, Class y Heap y se traducen instrucciones al Sistema Operativo y Hardware."
        }
      ]
    },
    {
      id: "uva2-memoria-referencias",
      code: "2.2",
      title: "Áreas de Memoria RAM (Stack, Heap y Class) y Tipos Primitivos vs. de Referencia",
      tags: ["Stack", "Heap", "Class Area", "Variables Apuntadoras", "Referencias", "Direcciones de Memoria"],
      highYield: true,
      story: {
        title: "El anotador de bolsillo (Stack), el galpón gigante (Heap) y los papelitos con coordenadas",
        content: `<p>Imaginá que estás trabajando en un escritorio con un pequeño <strong>post-it rápido a mano (el Stack)</strong>, frente a vos hay una <strong>pizarra con los planos oficiales de la empresa (el área Class)</strong>, y atrás hay un <strong>galpón inmenso (el Heap)</strong>.</p>
        <p>Si tenés que anotar un número chiquito como <code>int edad = 21</code>, lo escribís directamente en tu post-it del <strong>Stack</strong>. Pero si construís un objeto grande con <code>new Estudiante("Lucía")</code>, ¡un estudiante entero no entra en un post-it! Entonces la JVM guarda al objeto real adentro del galpón <strong>Heap</strong> (digamos, en el casillero <code>#08712</code>) y en tu post-it del Stack anota solamente <strong>la coordenada <code>08712</code></strong>.</p>
        <p>Esa variable con la coordenada es un <strong>tipo de dato de referencia (variable apuntadora)</strong>. Si fotocopiás el post-it (<code>est2 = est1</code>), <strong>no clonaste al estudiante del galpón</strong>: ¡solo tenés dos papelitos apuntando al mismo casillero <code>#08712</code>!</p>`
      },
      technical: {
        content: `<p>En la cuarta etapa del diagrama de la JVM, la memoria RAM del proceso Java se organiza en <strong>tres áreas clave</strong>:</p>
        <div class="memory-grid">
          <div class="mem-box">
            <h5>1. Área Class (Method Area)</h5>
            <p>Almacena la definición estructural de cada clase cargada por el ClassLoader, el bytecode de sus métodos, constantes y los <strong>atributos/métodos de clase (<code>static</code>)</strong> compartidos.</p>
          </div>
          <div class="mem-box">
            <h5>2. Área Stack (Pila de ejecución)</h5>
            <p>Memoria rápida LIFO asociada a cada hilo. Guarda marcos de llamadas a métodos, <strong>variables locales</strong>, valores directos de <strong>tipos primitivos</strong> y las <strong>variables de referencia</strong> (direcciones que apuntan al Heap).</p>
          </div>
          <div class="mem-box">
            <h5>3. Área Heap (Montículo dinámico)</h5>
            <p>Memoria global donde residen <strong>todos los objetos creados con <code>new</code></strong> (incluidos Wrappers, Strings y <strong>Arreglos</strong>) junto con sus <strong>atributos de instancia</strong>. Limpiada por el <strong>Garbage Collector</strong>.</p>
          </div>
        </div>
        <p><strong>Tipos Primitivos vs. Tipos de Referencia (esquema de apuntadores de la cátedra):</strong></p>
        <ul>
          <li><strong>Variable primitiva (<code>int x = 10;</code>):</strong> Contiene el <em>valor binario real</em> directamente en su celda. Si hacés <code>int y = x;</code> se copia el valor (son independientes).</li>
          <li><strong>Variable de referencia (<code>Estudiante estudiante7</code>):</strong> <strong>NO contiene al objeto en sí</strong>; actúa como una <strong>variable apuntadora</strong> que almacena la dirección/identificador de memoria donde vive el objeto en el Heap (en el gráfico oficial de cátedra: <code>estudiante7 → 08712</code>, <code>estudiante381 → 00473</code>, <code>estudiante45 → 93282</code>) o <code>null</code> si no apunta a nada.</li>
        </ul>`
      },
      examTrap: `<p><strong>¿Qué pasa si hacés <code>e1 == e2</code> vs. <code>e1 = e2</code> con dos referencias?</strong><br>
      • Si hacés <code>e1 = e2;</code> ambos apuntadores pasan a guardar la <strong>misma dirección del Heap</strong> (<em>aliasing</em>): si modificás un atributo desde <code>e1.setNombre("Juan")</code>, ¡cuando leas <code>e2.getNombre()</code> también vas a ver <code>"Juan"</code>!<br>
      • Y si preguntás <code>if (e1 == e2)</code>, Java compara si los dos papelitos tienen escrita la <strong>misma dirección de memoria</strong>, NO si tienen los mismos datos adentro (para comparar contenido debemos usar <code>e1.equals(e2)</code> en UVA 4).</p>`,
      example: {
        title: "Simulación exacta en código de Valor (Primitivo) vs. Dirección en Heap (Referencia)",
        explanation: "Este fragmento suele aparecer en preguntas de seguimiento de código ('¿qué imprime por pantalla?'):",
        blocks: [
          {
            lang: "Java",
            label: "Copia de valor en primitivos vs. Copia de referencia apuntadora al Heap",
            code: `public class Estudiante {
    private String nombre;
    public Estudiante(String nombre) { this.nombre = nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getNombre() { return nombre; }

    public static void main(String[] args) {
        // 1. PRIMITIVOS (Stack): copia independiente del valor
        int notaA = 8;
        int notaB = notaA; // Copia el valor 8
        notaB = 10;
        System.out.println(notaA); // Imprime 8 (no se vio afectada)

        // 2. REFERENCIAS (Stack apuntando al Heap):
        // estudiante7 guarda p.ej. dirección #08712 -> Objeto Estudiante("Ana") en Heap
        Estudiante estudiante7 = new Estudiante("Ana");
        Estudiante copiaReferencia = estudiante7; // Copia la dirección #08712!

        copiaReferencia.setNombre("Ana María"); // Modifica el único objeto en #08712
        System.out.println(estudiante7.getNombre()); // Imprime "Ana María"!
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "C.S.H. = Planos (Class) · Post-its (Stack) · Galpón (Heap)",
        title: "Dónde vive cada cosa en la RAM de la JVM",
        content: `<p><strong>Class:</strong> Planos de clases + miembros <code>static</code>.<br>
        <strong>Stack:</strong> Ejecución de métodos + variables locales + primitivos + flechitas de referencia.<br>
        <strong>Heap:</strong> Todo lo nacido con <code>new</code> (Objetos, Wrappers, Arreglos) + vigilado por el Garbage Collector.</p>`
      },
      relations: [
        {
          targetId: "uva1-primitivos-wrappers",
          targetName: "Primitivos vs. Wrappers y 'La Nada' (null)",
          targetUva: "UVA 1",
          type: "Fundamento físico en memoria",
          explanation: "Explica por qué un int local nunca puede ser null (es un valor crudo en el Stack) mientras que un Integer o Estudiante sí puede ser null (es una variable apuntadora sin dirección asignada del Heap)."
        },
        {
          targetId: "uva4-equals-hashcode",
          targetName: "Contrato de equals() frente al operador ==",
          targetUva: "UVA 4",
          type: "Consecuencia directa de las referencias",
          explanation: "En UVA 4 aprendemos que el equals() heredado de Object hace 'this == obj' (compara direcciones del Heap como 08712 == 00473). Por eso debemos sobrescribir equals() para comparar estado."
        },
        {
          targetId: "uva6-hilos",
          targetName: "Hilos en Java: Stack privado vs. Heap compartido (synchronized)",
          targetUva: "UVA 6",
          type: "Por qué existen las Race Conditions",
          explanation: "¡Conexión de oro para un 10! Cada Hilo (UVA 6) tiene su propio Stack privado (las variables locales son seguras), pero TODOS los hilos comparten el mismo Heap: cuando dos hilos tocan el mismo objeto del Heap a la vez, ocurren condiciones de carrera y necesitamos synchronized."
        }
      ],
      glossary: [
        { term: "Stack (Pila)", definition: "Región de memoria RAM por hilo donde se apilan las llamadas a métodos, sus variables locales, primitivos y punteros de referencia." },
        { term: "Heap (Montículo)", definition: "Región de memoria RAM compartida donde se alojan dinámicamente todas las instancias de objetos y arreglos creados en ejecución." },
        { term: "Tipo de Referencia", definition: "Variable que almacena la dirección lógica en el Heap de un objeto (o null) en lugar del objeto en sí mismo." }
      ],
      quiz: [
        {
          q: "¿Qué diferencia hay entre lo que guarda en memoria una variable de tipo primitivo y una variable de tipo de referencia, y qué hay en cada una de las 3 áreas de RAM (Stack, Class, Heap)?",
          a: "Una variable primitiva almacena directamente el dato binario (ej. el entero 10), mientras que una de referencia es una variable apuntadora que guarda la dirección de memoria donde reside el objeto en el Heap (o null). En RAM: el área Class guarda metadatos/bytecode de clases y miembros static; el Stack guarda marcos de métodos, variables locales, primitivos y referencias; y el Heap aloja todos los objetos y arreglos instanciados con new."
        }
      ]
    },
    {
      id: "uva2-estructura-nomenclatura",
      code: "2.3",
      title: "Convenciones de Nomenclatura (Casing), Comentarios y Estructura Básica de un Programa Java",
      tags: ["Clean Code", "camelCase", "PascalCase", "SCREAMING_SNAKE_CASE", "Javadoc", "main"],
      highYield: false,
      story: {
        title: "Los frascos de especias sin etiqueta y la puerta principal del edificio",
        content: `<p>Entrás a cocinar con apuro y ves tres frascos blancos que dicen <code>x</code>, <code>aux2</code> y <code>cosa</code>, con un papelito pegado al costado que aclara: <em>"ojo, x es sal fina"</em>. Si hubieras rotulado el frasco directamente <code>salFina</code>, ¡el papelito aclaratorio ni hacía falta! De ahí sale la máxima de oro de la cátedra: <strong>si un nombre necesita un comentario para explicarse, el nombre está mal elegido</strong>.</p>
        <p>Además, en una ciudad bien señalizada los edificios llevan cartel con Mayúscula Inicial (<code>PascalCase</code> para las Clases), las acciones empiezan en minúscula (<code>camelCase</code> para métodos y variables) y las señales de peligro fijo van TODAS EN MAYÚSCULA (<code>SCREAMING_SNAKE_CASE</code> para constantes). Y todo programa ejecutable tiene una única puerta giratoria oficial por donde entra la JVM: <code>public static void main(String[] args)</code>.</p>`
      },
      technical: {
        content: `<p><strong>1. Regla de oro de nomenclatura (Exposición de Experto 2):</strong> Todo identificador de clase, variable o método debe ser <strong>autoexplicativo, pronunciable y con distinciones significativas</strong>.</p>
        <div class="quote-callout">"Si un nombre requiere un comentario para describirse a sí mismo, entonces el nombre no se explica por sí mismo."</div>
        <p><strong>2. Estilos de escritura de identificadores (Casing — Ilustración de Allison Horst):</strong></p>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Estilo</th><th>Variante</th><th>Regla Visual</th><th>Uso estándar en Java</th></tr>
            </thead>
            <tbody>
              <tr><td><code>PascalCase</code></td><td><code>UpperCamel</code></td><td>Primera letra de <strong>cada</strong> palabra en mayúscula.</td><td><strong>Clases, Interfaces, Enums</strong> (<code>CuentaBancaria</code>, <code>Comparable</code>).</td></tr>
              <tr><td><code>camelCase</code></td><td><code>lowerCamel</code></td><td>Primera palabra en minúscula y siguientes capitalizadas.</td><td><strong>Métodos, atributos y variables locales</strong> (<code>calcularSaldo</code>, <code>valorDeRetorno</code>).</td></tr>
              <tr><td><code>SCREAMING_SNAKE_CASE</code></td><td><code>UPPER_SNAKE</code></td><td>Todo en mayúsculas separado por guion bajo (<code>_</code>).</td><td><strong>Constantes (<code>static final</code>)</strong> y valores de <code>enum</code> (<code>IVA_GENERAL</code>, <code>DISPONIBLE</code>).</td></tr>
              <tr><td><code>snake_case</code></td><td><code>lower_snake</code></td><td>Todo en minúsculas separado por guion bajo (<code>_</code>).</td><td>Usado en Python/SQL (no recomendado en Java, aunque compila).</td></tr>
              <tr><td><code>kebab-case</code></td><td><code>words-on-a-skewer</code></td><td>Palabras separadas por guion medio (<code>-</code>).</td><td>CSS/URLs. <strong>¡ILEGAL en Java!</strong> (el compilador interpreta <code>-</code> como resta).</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>3. Anatomía básica de un programa Java y tipos de comentarios:</strong></p>
        <ul>
          <li>En Java <strong>absolutamente todo código vive dentro de una clase</strong> (si la clase es <code>public class Hola</code>, el archivo debe llamarse exactamente <code>Hola.java</code>).</li>
          <li><strong>Tres tipos de comentarios:</strong> de línea (<code>// ...</code>), de bloque (<code>/* ... */</code>) y de documentación oficial <strong>Javadoc</strong> (<code>/** ... */</code>, procesable por la herramienta <code>javadoc</code> del JDK).</li>
          <li><strong>Desglose palabra por palabra del punto de entrada <code>public static void main(String[] args)</code>:</strong>
            <ul>
              <li><code>public</code>: visible desde afuera para que la JVM pueda invocarlo al arrancar.</li>
              <li><code>static</code>: método de clase; la JVM lo llama directamente como <code>Hola.main(...)</code> <strong>sin tener que hacer <code>new Hola()</code></strong> primero.</li>
              <li><code>void</code>: no retorna ningún valor a la JVM al finalizar.</li>
              <li><code>String[] args</code>: arreglo de referencias a objetos <code>String</code> con los argumentos pasados por línea de comandos.</li>
            </ul>
          </li>
        </ul>`
      },
      examTrap: `<p><strong>Preguntas rápidas de sintaxis:</strong><br>
      • <em>"¿Puedo nombrar una variable <code>total-ventas</code> (kebab-case) en Java?"</em> → <strong>No compila</strong>, el guion medio es el operador aritmético de resta.<br>
      • <em>"¿Por qué <code>main</code> tiene que ser obligatoriamente <code>static</code>?"</em> → Porque cuando arranca el programa todavía no existe ningún objeto instanciado en el Heap; si no fuera <code>static</code>, la JVM no podría invocarlo sin saber qué constructor llamar.</p>`,
      example: {
        title: "Programa base 'Hola' de la cátedra + Convenciones aplicadas",
        explanation: "Incluye el comentario Javadoc y la firma exacta del método principal:",
        blocks: [
          {
            lang: "Java",
            label: "Programa básico oficial de UVA 2.3 con nomenclatura consistente",
            code: `package uade.poo.uva2;

/**
 * La clase Hola construye un programa que
 * muestra un mensaje de saludo en pantalla (Comentario Javadoc).
 */
public class Hola { // PascalCase (UpperCamel) para nombres de Clase
    public static final int ANIO_CURSADA = 2026; // SCREAMING_SNAKE_CASE para constantes

    public static void main(String[] args) {
        // camelCase (lowerCamel) para variables y métodos autoexplicativos
        String nombreEstudiante = "Angel";

        System.out.println("Hola, ");
        System.out.println("me llamo " + nombreEstudiante);
        System.out.println("Hasta luego");
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "P-C-S (Pascal Clases · camel métodos/vars · SCREAMING constantes) + P.S.V.M.",
        title: "Regla visual de estilos y punto de entrada",
        content: `<p><strong>P-C-S:</strong> <strong>P</strong>ascalCase = Plantillas (Clases/Interfaces) · <strong>c</strong>amelCase = cosas que cambian o corren (variables y métodos) · <strong>S</strong>CREAMING_SNAKE = Piedra fija (<code>static final</code>).<br>
        <strong>P.S.V.M.:</strong> <code><strong>p</strong>ublic <strong>s</strong>tatic <strong>v</strong>oid <strong>m</strong>ain(String[] args)</code>.</p>`
      },
      relations: [
        {
          targetId: "uva1-origen-filosofia",
          targetName: "Reglas de Entrega Práctica de UVA 1.1",
          targetUva: "UVA 1",
          type: "Coherencia normativa",
          explanation: "Fundamenta la regla obligatoria de UVA 1.1 de organizar en packages y usar nombres descriptivos como valorDeRetorno en lugar de x o nom."
        },
        {
          targetId: "uva2-palabras-flujo",
          targetName: "Modificador static y Palabras Reservadas",
          targetUva: "UVA 2",
          type: "Anatomía de main",
          explanation: "Cada token de 'public class ... public static void' es una palabra reservada de Java, y static define un método perteneciente a la clase (Área Class) y no a una instancia."
        }
      ],
      glossary: [
        { term: "Javadoc (/** ... */)", definition: "Comentario estructurado especial en Java ubicado antes de clases, atributos o métodos para generar documentación técnica automática." },
        { term: "PascalCase vs. camelCase", definition: "Estilos de capitalización sin espacios: PascalCase inicia con mayúscula (Clases); camelCase inicia con minúscula (métodos y variables)." }
      ],
      quiz: [
        {
          q: "Explicá qué significa cada palabra de 'public static void main(String[] args)' y cuál de los 5 estilos de casing de la cátedra es inválido en identificadores Java.",
          a: "public: acceso abierto para que la JVM lo invoque desde fuera de la clase; static: método de clase ejecutable sin instanciar un objeto previo; void: no devuelve valor de retorno; main: identificador buscado por la JVM como punto de inicio; String[] args: arreglo de cadenas con argumentos de consola. De los 5 estilos (camelCase, PascalCase, snake_case, kebab-case, SCREAMING_SNAKE_CASE), kebab-case es inválido en Java porque '-' es el operador de resta."
        }
      ]
    },
    {
      id: "uva2-palabras-flujo",
      code: "2.4",
      title: "Las 50 Palabras Reservadas, Clase (static) vs. Instancia, Control de Flujo y Casteo",
      tags: ["50 Palabras Reservadas", "static vs instancia", "Variables Locales", "break vs continue", "Casteo", "const y goto"],
      highYield: true,
      story: {
        title: "El cartel único del lobby del edificio vs. el termostato propio de cada departamento",
        content: `<p>En un edificio de 20 pisos hay cosas que son <strong>una sola para todo el consorcio</strong> —por ejemplo, el contador total de departamentos construidos o el reglamento del lobby— y cosas que son <strong>propias de cada departamento individual</strong>, como la temperatura de su aire acondicionado.</p>
        <p>En Java, lo que pertenece al consorcio entero lleva la etiqueta <strong><code>static</code> (miembro de Clase)</strong>: vive en el Área Class, existe aunque todavía no se haya mudado nadie, y si cambia, cambia para todos. En cambio, lo que no lleva <code>static</code> es <strong>de Instancia</strong>: cada objeto en el Heap tiene su propia copia privada. Y las <strong>variables locales</strong> son apenas anotaciones en una servilleta mientras dura una reunión (un método): apenas termina el método, la servilleta desaparece del Stack.</p>`
      },
      technical: {
        content: `<p><strong>1. Las 50 Palabras Reservadas oficiales de la diapositiva (agrupadas por función para que las ubiques todas al instante):</strong></p>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Familia Funcional</th><th>Palabras Reservadas Exactas (50 en total)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Acceso y Paquetes (5)</strong></td><td><code>public</code>, <code>protected</code>, <code>private</code>, <code>package</code>, <code>import</code></td></tr>
              <tr><td><strong>Clases, Herencia y Objetos (11)</strong></td><td><code>class</code>, <code>interface</code>, <code>enum</code>, <code>extends</code>, <code>implements</code>, <code>abstract</code>, <code>final</code>, <code>static</code>, <code>new</code>, <code>this</code>, <code>super</code>, (+ operador <code>instanceof</code> = 12)</td></tr>
              <tr><td><strong>Tipos Primitivos y Retorno Vacío (9)</strong></td><td><code>boolean</code>, <code>byte</code>, <code>short</code>, <code>int</code>, <code>long</code>, <code>float</code>, <code>double</code>, <code>char</code>, <code>void</code></td></tr>
              <tr><td><strong>Control de Flujo y Ruptura (11)</strong></td><td><code>if</code>, <code>else</code>, <code>switch</code>, <code>case</code>, <code>default</code>, <code>for</code>, <code>while</code>, <code>do</code>, <code>break</code>, <code>continue</code>, <code>return</code></td></tr>
              <tr><td><strong>Excepciones y Diagnóstico (6)</strong></td><td><code>try</code>, <code>catch</code>, <code>finally</code>, <code>throw</code>, <code>throws</code>, <code>assert</code></td></tr>
              <tr><td><strong>Hilos, Memoria y Bajo Nivel (5)</strong></td><td><code>synchronized</code>, <code>volatile</code>, <code>transient</code>, <code>native</code>, <code>strictfp</code></td></tr>
              <tr><td><strong>Reservadas SIN USO activo (2)</strong></td><td><code>const</code>, <code>goto</code> <em>(¡bloqueadas para evitar errores de C/C++; en Java para constantes se usa <code>final</code>!)</em></td></tr>
            </tbody>
          </table>
        </div>
        <p><em>Nota técnica:</em> <code>true</code>, <code>false</code> y <code>null</code> técnicamente son <em>literales reservados</em> (tampoco pueden usarse como nombres de variables).</p>
        <p><strong>2. Atributos/Métodos de Instancia vs. de Clase (<code>static</code>) vs. Variables Locales:</strong></p>
        <ul>
          <li><strong>De Instancia (sin <code>static</code>):</strong> Cada objeto creado con <code>new</code> posee su propia copia en el Heap. Tienen valor por defecto automático (<code>0</code>, <code>false</code>, <code>null</code>).</li>
          <li><strong>De Clase (con <code>static</code>):</strong> Existe <strong>una única copia compartida</strong> en el Área Class de la JVM. Se invocan con <code>NombreClase.metodo()</code> (ej. <code>Collections.sort(...)</code>, <code>Array.getLength(...)</code>). <em>Restricción clave:</em> un método <code>static</code> NO puede usar <code>this</code> ni acceder directamente a atributos de instancia sin tener una referencia a un objeto.</li>
          <li><strong>Variables Locales:</strong> Declaradas dentro de un método o bloque (<code>for</code>, <code>if</code>). Viven en el <strong>Stack</strong> solo mientras se ejecuta ese bloque y <strong>NO reciben valor por defecto</strong> (el compilador exige inicializarlas antes de leerlas).</li>
        </ul>
        <p><strong>3. Control de flujo, ruptura y Conversión de tipos (Casteo):</strong></p>
        <ul>
          <li><strong>Ruptura/continuidad:</strong> <code>break</code> aborta por completo el bucle o <code>switch</code> actual; <code>continue</code> salta el resto de la iteración actual y pasa a evaluar la siguiente vuelta del bucle; <code>return</code> finaliza el método actual (devolviendo o no un valor).</li>
          <li><strong>Casteo Implícito (Ensanchamiento / Widening):</strong> Automático y seguro cuando pasás de un tipo de menor capacidad a uno mayor sin perder precisión (ej. <code>int a = 15; double b = a;</code>).</li>
          <li><strong>Casteo Explícito (Estrechamiento / Narrowing o Downcasting):</strong> Requiere paréntesis <code>(TipoDestino)</code> porque puede truncar decimales/bits (<code>int x = (int) 9.99; // queda 9</code>) o fallar en objetos con <code>ClassCastException</code> si verificaste mal con <code>instanceof</code>.</li>
        </ul>`
      },
      examTrap: `<p><strong>¡Tres clásicos de examen multiple-choice en esta unidad!</strong><br>
      1. <em>"¿Cómo se declara una constante en Java: con <code>const</code> o con <code>final</code>?"</em> → ¡Con <strong><code>final</code></strong> (ej. <code>public static final double PI = 3.1416;</code>)! Aunque <code>const</code> (igual que <code>goto</code>) figura en la tabla de las 50 palabras reservadas, Java la reservó justamente para <strong>prohibir su uso</strong>.<br>
      2. <em>"¿Puedo usar <code>this.nombre</code> adentro de <code>public static void main</code>?"</em> → <strong>NO compila</strong>: en un contexto <code>static</code> no existe instancia actual (<code>this</code>).<br>
      3. <em>"¿<code>String</code> es una palabra reservada?"</em> → <strong>NO</strong>, <code>String</code> es el nombre de una clase de la biblioteca estándar (<code>java.lang.String</code>), por eso empieza con mayúscula.</p>`,
      example: {
        title: "Miembros static vs. de instancia, variables locales, break/continue y casteo",
        explanation: "Todo integrado en un ejemplo claro y compilable:",
        blocks: [
          {
            lang: "Java",
            label: "Diferencia práctica entre static, instancia, local, casteo y break/continue",
            code: `public class TicketSoporte {
    private static int contadorGlobal = 0; // Atributo DE CLASE (1 sola copia compartida)
    private final int numeroTicket;        // Atributo DE INSTANCIA constante por objeto (final)

    public TicketSoporte() {
        contadorGlobal++;
        this.numeroTicket = contadorGlobal;
    }

    public static int getTotalCreados() {  // Método DE CLASE (no puede usar 'this')
        return contadorGlobal;
    }

    public int getNumeroTicket() {         // Método DE INSTANCIA
        return this.numeroTicket;
    }

    public static void demostrarFlujoYCasteo() {
        double precioConCentavos = 199.85;
        int precioTruncado = (int) precioConCentavos; // Casteo EXPLÍCITO -> 199 (trunca, no redondea)
        double promocionado = precioTruncado;         // Casteo IMPLÍCITO -> 199.0

        for (int i = 1; i <= 5; i++) { // 'i' es variable LOCAL en el Stack
            if (i == 2) continue;      // Salta el 2 y sigue con i = 3
            if (i == 4) break;         // Corta el ciclo por completo al llegar a 4
            System.out.println("Procesando vuelta " + i + " - Base: " + promocionado);
        }
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "static = Sin 'this' · final = Fijo (const/goto son fantasmas) · continue salta, break corta",
        title: "Reglas relámpago anti-trampas",
        content: `<p>• <strong><code>static</code> = Sin <code>this</code></strong> (es del edificio, no del depto).<br>
        • <strong><code>const</code> y <code>goto</code> = Fantasmas reservados</strong> (están en las 50, pero prohibidos; usá <code>final</code>).<br>
        • <strong><code>String</code> empieza con Mayúscula</strong> → es Clase, ¡nunca palabra reservada (las 50 son todas minúsculas)!<br>
        • <strong><code>continue</code></strong> = <em>"paso este turno"</em>; <strong><code>break</code></strong> = <em>"me voy del juego"</em>.</p>`
      },
      relations: [
        {
          targetId: "uva3-sobrecarga-sobrescritura",
          targetName: "Escalera de Promoción Automática (Casteo) en Sobrecarga",
          targetUva: "UVA 3",
          type: "Profundización directa en UVA 3",
          explanation: "La conversión implícita de UVA 2 se formaliza en UVA 3 con las reglas exactas de promoción para métodos sobrecargados: byte -> short -> int -> long -> float -> double (y char -> int...)."
        },
        {
          targetId: "uva4-equals-hashcode",
          targetName: "Downcasting seguro e instanceof en equals(Object obj)",
          targetUva: "UVA 4",
          type: "Uso real del casteo de objetos",
          explanation: "Cuando sobrescribimos equals(Object obj) en UVA 4, verificamos que obj pertenezca a la clase y luego aplicamos casteo explícito de referencia: Person other = (Person) obj;"
        },
        {
          targetId: "uva5-excepciones",
          targetName: "Familia try / catch / finally / throw / throws y synchronized",
          targetUva: "UVA 5 y UVA 6",
          type: "Mapa completo del lenguaje",
          explanation: "Las palabras reservadas presentadas acá anticipan toda la segunda mitad de la materia: try-catch-finally-throw-throws (UVA 5 Excepciones) y synchronized/volatile (UVA 6 Hilos)."
        }
      ],
      glossary: [
        { term: "Palabra Reservada", definition: "Identificador en minúsculas predefinido por la gramática de Java con significado sintáctico fijo; no puede usarse para nombrar clases, métodos ni variables." },
        { term: "Miembro static (de Clase)", definition: "Atributo o método asociado a la clase misma en lugar de a una instancia individual; compartido por todos los objetos." },
        { term: "Casteo (Type Casting)", definition: "Conversión de un valor o referencia de un tipo de dato a otro compatible, ya sea implícita (ensanchamiento) o explícita con (Tipo)." }
      ],
      quiz: [
        {
          q: "Diferenciá un atributo de instancia, un atributo de clase (static) y una variable local en cuanto a: dónde viven en memoria, cuántas copias existen y si tienen valor por defecto.",
          a: "1) Atributo de instancia: vive en el Heap dentro de cada objeto, existe 1 copia por cada 'new', y sí tiene valor por defecto (0, false, null). 2) Atributo de clase (static): vive en el área Class, existe 1 única copia compartida para toda la aplicación aunque no haya instancias, y también tiene valor por defecto. 3) Variable local: vive en el Stack mientras corre el método/bloque, existe por invocación de hilo, y NO tiene valor por defecto (debe inicializarse explícitamente antes de leerse)."
        }
      ]
    },
    {
      id: "uva2-arreglos",
      code: "2.5",
      title: "Arreglos en Java: Primitivos vs. Referencias, Memoria Contigua, .length y Array.getLength",
      tags: ["Arreglos", "Memoria Contigua", "Tamaño Fijo", "Índices 0 a N-1", ".length", "Array.getLength", "SmartTV"],
      highYield: true,
      story: {
        title: "El pastillero semanal rígido vs. el perchero con 10 perchas vacías",
        content: `<p>Un <strong>Arreglo</strong> en Java es como comprar un organizador de plástico rígido con <strong>10 compartimentos pegados uno al lado del otro</strong> (numerados del <code>0</code> al <code>9</code>). Una vez que salió de la fábrica de plástico, <strong>su tamaño es inmutable</strong>: no podés pegarle un casillero 11 ni arrancarle uno.</p>
        <p>Ahora prestá muchísima atención a esta diferencia porque acá caen la mitad de los exámenes: si creás un pastillero de enteros (<code>new int[10]</code>), viene de fábrica con diez ceros (<code>0</code>) adentro listos para sumar. ¡Pero si creás un perchero para 10 computadoras (<code>new Computadora[10]</code>), <strong>Java NO te regala 10 computadoras</strong>! Solo te fabrica el perchero con <strong>10 ganchos vacíos apuntando a la nada (<code>null</code>)</strong>; después tenés que colgar vos cada computadora haciendo <code>new Computadora()</code> en cada posición.</p>`
      },
      technical: {
        content: `<p><strong>1. Definición formal de la cátedra:</strong> Un arreglo en Java es una estructura de datos que almacena un <strong>número fijo de elementos del mismo tipo</strong> (homogéneo) en <strong>posiciones contiguas de memoria</strong>. En Java, <strong>todo arreglo es tratado como un Objeto</strong> (vive en el Heap y se instancia con <code>new</code> o con llave literal <code>{...}</code>).</p>
        <ul>
          <li><strong>Indexación base cero:</strong> Un arreglo de capacidad <code>N</code> (ej. <code>10</code>) se indexa estrictamente desde el índice <code>0</code> hasta <code>N - 1</code> (<code>0</code> a <code>9</code>). Acceder al índice <code>10</code> o a un negativo lanza en ejecución <code>ArrayIndexOutOfBoundsException</code>.</li>
          <li><strong>Inmutabilidad del tamaño:</strong> Una vez construido el arreglo, su capacidad no puede agrandarse ni achicarse (para crecer necesitás crear otro arreglo mayor y copiar, o usar <code>ArrayList</code> de UVA 4).</li>
        </ul>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Aspecto</th><th>Arreglo de Primitivos (<code>int[] a = new int[10];</code>)</th><th>Arreglo de Referencias (<code>Computadora[] c = new Computadora[10];</code>)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>¿Es el arreglo un objeto en el Heap?</strong></td><td><strong>SÍ</strong> (<code>a</code> es referencia en Stack hacia el bloque contiguo en Heap).</td><td><strong>SÍ</strong> (<code>c</code> es referencia en Stack hacia un bloque de 10 punteros en Heap).</td></tr>
              <tr><td><strong>Qué contiene cada celda inicialmente</strong></td><td>El valor primitivo por defecto (<code>0</code>, <code>0.0</code>, <code>false</code>).</td><td><strong><code>null</code></strong> en las 10 posiciones (¡aún no existe ningún objeto <code>Computadora</code>!).</td></tr>
              <tr><td><strong>Cuántos <code>new</code> hacen falta para llenarlo</strong></td><td>1 solo <code>new</code> (el del arreglo; luego se asignan valores <code>a[0] = 100;</code>).</td><td>1 <code>new</code> para el arreglo + 1 <code>new Computadora(...)</code> por cada celda ocupada.</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>2. Las DOS formas de obtener el tamaño de un arreglo (detalle textual de Exposición de Experto 3):</strong></p>
        <ol>
          <li>Mediante la <strong>propiedad pública <code>.length</code></strong> del objeto arreglo: <code>int tam = arr.length;</code> <em>(¡Ojo: es atributo final sin paréntesis, NO método!)</em>.</li>
          <li>Mediante reflexión con el <strong>método estático <code>Array.getLength(arr)</code></strong>, importando previamente <code>java.lang.reflect.Array</code>.</li>
        </ol>`
      },
      examTrap: `<p><strong>¡Doble trampa clásica de examen escrito!</strong><br>
      1. <strong><code>.length</code> vs. <code>.length()</code> vs. <code>.size()</code>:</strong> En <strong>Arreglos</strong> es propiedad sin paréntesis (<code>arr.length</code>); en <strong><code>String</code></strong> es método con paréntesis (<code>texto.length()</code>); y en <strong>Colecciones (UVA 4: <code>List</code>, <code>Set</code>, <code>Map</code>)</strong> es <code>coleccion.size()</code>. ¡No pongas <code>arr.length()</code> porque da error de compilación!<br>
      2. Si preguntan <em>"¿De qué dos formas se obtiene la longitud de un arreglo según la cátedra?"</em>, acordate de mencionar también <strong><code>java.lang.reflect.Array.getLength(arr)</code></strong>.</p>`,
      example: {
        title: "Arreglos de Primitivos, Arreglos de Referencias, las 2 formas de tamaño y Ejercicio Clave SmartTV",
        explanation: "Cubrimos el código exacto de la presentación de Arreglos + una resolución limpia del Ejercicio Clave de UVA 2 (Televisores Inteligentes):",
        blocks: [
          {
            lang: "Java",
            label: "Arreglos de primitivos vs. referencias y las 2 formas de medir tamaño (UVA 2.4)",
            code: `import java.lang.reflect.Array;

public class DemoArreglos {
    public static void main(String[] args) {
        // 1. Arreglo de primitivos: tamaño fijo 10 (índices 0 al 9)
        int[] arreglo = new int[10];
        for (int i = 0; i < arreglo.length; i++) {
            arreglo[i] = (i + 1) * 100; // 100, 200, ..., 1000
        }

        // Las 2 formas oficiales de obtener el tamaño:
        int largoPorPropiedad = arreglo.length;             // Forma 1: propiedad .length
        int largoPorReflexion = Array.getLength(arreglo);   // Forma 2: java.lang.reflect.Array

        // 2. Arreglo de referencias (ej. SmartTV del ejercicio clave UVA 2.5):
        SmartTV[] catalogo = new SmartTV[2]; // Crea 2 celdas en null!
        catalogo[0] = new SmartTV("Samsung", 55); // Ahora sí instanciamos cada objeto
        catalogo[1] = new SmartTV("LG", 65);

        for (int i = 0; i < largoPorPropiedad && i < catalogo.length; i++) {
            catalogo[i].conectarWifi("Red_UADE");
            System.out.println(catalogo[i].reproducirStreaming("YouTube", "Repaso Final POO"));
        }
        System.out.println("Tamaño verificado: " + largoPorReflexion);
    }
}`
          },
          {
            lang: "Java",
            label: "Ejercicio Clave UVA 2.5 — Televisor Inteligente (SmartTV: Internet, Streaming y Voz)",
            code: `public class SmartTV {
    private String marca;
    private int pulgadas;
    private boolean conectadoInternet;
    private String redActual;

    public SmartTV(String marca, int pulgadas) {
        this.marca = marca;
        this.pulgadas = pulgadas;
        this.conectadoInternet = false;
    }

    public void conectarWifi(String nombreRed) {
        this.redActual = nombreRed;
        this.conectadoInternet = true;
    }

    public String reproducirStreaming(String plataforma, String titulo) {
        if (!conectadoInternet) {
            return "Sin conexión: conecte el TV " + marca + " a Internet primero.";
        }
        return "[" + marca + " " + pulgadas + "\"] Reproduciendo '" + titulo + "' en " + plataforma;
    }

    public String ejecutarComandoVoz(String comando) {
        return "Control por voz procesó: " + comando.toUpperCase();
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "F.H.C.0 (Fijo · Homogéneo · Contiguo · desde 0) + L-L()-S()",
        title: "Las 4 propiedades del arreglo y la regla de los paréntesis",
        content: `<p>Todo arreglo en Java es <strong>F.H.C.0</strong> (+ es un <strong>Objeto en Heap</strong>): tamaño <strong>F</strong>ijo, mismo tipo <strong>H</strong>omogéneo, memoria <strong>C</strong>ontigua, índice desde <strong>0</strong> hasta <code>N-1</code>.</p>
        <p><strong>Trío anti-error L · L() · S():</strong><br>
        • Arreglo → <code>arr.<strong>length</strong></code> (sin paréntesis, o <code>Array.getLength(arr)</code>)<br>
        • String → <code>str.<strong>length()</strong></code> (con paréntesis)<br>
        • Colección (UVA 4) → <code>lista.<strong>size()</strong></code></p>`
      },
      relations: [
        {
          targetId: "uva1-relaciones-objetos",
          targetName: "Implementación de Cardinalidad 1 a N (Computadora -> Discos[])",
          targetUva: "UVA 1",
          type: "Traducción de UML a código",
          explanation: "En UVA 1.5 la cátedra modela la relación 1 a N de Computadora con sus discos mediante el atributo de arreglo 'discos : Discos[]', y en el Ejercicio Avión modela las 2..* alas."
        },
        {
          targetId: "uva4-colecciones",
          targetName: "Arreglos Fijos vs. ArrayList / LinkedList + Arrays.sort()",
          targetUva: "UVA 4",
          type: "Evolución hacia estructuras dinámicas",
          explanation: "La principal limitación del arreglo (tamaño fijo inmutable) motiva todo el Framework de Colecciones de UVA 4: ArrayList usa internamente un arreglo redimensionable ofreciendo acceso aleatorio rápido pero tamaño dinámico. Además, Arrays.sort() ordena arreglos usando Comparable/Comparator."
        },
        {
          targetId: "uva5-excepciones",
          targetName: "ArrayIndexOutOfBoundsException y NullPointerException",
          targetUva: "UVA 5",
          type: "Excepciones Unchecked típicas",
          explanation: "Salirse del rango 0..length-1 dispara ArrayIndexOutOfBoundsException, y olvidar instanciar un casillero en un arreglo de referencias dispara NullPointerException (ambas Unchecked de UVA 5)."
        }
      ],
      glossary: [
        { term: "Arreglo (Array)", definition: "Objeto contenedor en Java que almacena una cantidad fija e inmutable de elementos del mismo tipo en celdas contiguas de memoria indexadas desde 0." },
        { term: "Memoria Contigua", definition: "Disposición física adyacente de las celdas del arreglo en memoria, lo que permite calcular cualquier posición en tiempo inmediato O(1) por su índice." },
        { term: "java.lang.reflect.Array", definition: "Clase utilitaria de reflexión de Java cuyo método estático Array.getLength(arr) retorna el tamaño de cualquier arreglo." }
      ],
      quiz: [
        {
          q: "Si ejecutás 'Computadora[] lab = new Computadora[10];', ¿cuántos objetos hay creados en el Heap en ese instante y qué pasa si en la línea siguiente ejecutás 'lab[0].encender()'?",
          a: "En ese instante hay creado UN SOLO objeto en el Heap: el objeto arreglo 'lab' con 10 posiciones contiguas inicializadas en null (todavía hay 0 objetos Computadora). Si en la línea siguiente ejecutás 'lab[0].encender()', se lanza una excepción no comprobada NullPointerException porque lab[0] apunta a null ('la nada')."
        },
        {
          q: "¿Cuáles son las dos maneras vistas en la cátedra para conocer el tamaño de un arreglo en Java, y por qué un arreglo se diferencia de un ArrayList?",
          a: "Las dos formas son: 1) la propiedad del objeto arreglo 'arr.length' (sin paréntesis) y 2) el método estático 'Array.getLength(arr)' importando java.lang.reflect.Array. Se diferencia de ArrayList porque el tamaño del arreglo es fijo/inmutable una vez creado y admite tanto primitivos como referencias, mientras que ArrayList redimensiona su capacidad dinámicamente y solo admite tipos objeto/Wrapper."
        }
      ]
    }
  ]
});
