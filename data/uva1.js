window.STUDY_DATA = window.STUDY_DATA || { uvas: [], roadmap: [] };

window.STUDY_DATA.uvas.push({
  id: "uva1",
  number: "UVA 1",
  title: "Introducción a la POO y Modelado con UML",
  subtitle: "Fundamentos filosóficos e históricos, pilares del paradigma, calidad de diseño, UML 2.5 completo, relaciones entre objetos, tipos wrapper y ciclo de vida.",
  sourceFile: "1.md",
  bibliography: [
    "GUARDATI, Silvia (2015). Cap. 2 y 3 — Estructuras de datos básicas POO con JAVA (Alfaomega)",
    "FONTELA, Carlos (2011). Cap. 1, 5, 7 y Apéndice — UML Modelado de Software para Profesionales (Alfaomega)"
  ],
  cheatSheetSummary: "<strong>Mapa mental express de UVA 1:</strong> Modelamos la realidad mediante <strong>Abstracción</strong> creando moldes (<strong>Clases</strong>, cuya raíz suprema en Java es <code>Object</code>) para instanciar <strong>Objetos</strong> que <strong>Encapsulan</strong> estado + comportamiento (Wirfs-Brock) y protegen sus datos mediante <strong>Ocultamiento</strong> (guardia <code>private</code> + getters/setters). Reutilizamos con <strong>Herencia</strong> (simple en clases Java, múltiple vía interfaces) y flexibilizamos respuestas al mismo mensaje con <strong>Polimorfismo</strong>, buscando siempre <strong>Alta Cohesión y Bajo Acoplamiento (Bueno™)</strong>. Todo esto se diseña visualmente en <strong>UML 2.5</strong> (Estructura vs. Comportamiento) especificando relaciones según su <strong>Cardinalidad</strong>, <strong>Direccionalidad</strong> y <strong>Ordinalidad</strong> (Agregación ◇ débil vs. Composición ◆ fuerte).",
  topics: [
    {
      id: "uva1-origen-filosofia",
      code: "1.1",
      title: "Origen Filosófico, Historia de la POO y los 5 Conceptos Esenciales",
      tags: ["Presocráticos", "Platón", "Clase Object", "Simula", "Smalltalk", "null", "Reglas de Cátedra"],
      highYield: true,
      story: {
        title: "Los filósofos griegos y la fábrica universal de moldes",
        content: `<p>Imaginá a los filósofos presocráticos mirando un árbol, una espada y un perro, preguntándose: <em>"¿De qué están hechas todas las cosas? ¿Agua, fuego, tierra?"</em>. Después de mucho discutir llegaron a una verdad tan simple como poderosa: <strong>todas las cosas comparten el hecho de ser "cosas"</strong>.</p>
        <p>Siglos más tarde entra <strong>Platón</strong> con su Mundo de las Ideas y dice: <em>"En realidad, cada caballo concreto que ves en el campo nace de un Molde Ideal o Patrón abstracto de Caballo; y arriba de todos los moldes existe un Patrón Supremo del cual derivan todas las cosas"</em>.</p>
        <p>Cuando en los años 60 los ingenieros quisieron simular el mundo real en una computadora (con <strong>Simula</strong>), copiaron exactamente a Platón: a los moldes los llamaron <strong>Clases</strong>, a las cosas concretas las llamaron <strong>Objetos</strong>, al Patrón Supremo en Java lo bautizaron <strong><code>Object</code></strong>, e incluso tuvieron que darle nombre al vacío cuando todavía no hay ninguna cosa ahí: <strong>la nada (<code>null</code>)</strong>.</p>`
      },
      technical: {
        content: `<p>La Programación Orientada a Objetos busca representar el mundo real con la mayor fidelidad posible, concibiéndolo como entidades derivadas de patrones que interactúan y evolucionan:</p>
        <ul>
          <li><strong>Raíz Presocrática:</strong> Parte de la pregunta <em>"¿Qué constituyen las cosas? ¿Qué comparten todas ellas?"</em>. Superada la idea de elementos físicos (agua, tierra, fuego), el acuerdo filosófico es que <strong>"las cosas son cosas"</strong> porque comparten esa misma naturaleza de entidad.</li>
          <li><strong>Jerarquía Platónica en Java:</strong>
            <ul>
              <li><strong>Las clases como patrones:</strong> Moldes abstractos. El patrón más abstracto y de mayor jerarquía en Java es la clase raíz <code>java.lang.Object</code>.</li>
              <li><strong>Los objetos como derivados:</strong> Instancias derivadas de las clases; todos comparten la naturaleza de ser objetos.</li>
              <li><strong>Herencia del patrón supremo:</strong> Toda clase en Java hereda directa o indirectamente características comunes de <code>Object</code> (como <code>equals()</code>, <code>hashCode()</code>, <code>toString()</code>, <code>getClass()</code>).</li>
            </ul>
          </li>
        </ul>
        <div class="diagram-flow">
          <div class="flow-step"><strong>Años 60 — Simula</strong>Nacimiento de la POO (simulaciones)</div>
          <span class="flow-arrow">→</span>
          <div class="flow-step"><strong>Años 70 — Smalltalk</strong>Evolución pura (mensajes y objetos)</div>
          <span class="flow-arrow">→</span>
          <div class="flow-step"><strong>Años 80 y 90 — C++ y Java</strong>Popularización industrial masiva</div>
        </div>
        <p><strong>Los 5 conceptos esenciales presentes en TODO lenguaje de POO (lista exacta de cátedra):</strong></p>
        <ol>
          <li><strong>Plantillas o modelos:</strong> las <em>clases</em>.</li>
          <li><strong>Instancias y objetos:</strong> las entidades concretas creadas en memoria.</li>
          <li><strong>La nada:</strong> referencias nulas (<code>null</code>) o ausencia de instancia.</li>
          <li><strong>Un modelo superior:</strong> el patrón raíz supremo (en Java, la clase <code>Object</code>).</li>
          <li><strong>Operaciones para cambiar el estado:</strong> los <em>métodos</em>.</li>
        </ol>
        <p><strong>Pautas reglamentarias de buena programación de la cátedra (UVA 1.1):</strong> Cada ejercicio en su propio <code>package</code> cuidando los <code>import</code>; código simple sin validaciones rebuscadas innecesarias; <strong>prohibido imprimir directo a consola (<code>System.out.println</code>) dentro de métodos de negocio</strong> salvo justificación comentada; y <strong>nombres descriptivos</strong> (<code>valorDeRetorno</code>, <code>nombre</code>) evitando identificadores ambiguos (<code>x</code>, <code>nom</code>).</p>`
      },
      examTrap: `<p><strong>¡Cuidado en el oral!</strong> Si te preguntan <em>"¿Cuáles son los 5 elementos que tiene todo lenguaje orientado a objetos según la teoría fundamental?"</em>, casi todos nombran "clase, objeto y método" y se olvidan de dos claves filosóficas de la cátedra: <strong>"La nada" (<code>null</code> / ausencia de instancia)</strong> y <strong>"Un modelo superior" (la superclase raíz <code>Object</code>)</strong>.</p>`,
      example: {
        title: "Los 5 conceptos esenciales y las reglas de cátedra en Java",
        explanation: "Toda clase en Java extiende implícitamente del modelo superior <code>Object</code>, evita imprimir por consola dentro de sus métodos de negocio y puede tener referencias apuntando a 'la nada' (<code>null</code>).",
        blocks: [
          {
            lang: "Java",
            label: "1. Plantilla + 4. Modelo superior Object + 5. Operaciones + 2. Instancia + 3. La nada",
            code: `package uade.poo.uva1;

// 1. Plantilla (Clase) que hereda implícitamente de 4. Modelo superior (Object)
public class CuentaUsuario extends Object {
    private String correo;
    private boolean esPremium;

    public CuentaUsuario(String correo) {
        this.correo = correo;
        this.esPremium = false;
    }

    // 5. Operación para cambiar el estado (sin System.out.println adentro: buena práctica!)
    public void pasarAPremium() {
        this.esPremium = true;
    }

    public String obtenerResumen() {
        return correo + (esPremium ? " [PREMIUM]" : " [GRATIS]");
    }
}

// Uso:
// 2. Instancia concreta:
CuentaUsuario usuarioActivo = new CuentaUsuario("ana@uade.edu.ar");
usuarioActivo.pasarAPremium();

// 3. La nada (ausencia de instancia):
CuentaUsuario usuarioInexistente = null;`
          }
        ]
      },
      mnemonic: {
        acronym: "P.I.N.M.O. + Si-Sm-C-J (60-70-80/90)",
        title: "Los 5 esenciales y la cronología histórica",
        content: `<p><strong>P.I.N.M.O.</strong> para los 5 conceptos esenciales de todo lenguaje POO: <strong>P</strong>lantillas (clases), <strong>I</strong>nstancias (objetos), <strong>N</strong>ada (<code>null</code>), <strong>M</strong>odelo superior (<code>Object</code>), <strong>O</strong>peraciones (métodos).</p>
        <p><strong>Cronología 60-70-80/90 ("Si-Sm-C-J"):</strong> <strong>60</strong> <em>Si</em>mula (nace) → <strong>70</strong> <em>Sm</em>alltalk (evoluciona) → <strong>80/90</strong> <em>C</em>++ y <em>J</em>ava (explotan).</p>`
      },
      relations: [
        {
          targetId: "uva4-equals-hashcode",
          targetName: "Métodos equals() y hashCode() en Colecciones",
          targetUva: "UVA 4",
          type: "Herencia del Patrón Supremo",
          explanation: "Como toda clase hereda del modelo superior Object, todas heredan equals() y hashCode(). Por defecto comparan direcciones de memoria, por lo que en UVA 4 debemos sobrescribirlos (@Override) para usar objetos en HashSet o HashMap."
        },
        {
          targetId: "uva2-memoria-referencias",
          targetName: "Tipos de Referencia y Memoria Heap/Stack",
          targetUva: "UVA 2",
          type: "Materialización de 'La Nada'",
          explanation: "El concepto filosófico de 'la nada' se implementa en UVA 2 como una variable de referencia en el Stack que almacena null en lugar de una dirección válida del Heap."
        },
        {
          targetId: "uva5-excepciones",
          targetName: "NullPointerException (Unchecked Exception)",
          targetUva: "UVA 5",
          type: "Consecuencia en ejecución",
          explanation: "Si intentás enviarle un mensaje (invocar una operación) a 'la nada' (una referencia en null), la JVM interrumpe el flujo lanzando NullPointerException."
        },
        {
          targetId: "uva6-swing-mvc",
          targetName: "Patrón MVC y Controlador GRASP",
          targetUva: "UVA 3 y UVA 6",
          type: "Justificación de regla práctica",
          explanation: "La regla de UVA 1 de NO poner System.out.println dentro de los métodos de negocio anticipa Alta Cohesión/SRP (UVA 3) y la separación Modelo-Vista-Controlador (UVA 6): el modelo calcula y retorna datos; la Vista muestra."
        }
      ],
      glossary: [
        { term: "Clase Object", definition: "Clase raíz y patrón supremo en la jerarquía de Java (java.lang.Object) de la cual heredan directa o indirectamente todas las demás clases." },
        { term: "Referencia nula (null)", definition: "Representación en POO de 'la nada': indica que una variable de referencia no apunta actualmente a ninguna instancia en memoria." },
        { term: "Simula y Smalltalk", definition: "Lenguajes pioneros de la POO: Simula la originó en los años 60 y Smalltalk consolidó el paradigma puro de objetos y mensajes en los años 70." }
      ],
      quiz: [
        {
          q: "¿Cómo conecta la cátedra la filosofía presocrática y a Platón con la arquitectura de clases de Java?",
          a: "Los presocráticos concluyeron que todas 'las cosas son cosas' por compartir esa misma naturaleza, igual que todos los objetos en POO comparten ser instancias. Platón propuso que las cosas concretas derivan de moldes/patrones ideales jerárquicos: en Java esos moldes son las Clases, y en la cima de la jerarquía está el patrón supremo, la clase Object, de la que heredan todos."
        },
        {
          q: "Enumerá los 5 conceptos esenciales a los que refieren todos los lenguajes orientados a objetos.",
          a: "1) Plantillas o modelos (clases), 2) Instancias y objetos, 3) La nada (referencias nulas / ausencia de instancia), 4) Un modelo superior (Object en Java), y 5) Operaciones para cambiar el estado (métodos)."
        }
      ]
    },
    {
      id: "uva1-clases-objetos",
      code: "1.2",
      title: "Clase, Objeto, Atributos, Métodos, Mensajes, Eventos, Firmas y Contratos",
      tags: ["Clase vs Objeto", "Estado", "Comportamiento", "Mensaje", "Evento", "Firma", "Contrato"],
      highYield: true,
      story: {
        title: "El plano del arquitecto, las casas reales y el timbre de la puerta",
        content: `<p>Pensá en el plano azul de un departamento: en el plano podés leer que tendrá una puerta, un timbre y dos ambientes, pero <strong>no podés dormir adentro del plano</strong>. Ese plano es la <strong>Clase</strong> (el molde).</p>
        <p>Con ese único plano construís el <em>Depto 1A (de Ana)</em> y el <em>Depto 2B (de Carlos)</em>: ambos tienen la misma estructura, pero en el de Ana la luz está encendida y en el de Carlos está apagada. Esos departamentos reales son los <strong>Objetos</strong>, y cómo están sus luces o quién vive ahí es su <strong>Estado (Atributos)</strong>.</p>
        <p>Cuando el repartidor toca el timbre (un <strong>Evento</strong> externo) o le pide a Ana <em>"abrí la puerta"</em> (le envía un <strong>Mensaje</strong>), Ana ejecuta el procedimiento interno para girar la llave (el <strong>Método</strong>), respetando el <strong>Contrato</strong> del edificio y la <strong>Firma</strong> exacta del pedido.</p>`
      },
      technical: {
        content: `<p>Distinción formal de los ladrillos anatómicos del paradigma:</p>
        <ul>
          <li><strong>Clase (El Molde):</strong> Plantilla, modelo o <strong>tipo de dato personalizado</strong> que define los atributos (propiedades) y métodos (comportamientos) comunes a un conjunto de objetos. No ocupa espacio de instancia hasta que se crean objetos.</li>
          <li><strong>Objeto (La Instancia):</strong> Entidad concreta creada en tiempo de ejecución a partir de una clase, que encapsula <strong>estado</strong> (valores actuales de sus atributos), <strong>comportamiento</strong> (operaciones que puede realizar) e <strong>identidad</strong> propia en memoria.</li>
          <li><strong>Atributos (Datos / Estado):</strong> Variables definidas dentro de la clase que representan las características o estado de cada objeto (ej. en <code>Usuario</code>: <em>Nombres, Apellidos, Correo, Contraseña, Premium</em>; en <code>Perro</code>: <em>Nombre, Raza, Altura</em>).</li>
          <li><strong>Métodos y Comportamiento:</strong> Los <em>métodos</em> son funciones o procedimientos dentro de la clase que operan sobre los atributos (ej. en <code>Perro</code>: <code>comer()</code>, <code>dormir()</code>, <code>ladrar()</code>). El <em>comportamiento</em> es el conjunto total de acciones y reacciones que un objeto puede exhibir según sus métodos.</li>
        </ul>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Concepto</th><th>Qué es exactamente</th><th>Ejemplo concreto (UADE Connect)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Mensaje</strong></td><td>Petición de acción que un objeto emisor envía a un receptor para que ejecute una operación (qué hacer, sin saber cómo).</td><td><code>persona1.saludar()</code> (invocación al receptor <code>persona1</code>)</td></tr>
              <tr><td><strong>Método</strong></td><td>Implementación interna del código que el objeto receptor ejecuta al recibir el mensaje.</td><td><code>public void saludar() { ... }</code> definido dentro de <code>Persona</code></td></tr>
              <tr><td><strong>Evento</strong></td><td>Notificación emitida cuando ocurre un cambio de estado o acción externa asíncrona.</td><td>Hacer clic en un botón gráfico <em>"Saludar"</em> o vencer un temporizador</td></tr>
              <tr><td><strong>Firma (Signature)</strong></td><td>Especificación formal del encabezado de un método (nombre + tipos y orden de parámetros; y retorno en la interfaz pública).</td><td><code>celebrarCumpleanos(double costoRegalo)</code></td></tr>
              <tr><td><strong>Contrato de Clase</strong></td><td>Acuerdo formal que estipula <strong>precondiciones</strong> (qué tipos/valores válidos espera recibir) y <strong>garantías/postcondiciones</strong> de funcionamiento.</td><td>Al instanciar <code>Persona(nombre, edad, altura)</code> exige <code>edad &gt;= 0</code> y garantiza un objeto consistente.</td></tr>
            </tbody>
          </table>
        </div>`
      },
      examTrap: `<p><strong>Mensaje ≠ Método:</strong> En el final suelen preguntar <em>"¿Es lo mismo un mensaje que un método?"</em>. <strong>NO.</strong> El <strong>mensaje</strong> es el pedido que viaja del emisor al receptor (ej. <code>animal.hablar()</code>); el <strong>método</strong> es el bloque de código específico que el receptor ejecuta para responderlo. ¡Gracias a que mensaje y método están separados existe el <strong>Polimorfismo</strong> (mismo mensaje, distintos métodos ejecutados según el objeto receptor)!</p>`,
      example: {
        title: "Clase Persona e instancias Ana y Carlos (Java + equivalente Python de UADE Connect)",
        explanation: "La cátedra presenta este ejemplo en Python en la ampliación UADE Connect y exige codificarlo en Java en las prácticas. Mirá ambos para dominar las dos notaciones del material:",
        blocks: [
          {
            lang: "Java",
            label: "Versión Java (Estándar de entregas y examen práctico)",
            code: `public class Persona {
    // Atributos (representan el estado de cada instancia)
    private String nombre;
    private int edad;
    private double altura;

    // Constructor (precondición del contrato: nombre String, edad int, altura double)
    public Persona(String nombre, int edad, double altura) {
        this.nombre = nombre;
        this.edad = edad;
        this.altura = altura;
    }

    // Firma: saludar() -> String | Método que implementa el comportamiento
    public String saludar() {
        return "Hola, me llamo " + this.nombre + " y tengo " + this.edad + " años.";
    }

    // Firma con parámetro: celebrarCumpleanos(double costoRegalo)
    public void celebrarCumpleanos(double costoRegalo) {
        this.edad++;
    }
}

// Instanciación de Objetos reales y envío de Mensajes:
Persona persona1 = new Persona("Ana", 25, 1.65);
Persona persona2 = new Persona("Carlos", 40, 1.80);
System.out.println(persona1.saludar()); // Mensaje enviado a persona1`
          },
          {
            lang: "Python",
            label: "Versión Python exacta vista en UADE Connect (UVA 1.6)",
            code: `class Persona:
    def __init__(self, nombre, edad, altura):
        self.nombre = nombre  # Atributo
        self.edad = edad      # Atributo
        self.altura = altura  # Atributo

    def saludar(self):
        print(f"Hola, me llamo {self.nombre} y tengo {self.edad} años.")

persona1 = Persona("Ana", 25, 1.65)
persona2 = Persona("Carlos", 40, 1.80)
persona1.saludar()  # Mensaje -> Hola, me llamo Ana y tengo 25 años.`
          }
        ]
      },
      mnemonic: {
        acronym: "E.C.I. + Me-Mé-Ev",
        title: "Qué tiene todo Objeto (ECI) y la tríada de interacción (Me-Mé-Ev)",
        content: `<p>Todo objeto vivo tiene <strong>E.C.I.</strong>: <strong>E</strong>stado (atributos), <strong>C</strong>omportamiento (métodos) e <strong>I</strong>dentidad (dirección única en memoria).</p>
        <p>Tríada <strong>Me-Mé-Ev</strong>: <strong>Me</strong>nsaje = <em>lo que te pido</em>; <strong>Mé</strong>todo = <em>cómo lo hacés vos adentro</em>; <strong>Ev</strong>ento = <em>el chispazo que avisa que pasó algo</em>.</p>`
      },
      relations: [
        {
          targetId: "uva3-sobrecarga-sobrescritura",
          targetName: "Sobrecarga y Sobrescritura de Métodos",
          targetUva: "UVA 3",
          type: "Uso directo de la Firma",
          explanation: "La Firma del método (UVA 1) es la llave de toda la UVA 3: cambiar los parámetros de la firma en la misma clase es Sobrecarga (Overloading); mantener exactamente la misma firma en una subclase es Sobrescritura (@Override)."
        },
        {
          targetId: "uva3-solid",
          targetName: "Principio de Sustitución de Liskov (LSP) e Interfaces",
          targetUva: "UVA 3",
          type: "Cumplimiento del Contrato",
          explanation: "El Contrato de clase visto en UVA 1 es la base de Liskov (la 'L' de SOLID): una subclase nunca puede romper el contrato (precondiciones y garantías) prometido por su superclase o interfaz."
        },
        {
          targetId: "uva6-swing-mvc",
          targetName: "Manejo de Eventos en Java Swing y Controlador MVC",
          targetUva: "UVA 6",
          type: "Aplicación práctica de Eventos",
          explanation: "El concepto de Evento de UVA 1 (clic en botón 'Saludar') cobra vida en UVA 6 cuando un JButton emite un evento capturado por el Controlador en la arquitectura MVC."
        },
        {
          targetId: "uva2-memoria-referencias",
          targetName: "Instanciación en Heap y Referencias en Stack",
          targetUva: "UVA 2",
          type: "Representación física en RAM",
          explanation: "La Clase cargada vive en el área Class de la JVM, mientras que cada Objeto instanciado con new vive con sus propios atributos en el Heap."
        }
      ],
      glossary: [
        { term: "Instanciar", definition: "Acción de crear un objeto concreto en memoria (mediante new en Java) a partir de la plantilla de una clase." },
        { term: "Firma (Signature)", definition: "Identificador formal de un método compuesto por su nombre y la secuencia ordenada de tipos de sus parámetros." },
        { term: "Contrato de Clase", definition: "Compromiso formal sobre qué entradas válidas exige una clase (precondiciones) y qué resultados o estado válido garantiza (postcondiciones)." }
      ],
      quiz: [
        {
          q: "¿Cuál es la diferencia entre Mensaje, Método y Evento?",
          a: "El Mensaje es la solicitud enviada a un objeto para pedirle una acción (ej. p1.saludar()); el Método es el código interno de la clase que implementa cómo realizar esa acción; y el Evento es una notificación disparada cuando ocurre un cambio de estado o estímulo externo (como un clic del usuario)."
        },
        {
          q: "¿Qué es una Firma y qué es un Contrato de clase?",
          a: "La firma es la especificación sintáctica del método (nombre y tipos/orden de parámetros). El contrato es el acuerdo semántico más amplio que fija las precondiciones que el llamador debe respetar y las garantías de funcionamiento que la clase promete cumplir."
        }
      ]
    },
    {
      id: "uva1-pilares-ocultamiento",
      code: "1.3",
      title: "Abstracción, Encapsulamiento y Ocultamiento (¡Distinción Clave!)",
      tags: ["Abstracción", "Encapsulamiento", "Wirfs-Brock", "Ocultamiento", "Getters y Setters", "Guardia de Seguridad"],
      highYield: true,
      story: {
        title: "La cápsula de medicamento y el guardia del banco",
        content: `<p>Supongamos que tenés que programar a un <strong>Perro</strong> para una veterinaria frente a programarlo para un videojuego de carreras. Para la veterinaria te importan sus vacunas y peso; para el juego te importa su velocidad, y descartás si le gusta el pollo. Ese filtro mental para quedarte <em>solo con lo esencial según el problema</em> es la <strong>Abstracción</strong>.</p>
        <p>Ahora tomás esos datos del perro y las acciones que operan sobre ellos y los metés juntos adentro de un mismo frasco o cápsula de gelatina: eso —meter datos y operaciones bajo el mismo techo— es el <strong>Encapsulamiento</strong>.</p>
        <p>Pero ojo: ¡si la cápsula es transparente y cualquiera puede abrirla con la mano y ponerle <code>edad = -50</code>, el objeto se rompe! Entonces cerrás los datos bajo llave (<code>private</code>) y ponés un <strong>Guardia de Seguridad</strong> en la puerta (métodos públicos / Getters y Setters): nadie toca el dato directo; todo visitante le pide permiso al guardia. Ese guardia es el <strong>Ocultamiento</strong>.</p>`
      },
      technical: {
        content: `<p>En UADE se evalúa con precisión quirúrgica que <strong>NO confundas Encapsulamiento con Ocultamiento</strong>. Son complementarios, pero no idénticos:</p>
        <ul>
          <li><strong>1. Abstracción:</strong> Proceso mental e intelectual de obtener un <strong>modelo simplificado de la realidad</strong>, aislando las características fundamentales y esenciales de un objeto <em>en función del dominio/problema a resolver</em> y omitiendo los detalles irrelevantes.</li>
          <li><strong>2. Encapsulamiento (Agrupación en cápsula):</strong> La cátedra cita textualmente a <strong>Rebecca Wirfs-Brock (1990)</strong>:
            <div class="quote-callout">"Se trata de poner en una misma entidad, o 'cápsula', los datos y las operaciones posibles sobre esos datos."</div>
            Es decir: reunir estado (atributos) y comportamiento (métodos que manipulan ese estado) dentro de una misma unidad cohesiva (la clase/objeto), a diferencia de la programación estructurada donde datos y funciones andaban sueltos por separado.
          </li>
          <li><strong>3. Ocultamiento (Information Hiding / Protección de acceso):</strong> Mecanismo controlado para acceder a los atributos internos con el fin de <strong>proteger el estado del objeto frente a modificaciones externas directas</strong>.
            <ul>
              <li><strong>Analogía oficial de cátedra:</strong> Un <em>guardia de seguridad</em> que custodia una propiedad privada (los atributos internos) ante cualquier solicitante externo.</li>
              <li><strong>Implementación en Java:</strong> Declarar los atributos como <code>private</code> (o <code>protected</code> en jerarquías controladas) y exponer únicamente operaciones autorizadas de negocio (ej. <code>cumplirAnios()</code>) o <strong>Getters</strong> (recuperar/leer valor) y <strong>Setters</strong> (asignar/modificar validando reglas). En Python se aplica con doble guion bajo (<code>self.__edad</code>, <em>name mangling</em>).</li>
            </ul>
          </li>
        </ul>`
      },
      examTrap: `<p><strong>PREGUNTA ESTRELLA DE FINAL:</strong> <em>"Definime Encapsulamiento y Ocultamiento, ¿son lo mismo?"</em><br>
      Respuesta de 10: <strong>No son lo mismo.</strong> Según Rebecca Wirfs-Brock (1990), <strong>encapsular</strong> es <em>agrupar</em> en una misma cápsula los datos y las operaciones que actúan sobre ellos; mientras que <strong>ocultar</strong> es <em>restringir la visibilidad</em> del estado interno (con <code>private</code>) para que el exterior no lo modifique directamente sino a través de una interfaz controlada (getters, setters o métodos de negocio). Podrías tener una clase con todos sus atributos <code>public</code>: estaría <em>encapsulada</em> (datos y métodos juntos), pero <strong>NO tendría ocultamiento</strong>.</p>`,
      example: {
        title: "Encapsulamiento + Ocultamiento con Guardia de Estado",
        explanation: "Fijate cómo el atributo <code>saldo</code> o <code>edad</code> está oculto (<code>private</code>) y el objeto protege su invariante impidiendo estados inválidos desde afuera:",
        blocks: [
          {
            lang: "Java",
            label: "Java: Cápsula (Encapsulamiento) + private y validación (Ocultamiento)",
            code: `public class PersonaProtegida {
    // OCULTAMIENTO: atributos privados custodiados frente a acceso externo directo
    private String nombre;
    private int edad;

    // ENCAPSULAMIENTO: datos y operaciones viven juntos en la misma entidad
    public PersonaProtegida(String nombre, int edadInicial) {
        this.nombre = nombre;
        setEdad(edadInicial); // Pasa por el guardia incluso al construir
    }

    // Getter: lectura controlada
    public int getEdad() {
        return this.edad;
    }

    // Setter / Guardia: impide corromper el estado con edades negativas
    public void setEdad(int nuevaEdad) {
        if (nuevaEdad < 0) {
            throw new IllegalArgumentException("La edad no puede ser negativa.");
        }
        this.edad = nuevaEdad;
    }

    // Mejor aún: método de negocio semántico autorizado
    public void cumplirAnios() {
        this.edad++;
    }
}`
          },
          {
            lang: "Python",
            label: "Python (UADE Connect): Ocultamiento con doble guion bajo (__edad)",
            code: `class Persona:
    def __init__(self, nombre, edad):
        self.nombre = nombre
        self.__edad = edad  # Doble guion bajo: atributo oculto (privado)

    def cumplir_anos(self): # Único canal autorizado para mutar __edad
        self.__edad += 1

    def obtener_edad(self):
        return self.__edad`
          }
        ]
      },
      mnemonic: {
        acronym: "A.E.O. = Filtro · Frasco · Guardia",
        title: "Diferenciá los 3 conceptos en 3 segundos",
        content: `<p><strong>A</strong>bstracción = el <strong>Filtro</strong> (me quedo con lo esencial para mi problema).<br>
        <strong>E</strong>ncapsulamiento = el <strong>Frasco</strong> (Wirfs-Brock: meto datos + métodos juntos en una cápsula).<br>
        <strong>O</strong>cultamiento = el <strong>Guardia</strong> (<code>private</code> + getters/setters que cuidan la puerta del frasco).</p>`
      },
      relations: [
        {
          targetId: "uva1-cohesion-acoplamiento",
          targetName: "Alta Cohesión y Bajo Acoplamiento",
          targetUva: "UVA 1 y UVA 3",
          type: "Efecto directo de diseño",
          explanation: "El Encapsulamiento promueve la Alta Cohesión (juntar datos con los métodos afines que los usan), mientras que el Ocultamiento logra Bajo Acoplamiento (las otras clases dependen solo de la firma pública, no de cómo guardás los atributos por dentro)."
        },
        {
          targetId: "uva1-uml",
          targetName: "Visibilidad en Diagrama de Clases UML (-, +, #)",
          targetUva: "UVA 1",
          type: "Notación visual",
          explanation: "En UML el ocultamiento se expresa con signos delante de cada miembro: '-' (private, oculto), '#' (protected, visible a subclases) y '+' (public, interfaz visible)."
        },
        {
          targetId: "uva2-palabras-flujo",
          targetName: "Palabras Reservadas Modificadoras de Acceso",
          targetUva: "UVA 2",
          type: "Sintaxis en Java",
          explanation: "Java implementa el ocultamiento a nivel de compilador y JVM mediante las palabras reservadas private, protected y public."
        },
        {
          targetId: "uva3-grasp",
          targetName: "GRASP: Experto en Información + SOLID: OCP y SRP",
          targetUva: "UVA 3",
          type: "Principios de diseño",
          explanation: "Experto en Información asigna el cálculo a la clase que ya tiene los datos ocultos (en vez de sacar todo con getters). Además, ocultar detalles internos permite extender o cambiar la implementación interna sin romper clientes (Open/Closed)."
        },
        {
          targetId: "uva5-excepciones",
          targetName: "Lanzamiento de Excepciones (throw IllegalArgumentException)",
          targetUva: "UVA 5",
          type: "Defensa activa del guardia",
          explanation: "¿Qué hace el guardia (setter/constructor) cuando le pasan un dato inválido como balance < 0? En lugar de imprimir en consola, lanza throw new IllegalArgumentException(...) (visto en UVA 5.1) para impedir que el estado oculto quede corrupto."
        },
        {
          targetId: "uva6-hilos",
          targetName: "Sincronización (synchronized) y Race Conditions",
          targetUva: "UVA 6",
          type: "Seguridad en concurrencia",
          explanation: "En programas multihilo (UVA 6), si un atributo fuera público sería imposible evitar condiciones de carrera. Al estar oculto (private) y accederse solo por métodos synchronized, se garantiza consistencia de datos."
        }
      ],
      glossary: [
        { term: "Abstracción", definition: "Proceso de aislar las propiedades y comportamientos esenciales de una entidad para el dominio del problema, ignorando lo irrelevante." },
        { term: "Encapsulamiento", definition: "Reunir dentro de una misma entidad o cápsula los datos (atributos) y las operaciones sobre esos datos (métodos) — R. Wirfs-Brock (1990)." },
        { term: "Ocultamiento", definition: "Restricción del acceso directo al estado interno de un objeto (mediante private) exponiendo solo operaciones controladas (getters/setters/métodos)." },
        { term: "Getter y Setter", definition: "Métodos de acceso controlado: el Getter consulta/retorna el valor de un atributo oculto y el Setter lo modifica validando reglas de negocio." }
      ],
      quiz: [
        {
          q: "El profesor te dice en la mesa: 'Hablame de Ocultamiento y decime con qué otros temas de TODA la materia se relaciona'. ¿Qué respondés?",
          a: "1) Definición: protege el estado interno frente a modificaciones externas directas (guardia de seguridad: private + métodos controlados/getters/setters), diferenciándose del Encapsulamiento que es agrupar datos y métodos en una cápsula (Wirfs-Brock). 2) Relaciones: en UVA 1 se modela en UML con '-', '#' y '+' y reduce el Acoplamiento protegiendo el Contrato de clase; en UVA 2 se escribe con las palabras reservadas private/protected/public; en UVA 3 habilita el patrón GRASP Experto en Información (quien guarda el dato oculto hace la operación) y respeta Liskov/OCP; en UVA 5 los setters defienden el estado lanzando throw new IllegalArgumentException ante entradas inválidas; y en UVA 6 permite sincronizar con synchronized el acceso concurrente a atributos compartidos."
        }
      ]
    },
    {
      id: "uva1-herencia-polimorfismo",
      code: "1.4",
      title: "Herencia (Simple vs. Compuesta) y Polimorfismo",
      tags: ["Herencia", "Superclase", "Subclase", "Herencia Múltiple", "Interfaces", "Polimorfismo", "Minecraft Pico"],
      highYield: true,
      story: {
        title: "Los Picos de Minecraft y el coro de animales",
        content: `<p>En <strong>Minecraft</strong> existen el <em>Pico de madera</em>, el <em>Pico de piedra</em>, el <em>Pico de hierro</em> y el <em>Pico de diamante</em>. ¿Te imaginarías copiar y pegar en cada uno que tiene durabilidad, textura, encantamientos y que sabe <code>picar()</code> y <code>romperse()</code>? Sería una pesadilla. En vez de repetir, creás el molde padre <strong><code>Pico</code> (Superclase)</strong> y hacés que los cuatro picos <strong>hereden</strong> todo eso automáticamente y solo ajusten su material o velocidad. Eso es <strong>Herencia</strong>.</p>
        <p>Ahora ponés en fila a un <code>Perro</code>, un <code>Gato</code> y una <code>Vaca</code> (todos hijos de <code>Animal</code>) y les gritás exactamente la misma orden a los tres: <strong><code>hablar()</code></strong>. Aunque el mensaje es idéntico, el perro dice <em>"Woof!"</em>, el gato <em>"Meow!"</em> y la vaca <em>"Moo!"</em>. Una misma orden, múltiples formas únicas de responder: eso es <strong>Polimorfismo</strong> (del griego <em>poli</em> = muchas, <em>morfo</em> = formas).</p>`
      },
      technical: {
        content: `<p><strong>1. Herencia (Relación jerárquica "es-un"):</strong> Principio de reutilización y especialización que permite a una <strong>subclase</strong> (clase derivada/hija) adquirir atributos y métodos de una <strong>superclase</strong> (clase base/padre), respetando los modificadores de acceso (usa <code>extends</code> y <code>super</code> en Java).</p>
        <ul>
          <li><strong>Ejemplo cátedra 1 (Minecraft):</strong> Superclase <code>Pico</code> (atributos: <code>id</code>, <code>material</code>, <code>durabilidad</code>, <code>textura</code>, <code>mineralesRompibles[]</code>, <code>encantamientos[]</code>; métodos: <code>picar()</code>, <code>romperse()</code>) → Subclases: <code>PicoDiamante</code>, <code>PicoHierro</code>, <code>PicoPiedra</code>, <code>PicoMadera</code>.</li>
          <li><strong>Ejemplo cátedra 2 (Empresa):</strong> Superclase <code>Persona</code> → Subclase <code>Empleado</code> (reutiliza <code>super(nombre, edad, altura)</code> y agrega <code>sueldo</code>, <code>puesto</code>, <code>trabajar()</code>).</li>
        </ul>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Tipo de Herencia</th><th>Definición</th><th>Soporte en Java</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Herencia Simple</strong></td>
                <td>Una subclase deriva de <strong>una única</strong> superclase directa.</td>
                <td><strong>Soportada directamente</strong> entre clases mediante <code>class Hija extends Padre</code>.</td>
              </tr>
              <tr>
                <td><strong>Herencia Compuesta (Múltiple)</strong></td>
                <td>Una subclase hereda simultáneamente de <strong>dos o más</strong> superclases.</td>
                <td><strong>PROHIBIDA entre clases en Java</strong> para evitar ambigüedades (Problema del Diamante), pero <strong>simulada implementando múltiples interfaces</strong> (<code>implements A, B</code>).</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>2. Polimorfismo:</strong> Posibilidad de que <strong>diferentes objetos respondan de manera única y específica a las mismas operaciones o mensajes</strong>. Ejemplos de cátedra: <code>Animal.speak()</code> → <code>Dog</code> (<em>"Woof!"</em>), <code>Cat</code> (<em>"Meow!"</em>), <code>Cow</code> (<em>"Moo!"</em>); y <code>saludar()</code> casual en <code>Persona</code> frente a profesional en <code>Empleado</code>.</p>`
      },
      examTrap: `<p><strong>Trampa clásica sobre Herencia Compuesta en Java:</strong> Si en un verdadero/falso o en el oral te preguntan <em>"¿Java permite herencia múltiple/compuesta?"</em>, tenés que matizar con precisión: <strong>Java NO permite herencia múltiple de implementación (entre clases, solo podés hacer <code>extends</code> de UNA clase)</strong> para evitar ambigüedad si dos padres tienen el mismo método; pero <strong>SÍ la simula a nivel de tipos/contratos permitiendo implementar múltiples interfaces</strong> (<code>implements Volador, Nadador</code>).</p>`,
      example: {
        title: "Herencia Simple, Simulación de Compuesta con Interfaces y Polimorfismo en Java",
        explanation: "Unimos en un código limpio la jerarquía Empleado extends Persona y el despacho polimórfico de saludar():",
        blocks: [
          {
            lang: "Java",
            label: "Herencia (extends + super), Interfaces múltiples (implements) y Polimorfismo",
            code: `public interface Capacitable {
    void realizarCurso(String tema);
}

public interface Evaluable {
    int obtenerPuntajeDesempenio();
}

// Superclase
public class Persona {
    protected String nombre;
    protected int edad;

    public Persona(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    public String saludar() {
        return "Hola, soy " + nombre + " (saludo casual).";
    }
}

// Subclase: Herencia SIMPLE de clase (extends Persona) + simulación de COMPUESTA (2 interfaces)
public class Empleado extends Persona implements Capacitable, Evaluable {
    private double sueldo;

    public Empleado(String nombre, int edad, double sueldo) {
        super(nombre, edad); // Reutiliza constructor de la superclase
        this.sueldo = sueldo;
    }

    @Override
    public String saludar() { // POLIMORFISMO por sobrescritura
        return "Buenos días, soy el empleado " + nombre + " (saludo profesional).";
    }

    @Override
    public void realizarCurso(String tema) { /* ... */ }

    @Override
    public int obtenerPuntajeDesempenio() { return 95; }
}

// Uso polimórfico: mismo mensaje saludar(), distinta respuesta según la instancia real!
Persona[] personas = { new Persona("Ana", 25), new Empleado("Carlos", 40, 850000) };
for (Persona p : personas) {
    System.out.println(p.saludar());
}`
          }
        ]
      },
      mnemonic: {
        acronym: "1 Padre de Sangre, N Títulos (extends 1, implements N)",
        title: "Regla de oro de Herencia y Polimorfismo en Java",
        content: `<p>En Java tenés <strong>1 solo padre de sangre</strong> (<code>extends UnaClase</code> → herencia simple) pero podés sacar <strong>infinitos títulos habilitantes</strong> (<code>implements Interfaz1, Interfaz2</code> → simula herencia compuesta).<br>
        Y <strong>Polimorfismo = "1 Mensaje, N Respuestas"</strong> (evita los <code>if/switch</code> preguntando qué tipo es cada objeto).</p>`
      },
      relations: [
        {
          targetId: "uva3-sobrecarga-sobrescritura",
          targetName: "Sobrecarga (Compilación) vs. Sobrescritura @Override (Ejecución)",
          targetUva: "UVA 3",
          type: "Mecanismos técnicos del Polimorfismo",
          explanation: "En UVA 3 se desglosan las dos caras técnicas: polimorfismo estático/ad-hoc mediante Sobrecarga (misma clase, distinta firma) y polimorfismo dinámico real mediante Herencia + Sobrescritura (@Override, misma firma)."
        },
        {
          targetId: "uva3-grasp",
          targetName: "Patrón GRASP Polimorfismo + Principios SOLID (OCP, LSP, ISP, DIP)",
          targetUva: "UVA 3",
          type: "Arquitectura limpia",
          explanation: "GRASP Polimorfismo reemplaza bloques if/else o switch según tipo por llamadas polimórficas. En SOLID: OCP extiende con nuevas subclases sin tocar código viejo, LSP exige que toda subclase pueda sustituir a su padre sin romper nada, e ISP/DIP se apoyan en interfaces."
        },
        {
          targetId: "uva4-colecciones",
          targetName: "Jerarquía de Interfaces Collection, List y Set",
          targetUva: "UVA 4",
          type: "Aplicación real en la API de Java",
          explanation: "Programar contra la interfaz List<Persona> lista = new ArrayList<>() usa polimorfismo puro: podés cambiar ArrayList por LinkedList sin romper el resto del programa."
        },
        {
          targetId: "uva6-hilos",
          targetName: "Thread (extends) vs. Runnable (implements)",
          targetUva: "UVA 6",
          type: "Decisión de diseño por Herencia Simple",
          explanation: "¿Por qué en UVA 6 suele preferirse implements Runnable antes que extends Thread? ¡Justamente porque Java solo tiene herencia simple! Si gastás tu único extends en Thread, tu clase ya no puede heredar de ninguna otra superclase del dominio."
        }
      ],
      glossary: [
        { term: "Superclase y Subclase", definition: "La superclase (padre/base) define atributos y métodos generales; la subclase (hija/derivada) los hereda y especializa o amplía." },
        { term: "Herencia Simple vs. Compuesta", definition: "En la simple se hereda de una sola clase padre; en la compuesta (múltiple) de dos o más padres simultáneamente." },
        { term: "Polimorfismo", definition: "Capacidad de objetos de distintas clases de responder cada uno a su manera ante exactamente el mismo mensaje." }
      ],
      quiz: [
        {
          q: "¿Por qué conviene crear hilos con 'implements Runnable' en vez de 'extends Thread' y cómo se conecta eso con UVA 1?",
          a: "Se conecta directamente con que Java adopta Herencia Simple para las clases: solo podés usar 'extends' con una única superclase. Si una clase hace 'extends Thread', pierde la posibilidad de heredar de otra clase de negocio; en cambio, 'implements Runnable' usa interfaces (el mecanismo con el que Java simula herencia compuesta) dejando libre la herencia de clase."
        }
      ]
    },
    {
      id: "uva1-cohesion-acoplamiento",
      code: "1.5",
      title: "Calidad de Diseño: Cohesión y Acoplamiento (El Cuadrante de Diseño)",
      tags: ["Alta Cohesión", "Bajo Acoplamiento", "Bueno™", "Malo™", "Métricas de Diseño"],
      highYield: true,
      story: {
        title: "La brigada de cocina profesional vs. el hombre-orquesta atado con sogas",
        content: `<p>Imaginá dos restaurantes. En el primero hay un pastelero dedicado 100% a postres, un parrillero dedicado 100% a carnes y se comunican solo pasándose comandas cortitas por una ventanilla. Cada uno tiene tareas súper enfocadas (<strong>Alta Cohesión</strong>) y si mañana cambiás al pastelero, el parrillero sigue trabajando sin enterarse (<strong>Bajo Acoplamiento</strong>). Ese restaurante funciona como un reloj suizo: <strong>Bueno™</strong>.</p>
        <p>En el segundo restaurante, una misma persona cobra en caja, limpia los baños, fríe papas y encima tiene los tobillos atados con una soga a los otros empleados: si uno tropieza, caen todos al piso. Hace mil cosas que no tienen nada que ver entre sí (<strong>Baja Cohesión</strong>) y depende de cómo respira el de al lado (<strong>Alto Acoplamiento</strong>). Ese diseño es un desastre inmanejable: <strong>Malo™</strong>.</p>`
      },
      technical: {
        content: `<p>La calidad arquitectónica de cualquier diseño orientado a objetos (y criterio central de corrección del TPO y del examen final) se mide con dos métricas complementarias:</p>
        <ul>
          <li><strong>Cohesión (Métrica INTRA-clase — hacia adentro):</strong> Grado de coherencia, enfoque y afinidad de las responsabilidades internas <em>dentro de una misma clase</em>. Una clase altamente cohesiva hace una cosa bien definida y todos sus métodos trabajan en torno a ella.</li>
          <li><strong>Acoplamiento (Métrica INTER-clases — hacia afuera):</strong> Nivel de dependencia, conocimiento interno e interconexión <em>entre distintas clases</em>. Un acoplamiento alto provoca que modificar una clase obligue a modificar muchas otras en cascada.</li>
        </ul>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Cohesión</th><th>Acoplamiento</th><th>Valoración de Cátedra</th><th>Diagnóstico arquitectónico</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Alta cohesión</strong></td>
                <td><strong>Bajo acoplamiento</strong></td>
                <td><strong>Bueno™</strong></td>
                <td>Diseño óptimo buscado: clases enfocadas, fáciles de mantener, probar y reutilizar.</td>
              </tr>
              <tr>
                <td><strong>Baja cohesión</strong></td>
                <td><strong>Alto acoplamiento</strong></td>
                <td><strong>Malo™</strong></td>
                <td>Diseño deficiente a evitar ("Clase Dios" / código espagueti frágil al cambio).</td>
              </tr>
              <tr>
                <td><strong>Alta cohesión</strong></td>
                <td><strong>Alto acoplamiento</strong></td>
                <td><strong>¿?</strong></td>
                <td>Clases bien enfocadas pero demasiado atadas entre sí: requiere revisar dependencias (ej. desacoplar con interfaces / DIP).</td>
              </tr>
              <tr>
                <td><strong>Baja cohesión</strong></td>
                <td><strong>Bajo acoplamiento</strong></td>
                <td><strong>¿?</strong></td>
                <td>Pocas dependencias externas pero la clase mezcla responsabilidades dispares: requiere dividir responsabilidades (SRP / Fabricación Pura).</td>
              </tr>
            </tbody>
          </table>
        </div>`
      },
      examTrap: `<p><strong>No las cruces al definirlas:</strong> Un error frecuente bajo nervios es decir "cohesión entre dos clases". ¡Falso! <strong>Cohesión es ADENTRO de UNA clase</strong> (qué tan relacionadas están sus propias tareas); <strong>Acoplamiento es ENTRE distintas clases</strong> (qué tanto depende A de B). Y recordá: querés la cohesión <strong>ALTA</strong> y el acoplamiento <strong>BAJO</strong> (nunca "cero acoplamiento", porque si fuera cero los objetos no podrían enviarse mensajes entre sí).</p>`,
      example: {
        title: "De Baja Cohesión + Alto Acoplamiento (Malo™) a Alta Cohesión + Bajo Acoplamiento (Bueno™)",
        explanation: "Mirá cómo una clase 'Pedido' que hace de todo y se ata a un archivo físico concreto viola ambas métricas, y cómo se corrige:",
        blocks: [
          {
            lang: "Java",
            label: "Comparación directa: Malo™ vs. Bueno™",
            code: `// ❌ DISEÑO MALO™: Baja cohesión (calcula total + formatea HTML + guarda en TXT)
// y Alto acoplamiento (atado directamente a FileWriter e impresora de consola)
public class PedidoMalo {
    public double total;
    public void procesarTodo() throws java.io.IOException {
        java.io.FileWriter fw = new java.io.FileWriter("pedidos.txt"); // Acoplamiento rígido
        fw.write("Total: " + total);
        fw.close();
        System.out.println("<h1>Pedido guardado</h1>"); // Mezcla UI + Persistencia + Negocio
    }
}

// ✅ DISEÑO BUENO™: Alta cohesión (Pedido solo gestiona ítems y total del negocio)
// y Bajo acoplamiento (la persistencia se abstrae detrás de una interfaz Repositorio)
public interface IRepositorioPedido {
    void guardar(PedidoBueno pedido);
}

public class PedidoBueno {
    private double subtotal;
    private double porcentajeImpuesto;

    public PedidoBueno(double subtotal, double porcentajeImpuesto) {
        this.subtotal = subtotal;
        this.porcentajeImpuesto = porcentajeImpuesto;
    }

    public double calcularTotal() {
        return subtotal * (1 + porcentajeImpuesto);
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "CO-ADENTRO ↑ · ACO-AFUERA ↓",
        title: "Cohesión adentro alta, Acoplamiento afuera bajo",
        content: `<p><strong>CO</strong>hesión = <strong>CO</strong>herencia interna (adentro de mi casa todo ordenado → <strong>ALTA ↑</strong>).<br>
        <strong>ACO</strong>plamiento = <strong>ACO</strong>rdonado al vecino (cadenas hacia otras clases → <strong>BAJO ↓</strong>).</p>`
      },
      relations: [
        {
          targetId: "uva3-grasp",
          targetName: "Patrones GRASP (Alta Cohesión, Bajo Acoplamiento, Experto y Fabricación Pura)",
          targetUva: "UVA 3",
          type: "Evolución directa en patrones",
          explanation: "En UVA 3 estas dos métricas reaparecen como patrones evaluativos GRASP. Cuando darle una responsabilidad de guardado en disco a una clase del dominio arruinaría su Alta Cohesión, inventamos una clase artificial (ej. RepositorioArchivo) aplicando GRASP Fabricación Pura."
        },
        {
          targetId: "uva3-solid",
          targetName: "Principios SOLID (especialmente SRP y DIP)",
          targetUva: "UVA 3",
          type: "Reglas concretas para lograrlo",
          explanation: "SRP ('una sola razón para cambiar') es la receta directa para lograr Alta Cohesión; DIP ('depender de abstracciones/interfaces, no de concretos') es la receta directa para lograr Bajo Acoplamiento."
        },
        {
          targetId: "uva1-relaciones-objetos",
          targetName: "Direccionalidad Unidireccional vs. Bidireccional",
          targetUva: "UVA 1",
          type: "Impacto de las relaciones",
          explanation: "Una relación unidireccional (A conoce a B, pero B ignora a A) genera menor acoplamiento que una bidireccional (donde ambas clases quedan acopladas mutuamente)."
        }
      ],
      glossary: [
        { term: "Cohesión", definition: "Grado de afinidad y coherencia funcional de las responsabilidades dentro de una misma clase (se busca Alta)." },
        { term: "Acoplamiento", definition: "Nivel de interdependencia entre distintas clases; mide cuánto impacta en otras clases un cambio interno (se busca Bajo)." }
      ],
      quiz: [
        {
          q: "En el cuadrante de diseño de la cátedra, ¿qué pasa si tenés Alta Cohesión pero Alto Acoplamiento, o Baja Cohesión y Bajo Acoplamiento?",
          a: "Ambos casos quedan marcados como '¿?' (diseños dudosos a revisar): Alta Cohesión + Alto Acoplamiento exige revisar y cortar dependencias excesivas entre clases (por ejemplo introduciendo interfaces/DIP); Baja Cohesión + Bajo Acoplamiento exige revisar y separar responsabilidades internas mezcladas dentro de la clase (aplicando SRP o Fabricación Pura)."
        }
      ]
    },
    {
      id: "uva1-uml",
      code: "1.6",
      title: "UML 2.5 Completo: Historia, Taxonomía (14 Diagramas) y los 3 Más Usados",
      tags: ["UML 2.5", "Booch Rumbaugh Jacobson", "OMG", "Diagrama de Clases", "Diagrama de Secuencia", "Diagrama de Estados"],
      highYield: true,
      story: {
        title: "La Guerra de los Métodos y el tratado de paz de los Tres Amigos",
        content: `<p>A principios de los años 90, el mundo del diseño orientado a objetos era una Torre de Babel: si ibas a una empresa dibujaban nubes (el método de <strong>Grady Booch</strong>), en la de enfrente dibujaban cajas con otra notación (OMT de <strong>James Rumbaugh</strong>) y en otra dibujaban muñequitos de casos de uso (<strong>Ivar Jacobson</strong>). Nadie entendía los planos del otro.</p>
        <p>En 1994–1995, la empresa <strong>Rational Software</strong> juntó a los tres rivales en el mismo equipo —pasaron a la historia como <em>"Los Tres Amigos"</em>— y unificaron sus ideas en un único idioma visual universal: <strong>UML 1.0 (enero de 1997)</strong>, que ese mismo septiembre pasó a manos del consorcio internacional <strong>OMG</strong> hasta evolucionar a <strong>UML 2.5 (2013)</strong>.</p>
        <p>Desde entonces, para mostrar un sistema usamos tres cámaras distintas: una <strong>radiografía estática</strong> de las piezas (<em>Diagrama de Clases</em>), una <strong>película cronológica</strong> de quién habla con quién (<em>Diagrama de Secuencia</em>) y un <strong>monitor cardíaco</strong> de los estados por los que pasa un objeto ante eventos (<em>Diagrama de Estados</em>).</p>`
      },
      technical: {
        content: `<p><strong>¿Qué es UML y para qué sirve?</strong> El <em>Unified Modeling Language</em> es el lenguaje visual estándar para <strong>especificar, visualizar, construir y documentar</strong> artefactos de software y procesos de negocio. Sus 4 usos clave: comunicación entre desarrolladores y clientes, diseño arquitectónico, <strong>ingeniería directa</strong> (generar esqueleto de código desde diagramas) e <strong>ingeniería inversa</strong> (reconstruir documentación visual desde código existente).</p>
        <p><strong>Línea de tiempo oficial de la cátedra:</strong></p>
        <ul>
          <li><strong>1994–1995:</strong> <strong>Grady Booch</strong>, <strong>Ivar Jacobson</strong> y <strong>James Rumbaugh (OMT)</strong> en <strong>Rational Software</strong> crean <em>Unified Method 0.8</em> (1995).</li>
          <li><strong>1996 – Enero 1997:</strong> UML 0.9 / 0.91 (1996) → Lanzamiento oficial de <strong>UML 1.0 (enero 1997)</strong> con aportes de Partner's Expertise.</li>
          <li><strong>Septiembre 1997 – 2001:</strong> El <strong>OMG (Object Management Group)</strong> asume la estandarización junto al RTF (Revision Task Force): UML 1.1 (sep 1997), 1.2 (1998), 1.3 (1999) y 1.4/1.5 (2001).</li>
          <li><strong>2005 – 2013:</strong> Gran salto a <strong>UML 2.0 (2005)</strong> → 2.1 (2006), 2.2 (2009), 2.3 (2010), 2.4.1 (2011) y <strong>UML 2.5 (2013)</strong>.</li>
        </ul>
        <p><strong>Taxonomía Jerárquica Completa de Diagramas UML (¡Objetivo explícito 1.1 de UVA 1!):</strong></p>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Rama Principal</th><th>Subcategoría</th><th>Diagramas Incluidos (Total: 13/14 según árbol de cátedra)</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Diagramas de Estructura</strong><br><em>(Vista estática / atemporal)</em></td>
                <td>Estructurales (6)</td>
                <td><strong>Diagrama de Clases</strong>, Diagrama de Estructura Compuesta, Diagrama de Componentes, Diagrama de Despliegue, Diagrama de Objetos, Diagrama de Paquetes.</td>
              </tr>
              <tr>
                <td rowspan="2"><strong>2. Diagramas de Comportamiento</strong><br><em>(Vista dinámica / acciones)</em></td>
                <td>Conductuales generales (3)</td>
                <td>Diagrama de Actividad, Diagrama de Casos de Uso, <strong>Diagrama de Máquina de Estado</strong>.</td>
              </tr>
              <tr>
                <td>Diagramas de Interacción (4)</td>
                <td><strong>Diagrama de Secuencia</strong>, Diagrama de Comunicación (Colaboración), Diagrama Global de Interacción, Diagrama de Tiempos.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Los 3 Diagramas Fundamentales en Detalle (y sus ejemplos exactos de cátedra):</strong></p>
        <div class="uml-grid">
          <div class="uml-class-box">
            <div class="uml-class-name">Persona</div>
            <div class="uml-class-section">+ nombre : String<br>- edad : Integer<br>+ altura : Float</div>
            <div class="uml-class-section">+ saludar()<br>+ celebrar_cumpleanos(costo: Float)<br>+ agregar_amigo(otra: Persona)</div>
          </div>
          <div class="uml-class-box">
            <div class="uml-class-name">Empleado (△→ Persona)</div>
            <div class="uml-class-section">+ sueldo : Float<br>+ puesto : String</div>
            <div class="uml-class-section">+ trabajar()<br>+ saludar()</div>
          </div>
          <div class="uml-class-box">
            <div class="uml-class-name">Corazon (◆— Persona 1)</div>
            <div class="uml-class-section">+ ritmo : String</div>
            <div class="uml-class-section">+ latir()</div>
          </div>
        </div>
        <ol>
          <li><strong>Diagrama de Clases (Estructural):</strong> Cajas de 3 secciones (Nombre | Atributos | Métodos). Visibilidad: <code>+</code> público, <code>-</code> privado, <code>#</code> protegido. Notación de flechas: <strong>Herencia</strong> = línea continua con punta triangular vacía apuntando a la superclase (ej. <code>Deportista ──▷ Persona</code>); <strong>Asociación navegable</strong> = flecha abierta (<code>Persona ──&gt; Ordenador</code>; o reflexiva <code>Persona ──&gt; 0..* Persona</code> rol <em>amigos</em>); <strong>Agregación</strong> = rombo blanco <code>◇──</code> en el contenedor; <strong>Composición</strong> = rombo negro relleno <code>◆──</code> en el dueño (<code>Persona ◆── 1 Corazon</code>).</li>
          <li><strong>Diagrama de Secuencia (Comportamiento → Interacción):</strong> Modela el intercambio <strong>cronológico</strong> (tiempo fluye de arriba hacia abajo) mediante líneas de vida verticales discontinuas y flechas horizontales de mensajes. Ejemplo exacto de cátedra: 1) <code>Profesor</code> envía <code>creaAlumno</code> a <code>Alumno</code>; 2) <code>Alumno</code> devuelve <code>retorna alumno</code> a <code>Profesor</code>; 3) <code>Alumno</code> envía <code>matriculaalumno()</code> a <code>Matricula</code>.</li>
          <li><strong>Diagrama de Estados / Máquina de Estado (Comportamiento → Conductual reactivo):</strong> Ciclo de vida de <strong>un objeto</strong> ante eventos, condiciones de guardia <code>[condición]</code> y acciones internas <code>hacer/Acción</code>. Ejemplo exacto de la <strong>PC</strong>: <em>Estado Inicial (●)</em> → evento <em>Encender la PC</em> → estado <code>Inicializacion</code> (<code>hacer/Arrancar</code>) → transición automática → estado <code>Operacion</code> ↔ si <code>[lapso transcurrido]</code> pasa a <code>Protector de pantalla</code> y ante <em>Teclazo o movimiento del ratón</em> vuelve a <code>Operacion</code> → ante evento <em>Apagado</em> pasa a <code>Apagar</code> → <em>Estado Final (◉)</em>.</li>
        </ol>`
      },
      examTrap: `<p><strong>Dos trampas clásicas de examen en UML:</strong><br>
      1. <em>"¿El Diagrama de Secuencia es estructural o de comportamiento?"</em> → Es de <strong>Comportamiento</strong>, y más específicamente de la subcategoría <strong>Diagramas de Interacción</strong>.<br>
      2. <em>"¿Hacia dónde apunta la flecha de herencia y de qué lado va el rombo de composición/agregación?"</em> → El triángulo vacío de herencia apunta siempre <strong>hacia el PADRE (superclase)</strong>, y el rombo (blanco o negro) se dibuja siempre <strong>pegado al TODO (contenedor/dueño)</strong>, ¡nunca del lado de la parte!</p>`,
      example: {
        title: "Ingeniería Directa: pasar del Diagrama de Clases UML a Código Java (tema clave UVA 1 y UVA 3)",
        explanation: "Veamos cómo se traduce cada símbolo del diagrama UML de cátedra (<code>Persona</code>, <code>Deportista</code> y <code>Ordenador</code> + <code>Corazon</code>) directamente a Java:",
        blocks: [
          {
            lang: "Java",
            label: "Traducción exacta de UML a Java (Visibilidad, Herencia ──▷, Asociación ──> y Composición ◆──)",
            code: `public class Ordenador {
    private String marca;
    private String modelo;

    public Ordenador(String marca, String modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }
}

public class Corazon {
    private String ritmo = "Normal";
    public void latir() { /* ... */ }
}

public class Persona {
    // '-' en UML -> private | '#' -> protected | '+' -> public
    protected String nombre;
    protected String apellidos;
    private int edad;

    // Asociación unidireccional (Persona --> Ordenador): referencia al objeto conocido
    private Ordenador ordenador;

    // Composición 1..1 (Persona ◆── Corazon): Persona es dueña y lo crea adentro
    private final Corazon corazon;

    public Persona(String nombre, String apellidos, int edad) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.edad = edad;
        this.corazon = new Corazon(); // Nace y muere con Persona
    }

    public boolean estaJubilado() {
        return this.edad >= 65;
    }
}

// Flecha triangular vacía (Deportista ──▷ Persona) -> extends Persona
public class Deportista extends Persona {
    private String deporte;
    private String nivel;

    public Deportista(String nombre, String apellidos, int edad, String deporte, String nivel) {
        super(nombre, apellidos, edad);
        this.deporte = deporte;
        this.nivel = nivel;
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "Bo-Ru-Ja (95 -> 97 -> 05 -> 13) + 'Rombo en el Dueño, Flecha al Padre'",
        title: "Creadores, fechas hito y regla de dibujo sin errores",
        content: `<p><strong>Los 3 Amigos ("Bo-Ru-Ja"):</strong> <strong>Bo</strong>och, <strong>Ru</strong>mbaugh, <strong>Ja</strong>cobson en Rational → <strong>1995</strong> (0.8), <strong>Ene 1997</strong> (UML 1.0 + OMG en Sep 97), <strong>2005</strong> (UML 2.0), <strong>2013</strong> (UML 2.5).</p>
        <p><strong>Visibilidad UML:</strong> <code>+</code> Público (suma a todos), <code>-</code> Privado (resta a todos), <code>#</code> Protegido (reja familiar para hijos).<br>
        <strong>Regla geométrica:</strong> <em>"Triángulo vacío mira al Padre; Rombo se pega al Todo (Negro = Funeral compartido / Composición; Blanco = Préstamo libre / Agregación)"</em>.</p>`
      },
      relations: [
        {
          targetId: "uva1-relaciones-objetos",
          targetName: "Cardinalidad, Direccionalidad y Ordinalidad",
          targetUva: "UVA 1",
          type: "Representación gráfica directa",
          explanation: "El Diagrama de Clases representa visualmente la cardinalidad (1, 0..*, 1..*), la direccionalidad (punta de flecha abierta) y la ordinalidad (rombo blanco ◇ vs. rombo negro ◆), mientras que el Diagrama de Secuencia muestra los mensajes viajando en el tiempo."
        },
        {
          targetId: "uva2-estructura-nomenclatura",
          targetName: "Paquetes (package/import) y Estructura de Clases Java",
          targetUva: "UVA 2",
          type: "Ingeniería directa",
          explanation: "El Diagrama de Paquetes agrupa clases equivalentes a los packages de Java, y cada caja de Diagrama de Clases se traduce en un archivo .java con atributos y firmas de métodos."
        },
        {
          targetId: "tpo-alojamiento",
          targetName: "Defensa Oral del TPO Integrador (Clases + Estado de Habitación)",
          targetUva: "UVA 3 y TPO",
          type: "Aplicación obligatoria de la materia",
          explanation: "El TPO exige defender Diagrama de Clases (Huesped, Habitacion, Estadia, GestorAlojamiento) y Diagrama de Estados (ej. EstadoHabitacion: DISPONIBLE -> OCUPADA -> PENDIENTE_LIMPIEZA -> EN_LIMPIEZA)."
        }
      ],
      glossary: [
        { term: "OMG (Object Management Group)", definition: "Consorcio internacional que desde septiembre de 1997 gestiona y estandariza las versiones oficiales de UML." },
        { term: "Línea de Vida (Lifeline)", definition: "Línea vertical discontinua en un Diagrama de Secuencia que representa la existencia de un objeto participante a lo largo del tiempo." },
        { term: "Condición de Guardia", definition: "Expresión booleana entre corchetes [condición] en un Diagrama de Estados que debe cumplirse para habilitar una transición." },
        { term: "Ingeniería Directa vs. Inversa", definition: "Directa: generar código a partir del modelo UML. Inversa: generar diagramas UML analizando código fuente ya existente." }
      ],
      quiz: [
        {
          q: "Clasificá los siguientes diagramas UML diciendo su rama principal y subcategoría: Clases, Paquetes, Casos de Uso, Máquina de Estados, Secuencia y Comunicación.",
          a: "Estructura -> Estructurales: Diagrama de Clases y Diagrama de Paquetes. Comportamiento -> Conductuales generales: Casos de Uso y Máquina de Estados. Comportamiento -> Diagramas de Interacción: Secuencia y Comunicación."
        },
        {
          q: "¿Qué modela exactamente un Diagrama de Máquina de Estados a diferencia de uno de Secuencia? Ejemplificá con el caso de la PC.",
          a: "El de Secuencia modela la interacción cronológica de mensajes ENTRE VARIOS objetos (ej. Profesor, Alumno, Matricula). El de Estados modela el ciclo de vida interno de UN objeto atravesando estados y transiciones ante eventos y guardias: en la PC pasa de Estado Inicial -> Inicializacion (hacer/Arrancar) -> Operacion <-> Protector de pantalla [lapso transcurrido] -> Apagar -> Estado Final."
        }
      ]
    },
    {
      id: "uva1-relaciones-objetos",
      code: "1.7",
      title: "Relaciones entre Objetos: Cardinalidad, Direccionalidad y Ordinalidad (Agregación vs. Composición)",
      tags: ["Cardinalidad", "Direccionalidad", "Ordinalidad", "Agregación", "Composición", "Avión"],
      highYield: true,
      story: {
        title: "La biblioteca con sus libros vs. la casa con sus habitaciones",
        content: `<p>Siempre que dos objetos se relacionan en tu sistema, tenés que hacerles tres preguntas de censo:</p>
        <p><strong>1. ¿Cuántos con cuántos? (Cardinalidad):</strong> Una persona tiene <code>1</code> corazón, pero puede tener <code>0 o muchos</code> amigos, y en la facultad muchas sillas rotan entre muchos laboratorios (<code>N a M</code>).</p>
        <p><strong>2. ¿El amor es mutuo o platónico? (Direccionalidad):</strong> Ana la agendó a Carla en su lista de contactos, pero Carla no tiene el número de Ana (<strong>Unidireccional</strong>). En cambio, en RRHH el Programador sabe cuáles son sus Proyectos y cada Proyecto sabe quién es su Programador (<strong>Bidireccional</strong>).</p>
        <p><strong>3. ¿Si cierro o destruyo el contenedor, muere lo de adentro? (Ordinalidad):</strong> Si mañana cierra la <strong>Biblioteca</strong>, los <strong>Libros</strong> siguen existiendo lo más bien en una caja o en otra biblioteca: eso es <strong>Agregación</strong> (vínculo flexible de "usa"). Pero si demolés una <strong>Casa</strong>, ¡no podés llevarte una "Habitación" caminando abajo del brazo! La habitación solo existe como parte de esa casa y muere con ella: eso es <strong>Composición</strong> (vínculo fuerte de dueño).</p>`
      },
      technical: {
        content: `<p>Los objetos interactúan enviándose <strong>mensajes</strong> (el emisor solicita una operación y el receptor responde con otro mensaje con el resultado). Toda relación estructural entre clases se define sobre <strong>tres dimensiones</strong>:</p>
        <ol>
          <li><strong>Cardinalidad (Multiplicidad) — Cantidad de instancias asociadas:</strong>
            <ul>
              <li><strong>Uno a Uno (1 a 1):</strong> <code>Persona</code> con <code>Corazon</code> (<code>1..1</code>).</li>
              <li><strong>Uno a Muchos (1 a N):</strong> Una <code>Computadora</code> tiene uno o más discos rígidos → atributo arreglo/colección <code>discos : Disco[]</code>.</li>
              <li><strong>Muchos a Uno (N a 1):</strong> N computadoras instaladas en un mismo laboratorio → cada computadora referencia a <code>laboratorio : Laboratorio</code>.</li>
              <li><strong>Muchos a Muchos (N a M):</strong> Sillas que rotan cíclicamente entre laboratorios → arreglos/colecciones en ambos extremos (<code>laboratorio[]</code> y <code>sillas[]</code>) o clase intermedia.</li>
            </ul>
          </li>
          <li><strong>Direccionalidad (Navegabilidad) — Sentido del conocimiento y visibilidad:</strong>
            <ul>
              <li><strong>Unidireccional:</strong> Solo una clase conoce y tiene referencia hacia la otra. Ejemplos cátedra: <em>Biblioteca</em> (el usuario conoce qué libros pidió prestados, el libro no consulta al usuario); <em>Empresa</em> (solo se consulta qué proyectos tiene un programador). Ventaja: <strong>menor acoplamiento</strong>.</li>
              <li><strong>Bidireccional:</strong> Ambas clases guardan referencias mutuas e interactúan recíprocamente (ej. saber proyectos de un programador Y qué programador maneja un proyecto). Requiere mantener ambas referencias sincronizadas.</li>
            </ul>
          </li>
          <li><strong>Ordinalidad — Dependencia de ciclo de vida entre contenedor y contenido:</strong></li>
        </ol>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Criterio</th><th>Agregación (◇ Rombo Blanco)</th><th>Composición (◆ Rombo Negro)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Vínculo semántico</strong></td><td>El contenedor <strong>"usa / tiene"</strong> al objeto contenido (relación débil y flexible).</td><td>El compuesto es <strong>"dueño exclusivo"</strong> del componente ("es parte de", relación fuerte y rígida).</td></tr>
              <tr><td><strong>Ciclo de vida</strong></td><td><strong>Independiente:</strong> si el contenedor desaparece, la parte sigue existiendo y teniendo sentido por sí sola.</td><td><strong>Solidario:</strong> las partes no tienen razón de existir sin el todo; nacen y se destruyen con él.</td></tr>
              <tr><td><strong>Cómo suele codificarse</strong></td><td>La parte se instancia afuera y se pasa por parámetro al constructor o setter (inyección).</td><td>El compuesto suele instanciar sus partes internamente (<code>this.corazon = new Corazon()</code>) o encapsula su propiedad exclusiva.</td></tr>
              <tr><td><strong>Ejemplos exactos de cátedra</strong></td><td>Biblioteca y Libros; Computadora y Fuente (<code>Fuente fuente;</code>); Auto y Motor.</td><td>Casa y Habitaciones; Persona y Corazón; Computadora y CPU/RAM/Disco; Ejercicio clave <code>Avion</code> (Motor, SistemaControlVuelo, 2..* Alas).</td></tr>
            </tbody>
          </table>
        </div>`
      },
      examTrap: `<p><strong>Ojo con los ejemplos de la cátedra en un multiple-choice u oral:</strong> Notá que en la Exposición de Experto 5 de UADE ponen <em>Auto y Motor</em> o <em>Computadora y Fuente</em> como <strong>Agregación</strong> (porque podés sacar la fuente o el motor e instalarlo en otro gabinete/chasis: la pieza sigue existiendo fuera), mientras que <em>Casa y Habitaciones</em> o <em>Persona y Corazón</em> son <strong>Composición</strong> pura. ¡Justificá siempre tu respuesta hablando de <strong>independencia o dependencia del ciclo de vida</strong>!</p>`,
      example: {
        title: "Ejercicio Clave Oficial de UVA 1: Clase Avión (Composición + Cardinalidad 1 y 2..*)",
        explanation: "Resolvemos completo el Ejercicio 4 de UADE Connect: un <code>Avion</code> con marca, modelo, asientos, entretenimiento, compuesto por 1 <code>Motor</code>, 1 <code>SistemaControlVuelo</code> y 2 o más <code>Ala</code>s:",
        blocks: [
          {
            lang: "Java",
            label: "Ejercicio Clave UVA 1 — Ensamblado de Avión con Composición y Multiplicidad 2..*",
            code: `public class Motor {
    private String tipo;
    public Motor(String tipo) { this.tipo = tipo; }
    public String getTipo() { return tipo; }
}

public class SistemaControlVuelo {
    private String versionFirmware;
    public SistemaControlVuelo(String versionFirmware) { this.versionFirmware = versionFirmware; }
    public String getVersionFirmware() { return versionFirmware; }
}

public class Ala {
    private double envergaduraMetros;
    public Ala(double envergaduraMetros) { this.envergaduraMetros = envergaduraMetros; }
    public double getEnvergaduraMetros() { return envergaduraMetros; }
}

public class Avion {
    private String marca;
    private String modelo;
    private int numeroAsientos;
    private boolean entretenimientoABordo;

    // Relaciones de composición: 1 Motor, 1 SistemaControlVuelo y 2..* Alas
    private Motor motor;
    private SistemaControlVuelo controlVuelo;
    private Ala[] alas; // Cardinalidad 2..* (también modelable con List<Ala> en UVA 4)

    public Avion(String marca, String modelo, int numeroAsientos, boolean entretenimiento,
                 String tipoMotor, String firmware, int cantidadAlas, double medidaAla) {
        if (cantidadAlas < 2) {
            throw new IllegalArgumentException("Un avión requiere al menos 2 alas (cardinalidad 2..*).");
        }
        this.marca = marca;
        this.modelo = modelo;
        this.numeroAsientos = numeroAsientos;
        this.entretenimientoABordo = entretenimiento;

        // Composición fuerte: el Avión instancia y es dueño del ciclo de vida de sus partes
        this.motor = new Motor(tipoMotor);
        this.controlVuelo = new SistemaControlVuelo(firmware);
        this.alas = new Ala[cantidadAlas];
        for (int i = 0; i < cantidadAlas; i++) {
            this.alas[i] = new Ala(medidaAla);
        }
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "Ca-Di-Or (Cuántos · Quién · Funeral)",
        title: "Las 3 dimensiones de relación y el truco del rombo",
        content: `<p><strong>Ca-Di-Or:</strong> <strong>Ca</strong>rdinalidad (¿cuántos?), <strong>Di</strong>reccionalidad (¿quién conoce a quién?), <strong>Or</strong>dinalidad (¿comparten funeral?).</p>
        <p><strong>Rombo Blanco ◇ = Agregación</strong> (<em>vacío</em> porque la parte se puede ir vacía y vivir afuera).<br>
        <strong>Rombo Negro ◆ = Composición</strong> (<em>luto negro</em>: si muere el dueño, mueren todas sus partes con él).</p>`
      },
      relations: [
        {
          targetId: "uva2-arreglos",
          targetName: "Arreglos de Tipos de Referencia (UVA 2) y Colecciones List/Set (UVA 4)",
          targetUva: "UVA 2 y UVA 4",
          type: "Implementación de Cardinalidad 1..N y N..M",
          explanation: "¿Cómo se pasa una cardinalidad '1 a Muchos' (1..N o 0..*) a código Java? Si la cantidad es fija se usa un arreglo de referencias (Disco[] discos en UVA 2); si es dinámica se usa una colección como List<Disco> o Set<Disco> (UVA 4)."
        },
        {
          targetId: "uva3-grasp",
          targetName: "Patrón GRASP Creador (Creator)",
          targetUva: "UVA 3",
          type: "Quién hace el 'new'",
          explanation: "GRASP Creador establece que la clase B debe crear instancias de A cuando B contiene o compone estrechamente a A. ¡La Composición de UVA 1 (ej. Pedido -> DetallePedido, Casa -> Habitación) es el caso canónico donde aplica GRASP Creador!"
        },
        {
          targetId: "uva1-ciclo-vida-constructores",
          targetName: "Constructores y Garbage Collector",
          targetUva: "UVA 1 y UVA 2",
          type: "Destrucción solidaria en memoria",
          explanation: "En Composición, como ninguna otra clase externa guarda referencia a las partes internas, cuando el objeto compuesto queda sin referencias en Java, el Garbage Collector recolecta automáticamente al compuesto Y a todas sus partes."
        }
      ],
      glossary: [
        { term: "Cardinalidad (Multiplicidad)", definition: "Cantidad mínima y máxima de instancias de una clase que pueden vincularse con una instancia de otra (1..1, 1..N, N..1, N..M)." },
        { term: "Direccionalidad", definition: "Sentido de visibilidad o navegación de una asociación: unidireccional (solo A conoce a B) o bidireccional (ambas se conocen)." },
        { term: "Ordinalidad", definition: "Grado de dependencia de existencia y ciclo de vida entre el todo y sus partes, clasificado en Agregación (débil) y Composición (fuerte)." }
      ],
      quiz: [
        {
          q: "Diferenciá Agregación y Composición en tres niveles: conceptual (ciclo de vida), notación UML e implementación típica en Java.",
          a: "1) Ciclo de vida: en Agregación la relación es débil ('usa'), la parte no es exclusiva y sobrevive si desaparece el contenedor (Biblioteca-Libro); en Composición es fuerte ('dueño'), la parte carece de sentido sin el todo y nace/muere con él (Casa-Habitación). 2) UML: Agregación lleva rombo blanco vacío (◇) pegado al contenedor; Composición lleva rombo negro relleno (◆) pegado al compuesto. 3) Código Java: en Agregación la parte suele crearse afuera y recibirse por parámetro; en Composición el dueño suele hacer 'new Parte()' adentro sin exponerla libremente."
        }
      ]
    },
    {
      id: "uva1-primitivos-wrappers",
      code: "1.8",
      title: "Tipos de Datos Primitivos vs. Tipos de Datos Wrapper (Envolventes)",
      tags: ["Primitivos", "Wrappers", "int vs Integer", "Stack vs Heap", "Autoboxing", "ArrayList"],
      highYield: true,
      story: {
        title: "El tornillo suelto en el bolsillo vs. el tornillo en caja con código de barras",
        content: `<p>Imaginá una mudanza con un depósito automatizado que <strong>solo acepta cajas etiquetadas con código de barras</strong> (herederas de <code>Object</code>). Si llevás un tornillo suelto en el bolsillo (un <code>int = 42</code>), es liviano, rapidísimo de sacar y no ocupa casi nada de lugar, pero la cinta transportadora del depósito (un <code>ArrayList</code> o un <code>HashMap</code>) te lo rechaza: <em>"Acá solo entran Objetos, no valores sueltos"</em>.</p>
        <p>¿Qué inventó Java? Una cajita oficial llamada <strong>Wrapper (Envoltorio)</strong> —por ejemplo, <code>Integer</code>— que envuelve al tornillo adentro de un objeto verdadero con métodos propios y etiqueta de <code>Object</code>. Pesa un poquito más y vive en las estanterías del depósito (el <strong>Heap</strong>), pero ahora entra en cualquier colección dinámica e incluso puede estar vacía (<code>null</code>).</p>`
      },
      technical: {
        content: `<p>Java no es 100% puro como Smalltalk porque conserva <strong>8 tipos primitivos</strong> por eficiencia de memoria y velocidad de CPU, acompañados cada uno por su correspondiente <strong>clase Wrapper</strong> en <code>java.lang</code>:</p>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Característica</th><th>Tipos Primitivos (8 en Java)</th><th>Tipos Wrapper (Clases Envolventes)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Lista completa</strong></td><td><code>byte</code>, <code>short</code>, <code>int</code>, <code>long</code>, <code>float</code>, <code>double</code>, <code>char</code>, <code>boolean</code></td><td><code>Byte</code>, <code>Short</code>, <code>Integer</code>, <code>Long</code>, <code>Float</code>, <code>Double</code>, <code>Character</code>, <code>Boolean</code></td></tr>
              <tr><td><strong>¿Son Objetos?</strong></td><td><strong>NO.</strong> Son valores crudos binarios; no heredan de <code>Object</code> ni tienen métodos.</td><td><strong>SÍ.</strong> Son instancias reales de clases inmutables que heredan de <code>Object</code>.</td></tr>
              <tr><td><strong>Memoria</strong></td><td>Como variables locales viven directamente por valor en el <strong>Stack</strong>.</td><td>El objeto vive en el <strong>Heap</strong>; la variable guarda una referencia hacia él.</td></tr>
              <tr><td><strong>¿Aceptan <code>null</code>?</strong></td><td><strong>NO</strong> (tienen valor por defecto en atributos: <code>0</code>, <code>0.0</code>, <code>false</code>, <code>'\\u0000'</code>).</td><td><strong>SÍ</strong> (por ser referencias pueden valer <code>null</code>, útil para "dato no cargado").</td></tr>
              <tr><td><strong>Colecciones Genéricas</strong></td><td><strong>PROHIBIDOS:</strong> <code>ArrayList&lt;int&gt;</code> NO compila.</td><td><strong>OBLIGATORIOS:</strong> <code>ArrayList&lt;Integer&gt;</code>, <code>HashMap&lt;Long, Double&gt;</code>.</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Autoboxing y Unboxing:</strong> Desde Java 5 el compilador convierte automáticamente un primitivo a su Wrapper (<em>Autoboxing</em>: <code>Integer x = 10;</code>) y viceversa (<em>Unboxing</em>: <code>int y = x;</code>).</p>`
      },
      examTrap: `<p><strong>Dos trampas letales de examen con Wrappers:</strong><br>
      1. <strong>Nombres que cambian:</strong> todos pasan a mayúscula inicial <em>excepto dos que se escriben completos</em>: <code>int → Integer</code> y <code>char → Character</code>.<br>
      2. <strong>Comparar Wrappers con <code>==</code> o hacer unboxing de <code>null</code>:</strong> Como dos <code>Integer</code> son objetos, debés compararlos con <code>a.equals(b)</code> (no con <code>==</code>, que compara referencias salvo el caché pequeño de -128 a 127). Y si hacés <code>Integer nota = null; int n = nota;</code> explota con <code>NullPointerException</code> al intentar abrir una caja nula.</p>`,
      example: {
        title: "Primitivos vs. Wrappers en Colecciones y Utilidades",
        explanation: "Cómo conviven en Java moderno y por qué son indispensables para la UVA 4:",
        blocks: [
          {
            lang: "Java",
            label: "Uso de primitivos, Wrappers, Autoboxing y ArrayList<Integer>",
            code: `import java.util.ArrayList;
import java.util.List;

public class DemoWrappers {
    public static void main(String[] args) {
        // Primitivo: valor directo en el Stack, ultra rápido, no tiene métodos
        int edadPrimitiva = 22;

        // Wrapper: objeto real en el Heap con métodos utilitarios
        Integer edadWrapper = Integer.valueOf(22); // o autoboxing: Integer edadWrapper = 22;
        int convertido = Integer.parseInt("2026");

        // En colecciones genéricas (UVA 4) es OBLIGATORIO usar el Wrapper:
        // List<int> edades = new ArrayList<>(); // ❌ ERROR DE COMPILACIÓN
        List<Integer> edades = new ArrayList<>(); // ✅ Compila perfecto
        edades.add(edadPrimitiva); // Autoboxing automático: int -> Integer

        // Comparación segura entre Wrappers: siempre con equals()!
        Integer a = 1000;
        Integer b = 1000;
        boolean mismaReferencia = (a == b);      // false! (son dos objetos distintos)
        boolean mismoValor      = a.equals(b);   // true!  (compara estado interno)
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "8 Minúsculas en el Bolsillo (Stack) · 8 Mayúsculas en Caja (Heap)",
        title: "Diferencial instantáneo",
        content: `<p>Si empieza con <strong>minúscula</strong> (<code>int</code>, <code>double</code>, <code>boolean</code>...) → NO es objeto, no acepta <code>null</code>, no entra en <code>ArrayList&lt;&gt;</code>.<br>
        Si empieza con <strong>Mayúscula</strong> (<strong>PascalCase</strong> = Clase en Java: <code>Integer</code>, <code>Character</code>, <code>Double</code>...) → ES objeto en el Heap, tiene métodos, acepta <code>null</code> y entra en <code>ArrayList&lt;&gt;</code>.</p>`
      },
      relations: [
        {
          targetId: "uva2-memoria-referencias",
          targetName: "Memoria Stack vs. Heap y Convención PascalCase",
          targetUva: "UVA 2",
          type: "Arquitectura de memoria y sintaxis",
          explanation: "En UVA 2 entendemos por qué el primitivo vive como valor directo en el Stack mientras que el Wrapper es un tipo de referencia apuntando al Heap, y por qué empieza con mayúscula (convención PascalCase para toda clase)."
        },
        {
          targetId: "uva3-sobrecarga-sobrescritura",
          targetName: "Reglas de Promoción Automática (Casteo) en Sobrecarga",
          targetUva: "UVA 3",
          type: "Jerarquía de tipos numéricos",
          explanation: "En UVA 3 los tipos primitivos numéricos siguen la escalera automática byte -> short/char -> int -> long -> float -> double al resolver métodos sobrecargados."
        },
        {
          targetId: "uva4-colecciones",
          targetName: "Colecciones (List, Set, Map) y Ordenamiento (Integer.compare)",
          targetUva: "UVA 4",
          type: "Requisito obligatorio de Genéricos",
          explanation: "Toda colección de UVA 4 opera sobre referencias a Object (List<Integer>, Map<String, Double>), y las clases Wrapper ya implementan Comparable<T> y métodos como Integer.compare(a, b) para ordenar sin desbordamientos."
        }
      ],
      glossary: [
        { term: "Clase Wrapper (Envolvente)", definition: "Clase que encapsula un tipo de dato primitivo dentro de un objeto real en el Heap para dotarlo de métodos y compatibilidad con colecciones." },
        { term: "Autoboxing / Unboxing", definition: "Conversión automática que realiza el compilador Java de primitivo a Wrapper (autoboxing) y de Wrapper a primitivo (unboxing)." }
      ],
      quiz: [
        {
          q: "¿Por qué existen las clases Wrapper en Java si ya tenemos los tipos primitivos? Nombrá al menos 3 diferencias clave.",
          a: "1) Porque las colecciones dinámicas y genéricos (como ArrayList<Integer> o HashMap) solo trabajan con objetos, nunca con primitivos. 2) Los primitivos no son objetos, no tienen métodos, viven por valor (en Stack si son locales) y no pueden ser null; los Wrappers sí son objetos en el Heap, proveen métodos útiles (parseInt, compare), heredan de Object y admiten null."
        }
      ]
    },
    {
      id: "uva1-ciclo-vida-constructores",
      code: "1.9",
      title: "Ciclo de Vida del Objeto: Constructores vs. Destructores (C++ vs. Java GC)",
      tags: ["Constructor", "new", "Destructor", "Garbage Collector", "C++ vs Java"],
      highYield: true,
      story: {
        title: "La sala de partos y el robot barrendero automático del hotel",
        content: `<p>Cuando nace un objeto con la palabra mágica <code>new</code>, no puede salir al mundo desnudo y sin documentos: pasa obligatoriamente por una <strong>sala de recepción inaugural</strong> que le reserva su habitación en memoria y le carga sus datos iniciales válidos. Esa sala inaugural es el <strong>Constructor</strong>.</p>
        <p>¿Y qué pasa cuando el objeto termina su vida? En un edificio estilo <strong>C++</strong>, cada inquilino está obligado a limpiar su cuarto y devolver la llave a mano con un <strong>Destructor (<code>~Clase()</code>)</strong>; si te olvidás, ese cuarto queda ocupado para siempre (fuga de memoria). En el hotel moderno de <strong>Java</strong>, en cambio, <strong>no existen destructores manuales</strong>: hay un robot silencioso —el <strong>Garbage Collector</strong>— que patrulla los pasillos del Heap y, apenas ve que a una habitación ya no apunta ningún cable ni huésped (cero referencias activas), la vacía y recicla automáticamente.</p>`
      },
      technical: {
        content: `<p><strong>1. Constructores:</strong></p>
        <ul>
          <li>Son bloques/métodos especiales que se ejecutan <strong>automáticamente en el instante de instanciar</strong> un objeto mediante el operador <code>new</code>.</li>
          <li><strong>Reglas sintácticas estrictas en Java:</strong>
            <ol>
              <li>Deben tener <strong>exactamente el mismo nombre que la clase</strong> (respetando mayúsculas/PascalCase).</li>
              <li><strong>NO declaran ningún tipo de retorno, ni siquiera <code>void</code></strong> (¡si le ponés <code>void</code> deja de ser constructor y pasa a ser un método común con mal nombre!).</li>
              <li>Si no escribís ningún constructor en tu clase, el compilador Java provee un <em>constructor por defecto sin parámetros</em>; pero apenas escribís al menos un constructor con parámetros, el por defecto desaparece salvo que también lo escribas explícitamente.</li>
            </ol>
          </li>
          <li><strong>Propósito:</strong> Reservar e inicializar los atributos dejando al objeto en un estado inicial válido desde su nacimiento (cumpliendo su contrato).</li>
        </ul>
        <p><strong>2. Destructores (Comparativa C++ vs. Java de la cátedra):</strong></p>
        <ul>
          <li>Un destructor tiene como objetivo liberar memoria o recursos justo antes de destruir un objeto.</li>
          <li><strong>En C++:</strong> Se declaran explícitamente con virgulilla (<code>~NombreClase()</code>) para liberar memoria manual.</li>
          <li><strong>En Java:</strong> <strong>NO existen destructores tradicionales</strong> porque la JVM cuenta con el <strong>Garbage Collector (Recolector de Basura)</strong>, que rastrea el Heap en segundo plano y libera automáticamente la memoria de todo objeto que haya quedado <strong>sin referencias activas</strong> apuntándolo.</li>
        </ul>`
      },
      examTrap: `<p><strong>Doble trampa muy tomada en finales:</strong><br>
      1. Si ves en un examen <code>public void Persona(String n) { ... }</code>, <strong>NO es un constructor</strong> porque tiene <code>void</code>.<br>
      2. <em>"Como Java tiene Garbage Collector, ¿también me cierra solo los archivos abiertos?"</em> → <strong>¡NO!</strong> El Garbage Collector libera <strong>memoria RAM en el Heap</strong> en un momento no determinístico; los recursos externos del sistema operativo (archivos, flujos I/O, conexiones) hay que cerrarlos determinísticamente en <code>finally</code> o con <code>try-with-resources</code> (UVA 5 y UVA 6).</p>`,
      example: {
        title: "Constructores en Java (vs. referencia conceptual de C++)",
        explanation: "Cómo nace un objeto con estado válido, cómo se sobrecargan constructores y cuándo queda elegible para el Garbage Collector:",
        blocks: [
          {
            lang: "Java",
            label: "Constructores válidos, pérdida de referencias y elegibilidad para el GC",
            code: `public class SesionUsuario {
    private String usuario;
    private long timestampInicio;

    // Constructor 1: mismo nombre exacto que la clase y SIN tipo de retorno (ni void!)
    public SesionUsuario(String usuario) {
        this.usuario = usuario;
        this.timestampInicio = System.currentTimeMillis();
    }

    // Constructor 2 (sobrecargado): delega al primero con this(...)
    public SesionUsuario() {
        this("invitado");
    }
}

// Ciclo de vida en memoria:
SesionUsuario s = new SesionUsuario("joaquin"); // 1. new reserva en Heap e invoca al Constructor
s = null; // 2. El objeto en el Heap quedó con 0 referencias activas -> elegible para el Garbage Collector!`
          }
        ]
      },
      mnemonic: {
        acronym: "Mismo Nombre · Cero Retorno (ni void) · Sin ~ en Java (hay GC)",
        title: "Chequeo rápido de constructores y destructores",
        content: `<p>Constructor = <strong>Gemelo de la Clase</strong> (mismo nombre) y <strong>Mudo de retorno</strong> (ni <code>int</code> ni <code>void</code>).<br>
        Destructor = en C++ lleva moño <code>~Clase()</code>; en Java lo barre el <strong>GC</strong> cuando queda huérfano de referencias (y los archivos los cierra <code>finally</code> / <code>try-with-resources</code>).</p>`
      },
      relations: [
        {
          targetId: "uva2-jvm-arquitectura",
          targetName: "Subsistemas del JRE/JVM: Garbage Collector y Memory Manager",
          targetUva: "UVA 2",
          type: "Motor que reemplaza al destructor",
          explanation: "En el diagrama arquitectónico de UVA 2 vemos dónde vive exactamente el Garbage Collector dentro del entorno JRE/JVM operando sobre el área Heap de la RAM."
        },
        {
          targetId: "uva3-sobrecarga-sobrescritura",
          targetName: "Sobrecarga de Constructores y NO-Sobrescritura",
          targetUva: "UVA 3",
          type: "Regla clave de herencia y firmas",
          explanation: "Los constructores SÍ se pueden sobrecargar (tener varios con distintos parámetros en la misma clase), pero NO se heredan ni se sobrescriben (@Override no aplica): las subclases los invocan con super(...)."
        },
        {
          targetId: "uva5-excepciones",
          targetName: "Bloque finally (UVA 5) y try-with-resources (UVA 6)",
          targetUva: "UVA 5 y UVA 6",
          type: "Liberación de recursos no-memoria",
          explanation: "Dado que en Java no hay destructor determinístico estilo C++, cuando abrimos un BufferedReader o FileInputStream debemos garantizar su .close() usando el bloque finally (UVA 5) o try-with-resources (UVA 6)."
        }
      ],
      glossary: [
        { term: "Constructor", definition: "Rutina especial con el mismo nombre de la clase y sin tipo de retorno, ejecutada automáticamente por new para inicializar una nueva instancia." },
        { term: "Destructor", definition: "Método explícito de limpieza previa a destruir un objeto (ej. ~Clase() en C++), ausente en Java por gestión automática de memoria." },
        { term: "Garbage Collector (GC)", definition: "Subsistema automático de la JVM que detecta y libera en el Heap la memoria ocupada por objetos sin referencias activas." }
      ],
      quiz: [
        {
          q: "¿Existen destructores en Java? ¿Cómo se libera la memoria y cómo se liberan los recursos externos como archivos?",
          a: "En Java no existen destructores tradicionales estilo C++ (~Clase()). La memoria RAM de los objetos en el Heap la libera automáticamente el Garbage Collector cuando un objeto queda sin referencias activas. En cambio, los recursos externos (archivos, red) no deben esperar al GC: se cierran explícitamente en un bloque finally (UVA 5) o automáticamente con try-with-resources (UVA 6)."
        }
      ]
    }
  ]
});
