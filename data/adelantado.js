window.STUDY_DATA = window.STUDY_DATA || { uvas: [], roadmap: [], adelantado: [] };

window.STUDY_DATA.adelantado = [
  {
    id: "adel-01-hilos-start-run",
    number: 1,
    kind: "oral_vf",
    verdict: "NO ES LO MISMO (FALSO)",
    verdictType: "false",
    uva: "UVA 6",
    relatedTopicId: "uva6-hilos",
    rawPrompts: [
      "Iniciar hilos en Java, con start() y run(), ¿es lo mismo una que otra?",
      "¿Para inicializar un hilo, puedo ejecutar directamente el run()? (No, primero debería estar start)",
      "¿Qué es un hilo, por qué se usan y cuál es su característica funcional?"
    ],
    questionTitle: "Hilos en Java: ¿Es lo mismo iniciar con start() que llamar a run()? ¿Qué es un hilo y cuál es su característica funcional?",
    trapAnalysis: "Trampa clásica de código y oral: el método <code>run()</code> es público y si escribís <code>miHilo.run()</code> el programa <strong>compila y corre sin tirar error</strong>, haciéndote creer que funcionó. ¡Pero NO inicializó ningún hilo nuevo!",
    modelAnswer: `<p><strong>1. ¿Es lo mismo <code>start()</code> que <code>run()</code>? ¿Puedo inicializarlo con <code>run()</code>?</strong><br>
    <strong>NO.</strong> Para inicializar y poner en marcha un nuevo hilo concurrente se debe invocar obligatoriamente <strong><code>start()</code></strong>.
    <ul>
      <li><strong><code>start()</code>:</strong> Le solicita a la JVM y al Sistema Operativo registrar y crear una <strong>nueva pila de ejecución (Stack) independiente</strong> y luego la JVM invoca internamente a <code>run()</code> dentro de ese nuevo hilo concurrente.</li>
      <li><strong><code>run()</code> directo:</strong> Solo contiene el cuerpo de código de la tarea. Si lo llamás directamente (<code>hilo.run()</code>), se ejecuta como un método común de forma <strong>síncrona y secuencial en el hilo actual</strong> (por ejemplo <code>main</code>), bloqueándolo sin concurrencia.</li>
    </ul></p>
    <p><strong>2. ¿Qué es un hilo, por qué se usan y cuál es su característica funcional?</strong><br>
    • <strong>Definición:</strong> Es la <strong>unidad o ruta de ejecución más pequeña dentro de un proceso</strong>, que corre dentro del contexto de un programa compartiendo el mismo espacio de memoria <strong>Heap</strong>.<br>
    • <strong>Característica funcional y por qué se usan:</strong> Permiten ejecutar <strong>múltiples tareas simultáneamente</strong> (<em>concurrencia</em> mediante gestión multitarea y <em>paralelismo</em> físico en procesadores multinúcleo), logrando tres beneficios clave: <strong>1)</strong> mayor rendimiento y aprovechamiento de CPU, <strong>2)</strong> ejecutar tareas lentas en segundo plano (descargas, lectura/escritura de archivos), y <strong>3)</strong> mantener <strong>interfaces gráficas (Swing) responsivas</strong> para que la ventana no se congele mientras procesa.</p>`,
    followUpBridge: "Si el profe repregunta qué problema trae que compartan memoria: nombrá Race Conditions (condiciones de carrera), Deadlocks (bloqueos mutuos) y Starvation (inanición), y que se previenen sincronizando con la palabra reservada synchronized. Y recordá las 2 formas de crearlos: extends Thread vs. implements Runnable (preferida por herencia simple)."
  },
  {
    id: "adel-02-mensaje-vs-evento",
    number: 2,
    kind: "vf",
    verdict: "FALSO",
    verdictType: "false",
    uva: "UVA 1 y UVA 6",
    relatedTopicId: "uva1-clases-objetos",
    rawPrompts: [
      "En programación orientada a objetos un mensaje y un evento son lo mismo al disparar acciones siempre en el receptor. V o F."
    ],
    questionTitle: "V o F: «En POO un mensaje y un evento son lo mismo al disparar acciones siempre en el receptor».",
    trapAnalysis: "Doble trampa en la frase: <strong>1) «son lo mismo»</strong> (equipara dos conceptos distintos de UVA 1) y <strong>2) «siempre en el receptor»</strong> (un evento puede ocurrir sin que nadie esté suscripto para reaccionar).",
    modelAnswer: `<p><strong>FALSO</strong> por dos motivos técnicos precisos:</p>
    <ol>
      <li><strong>No son lo mismo:</strong> Un <strong>Mensaje</strong> es una petición imperativa y dirigida que un objeto emisor envía explícitamente a un objeto receptor concreto para que ejecute una operación/método (ej. <code>cuenta.depositar(500)</code>). En cambio, un <strong>Evento</strong> es una <em>notificación o aviso</em> emitido cuando ocurre un cambio de estado o estímulo externo/asíncrono (ej. clic en un <code>JButton</code> de Swing o fin de un temporizador).</li>
      <li><strong>No dispara acciones «siempre»:</strong> El emisor de un evento solo notifica que algo ocurrió, sin conocer siquiera quién lo escucha; la acción <strong>solo se dispara si hay algún oyente/controlador (listener) registrado</strong> escuchando ese evento.</li>
    </ol>`,
    followUpBridge: "Conectalo con UVA 6 (Swing MVC): cuando el usuario hace clic en un JButton se dispara un Evento (ActionEvent); el Controlador que estaba escuchando recibe esa notificación y recién ahí le envía un Mensaje directo a una entidad del Modelo."
  },
  {
    id: "adel-03-sentido-relacion-direccionalidad",
    number: 3,
    kind: "vf",
    verdict: "FALSO",
    verdictType: "false",
    uva: "UVA 1",
    relatedTopicId: "uva1-relaciones-objetos",
    rawPrompts: [
      "En las relaciones entre objetos, el sentido de la relación no es importante. V o F.",
      "Unidireccionalidad y bidireccionalidad."
    ],
    questionTitle: "V o F: «En las relaciones entre objetos, el sentido de la relación no es importante» + Explicar Unidireccionalidad y Bidireccionalidad.",
    trapAnalysis: "Negación directa de una de las 3 dimensiones obligatorias de toda relación entre objetos en UVA 1.5 (Cardinalidad, <strong>Direccionalidad</strong> y Ordinalidad).",
    modelAnswer: `<p><strong>FALSO.</strong> El sentido de la relación —llamado <strong>Direccionalidad (o navegabilidad)</strong>— es crucial en el diseño orientado a objetos porque determina <strong>la visibilidad y el conocimiento entre clases</strong> (quién guarda referencia a quién y quién puede enviarle mensajes a quién) e impacta directamente en el <strong>nivel de acoplamiento</strong>.</p>
    <p><strong>Repregunta — Unidireccionalidad vs. Bidireccionalidad:</strong></p>
    <ul>
      <li><strong>Relación Unidireccional (<code>A ──&gt; B</code>):</strong> La visibilidad va en un solo sentido; solo <code>A</code> tiene un atributo referencia hacia <code>B</code> y puede invocarle métodos, mientras que <code>B</code> no conoce a <code>A</code>. <em>Ejemplo cátedra:</em> En una Biblioteca, <code>Usuario</code> conoce sus <code>Libros</code> prestados, sin necesitar navegar desde el Libro hacia el Usuario. <strong>Ventaja: menor acoplamiento.</strong></li>
      <li><strong>Relación Bidireccional (<code>A &lt;──&gt; B</code>):</strong> Ambas clases se conocen mutuamente (ambas guardan referencias e interactúan de forma recíproca). <em>Ejemplo cátedra:</em> Seguimiento donde necesitamos consultar qué <code>Proyectos</code> tiene un <code>Programador</code> y también qué <code>Programador</code> está asignado a un <code>Proyecto</code>. Da navegación doble, pero <strong>incrementa el acoplamiento</strong>.</li>
    </ul>`,
    followUpBridge: "En código Java: Unidireccional = solo una clase declara el atributo de referencia; Bidireccional = ambas clases declaran atributos apuntándose entre sí. En UML: se indica con la punta de flecha abierta."
  },
  {
    id: "adel-04-interfaz-exclusiva-polimorfismo-contratos",
    number: 4,
    kind: "vf",
    verdict: "FALSO",
    verdictType: "false",
    uva: "UVA 1 y UVA 3",
    relatedTopicId: "uva3-sobrescritura-uml",
    rawPrompts: [
      "Exclusivamente con la creación y utilización de interfaz se permiten definir contratos y polimorfismo. V o F.",
      "¿Solo con interfaz se puede definir polimorfismo?"
    ],
    questionTitle: "V o F: «Exclusivamente con la creación y utilización de interfaz se permiten definir contratos y polimorfismo» (¿Solo con interfaz hay polimorfismo?).",
    trapAnalysis: "¡Desconfiá siempre de los cuantificadores absolutos como <strong>«Exclusivamente»</strong> o <strong>«Solo»</strong>! Las interfaces son una forma excelente de hacerlo, pero de ninguna manera la única.",
    modelAnswer: `<p><strong>FALSO.</strong> Ni el polimorfismo ni los contratos dependen exclusivamente de las interfaces (<code>interface</code>):</p>
    <ul>
      <li><strong>Otras formas de lograr Polimorfismo sin interfaces:</strong>
        <ol>
          <li><strong>Herencia de clases concretas o abstractas + Sobrescritura (<code>@Override</code>):</strong> Polimorfismo dinámico en ejecución (ej. superclase <code>Persona</code> y subclase <code>Empleado</code> redefiniendo <code>saludar()</code>, o clase abstracta <code>Animal</code> con <code>Dog</code>, <code>Cat</code> y <code>Cow</code>, o <code>Vehiculo</code> y <code>Coche</code>).</li>
          <li><strong>Sobrecarga de métodos (<em>Overloading</em>):</strong> Polimorfismo estático / en compilación dentro de una misma clase cambiando la firma de parámetros (ej. <code>Multiplicador.multiplicar</code>).</li>
        </ol>
      </li>
      <li><strong>Otras formas de definir Contratos sin interfaces:</strong> Toda <strong>clase (abstracta o concreta)</strong> define un <strong>contrato de clase</strong> mediante las firmas públicas de sus métodos y constructores, estableciendo precondiciones y garantías de funcionamiento que sus subclases deben honrar (Principio de Sustitución de Liskov).</li>
    </ul>`,
    followUpBridge: "¿Para qué SÍ es indispensable la interfaz en Java? Para simular Herencia Compuesta/Múltiple de tipos (implements A, B) y para desacoplar módulos cumpliendo ISP y DIP de SOLID."
  },
  {
    id: "adel-05-uml-por-que-representas-eso",
    number: 5,
    kind: "oral",
    verdict: "CLAVE DE ORAL: POR LA ABSTRACCIÓN",
    verdictType: "oral",
    uva: "UVA 1",
    relatedTopicId: "uva1-uml",
    rawPrompts: [
      "Cuando hacés el UML, ¿por qué representás lo que representás y no otras cosas?",
      "Conceptos de clase, objeto, abstracción.",
      "Abstracción y herencia (final)."
    ],
    questionTitle: "Pregunta del Profe en Mesa Oral: «Cuando hacés el UML, ¿por qué representás lo que representás y no otras cosas?» (+ Clase, Objeto, Abstracción y Herencia).",
    trapAnalysis: "Muchos alumnos se quedan en blanco o responden 'porque lo pedía el enunciado'. El profesor está evaluando si entendés que <strong>UML es el resultado directo de aplicar el pilar de la ABSTRACCIÓN acotada al dominio del problema</strong>.",
    modelAnswer: `<p><strong>Respuesta exacta para el profesor:</strong><br>
    Representamos esos atributos, métodos y relaciones —y descartamos miles de otros detalles del objeto real— porque antes y durante el modelado UML aplicamos <strong>ABSTRACCIÓN en función del dominio del problema</strong>.</p>
    <ul>
      <li><strong>Abstracción:</strong> Es el proceso mental de obtener un <strong>modelo simplificado de la realidad</strong>, aislando únicamente las características y comportamientos <em>esenciales para el sistema que estamos construyendo</em> y omitiendo todo detalle irrelevante. <em>Ejemplo:</em> Si modelamos una <code>Persona</code> en el UML de un sistema universitario, abstraemos <code>legajo</code>, <code>nombre</code> e <code>inscribirseAMateria()</code>, y omitimos su grupo sanguíneo o talle de calzado; pero en un sistema hospitalario el grupo sanguíneo pasa a ser esencial.</li>
      <li><strong>Conexión con Clase y Objeto:</strong> Esa abstracción plasmada en la caja del Diagrama de Clases UML se convierte en la <strong>Clase</strong> (el molde o plantilla), a partir de la cual se instancian en memoria los <strong>Objetos</strong> concretos con su estado e identidad propios.</li>
      <li><strong>Conexión con Herencia:</strong> Cuando varias abstracciones comparten atributos y comportamientos comunes (ej. <code>Periodista</code>, <code>PersonalSeguridad</code> y <code>PersonalEclesiastico</code>), generalizamos lo común en una abstracción superior (la <strong>superclase</strong> <code>Huesped</code>) y dejamos en cada <strong>subclase</strong> solo lo específico, reutilizando código y habilitando polimorfismo.</li>
    </ul>`,
    followUpBridge: "Sumá un punto extra mencionando que UML permite visualizar tanto la estructura estática de esas abstracciones (Diagrama de Clases) como su comportamiento dinámico relevante al problema (Secuencia y Estados)."
  },
  {
    id: "adel-06-abstraccion-encapsulamiento-mismo",
    number: 6,
    kind: "vf",
    verdict: "FALSO",
    verdictType: "false",
    uva: "UVA 1",
    relatedTopicId: "uva1-pilares-ocultamiento",
    rawPrompts: [
      "La abstracción y encapsulamiento son lo mismo y constituyen una significativa característica de programación orientada a objetos. V o F."
    ],
    questionTitle: "V o F: «La abstracción y el encapsulamiento son lo mismo y constituyen una significativa característica de la POO».",
    trapAnalysis: "Enunciado 'mitad falso, mitad verdadero': la segunda mitad es cierta (ambas son características fundamentales de la POO), pero en lógica un <em>Y</em> con una afirmación falsa (<strong>«son lo mismo»</strong>) hace que toda la proposición sea <strong>FALSA</strong>.",
    modelAnswer: `<p><strong>FALSO.</strong> Si bien ambas son características pilares de la POO, <strong>NO son lo mismo</strong>; resuelven problemas distintos y complementarios:</p>
    <ul>
      <li><strong>Abstracción (nivel conceptual / qué modelar):</strong> Consiste en simplificar una entidad de la realidad quedándonos solo con sus aspectos esenciales para el problema e ignorando los detalles accesorios.</li>
      <li><strong>Encapsulamiento (nivel estructural / cómo empaquetar — Wirfs-Brock, 1990):</strong> Consiste en reunir dentro de una misma entidad o "cápsula" los datos (atributos) junto con las operaciones que actúan sobre esos datos (métodos). <em>(Y se complementa con el <strong>Ocultamiento</strong>, que protege ese estado interno con modificadores como <code>private</code> y acceso controlado).</em></li>
    </ul>`,
    followUpBridge: "Frase corta para cerrar: «Con la Abstracción decido QUÉ características me importan; con el Encapsulamiento meto esos datos y sus métodos JUNTOS en una cápsula; y con el Ocultamiento le pongo llave private a la cápsula»."
  },
  {
    id: "adel-07-grasp-solid-asociados-abstraccion-encapsulamiento",
    number: 7,
    kind: "oral",
    verdict: "PREGUNTA INTEGRADORA ESTRELLA",
    verdictType: "oral",
    uva: "UVA 1 y UVA 3",
    relatedTopicId: "uva3-grasp",
    rawPrompts: [
      "Quiere algo con los patrones GRASP y SOLID.",
      "¿Cómo se asocian a lo de abstracción y encapsulamiento?",
      "Características de la POO. Hablar de principios, buenas prácticas, acoplamiento, cohesión."
    ],
    questionTitle: "Pregunta Oral Integradora: ¿Cómo se asocian los patrones GRASP y los principios SOLID con Abstracción, Encapsulamiento, Cohesión y Acoplamiento?",
    trapAnalysis: "Esta es exactamente la pregunta de RELACIONES que separa un 4 raspando de un 9 o 10: el profesor no quiere que recites siglas aisladas, sino que expliques cómo GRASP y SOLID se apoyan en los pilares de UVA 1.",
    modelAnswer: `<p><strong>Guion estructurado en 3 puentes directos:</strong></p>
    <p><strong>1. Cómo se asocian con la ABSTRACCIÓN:</strong></p>
    <ul>
      <li><strong>SOLID — DIP (Inversión de Dependencias) y OCP (Abierto/Cerrado):</strong> Exigen que los módulos de alto y bajo nivel no se aten a clases concretas sino a <strong>abstracciones</strong> (interfaces o clases abstractas), permitiendo extender el sistema con nuevas clases sin modificar las existentes.</li>
      <li><strong>SOLID — ISP (Segregación de Interfaces) y SRP (Responsabilidad Única):</strong> Obligan a que cada abstracción sea limpia, compacta y represente <em>una única responsabilidad o rol</em>, sin mezclar conceptos irrelevantes para el cliente.</li>
      <li><strong>GRASP — Polimorfismo y Fabricación Pura:</strong> Polimorfismo trabaja sobre una abstracción común en vez de usar <code>if/switch</code> por tipo; Fabricación Pura crea una abstracción técnica artificial (ej. <code>RepositorioArchivo</code>) para no ensuciar las abstracciones del dominio real.</li>
    </ul>
    <p><strong>2. Cómo se asocian con el ENCAPSULAMIENTO (y Ocultamiento):</strong></p>
    <ul>
      <li><strong>GRASP — Experto en Información:</strong> Es el hijo directo del encapsulamiento: si una clase encapsula y oculta sus atributos, <em>ella misma debe tener el método que opera con esos datos</em>, en lugar de romper la cápsula sacando todo con getters para calcular afuera.</li>
      <li><strong>GRASP — Creador y Controlador:</strong> Creador encapsula la lógica de instanciación (<code>new</code>) dentro de quien compone al objeto; Controlador encapsula la coordinación de casos de uso separando la UI del modelo.</li>
      <li><strong>SOLID — LSP (Liskov):</strong> Exige que las subclases respeten las invariantes y el contrato encapsulado de la clase base.</li>
    </ul>
    <p><strong>3. El objetivo común → ALTA COHESIÓN y BAJO ACOPLAMIENTO (Diseño Bueno™):</strong><br>
    Todos los principios SOLID y patrones GRASP buscan que cada clase tenga responsabilidades internas fuertemente enfocadas (<strong>Alta Cohesión</strong>, vía SRP, Experto, Fabricación Pura) y dependa lo mínimo posible de los detalles internos de otras clases (<strong>Bajo Acoplamiento</strong>, vía Ocultamiento, DIP, Controlador e ISP).</p>`,
    followUpBridge: "Podés rematar con tu TPO: GestorAlojamiento (Controlador) habla con IRepositorio (Abstracción / DIP) implementado por RepositorioArchivo (Fabricación Pura / SRP), mientras Pedido (Experto / Encapsulamiento) calcula su propio total."
  },
  {
    id: "adel-08-jvm-paquete-crear-programas",
    number: 8,
    kind: "vf",
    verdict: "FALSO",
    verdictType: "false",
    uva: "UVA 2",
    relatedTopicId: "uva2-jvm-arquitectura",
    rawPrompts: [
      "La JVM es uno de los paquetes para crear programas en Java. V o F. ¿Qué es y qué función cumple?",
      "JVM, es uno de los paquetes para crear programas en Java. V o F."
    ],
    questionTitle: "V o F (¡Salió repetida!): «La JVM es uno de los paquetes para crear programas en Java» + ¿Qué es y qué función cumple?",
    trapAnalysis: "¡Trampa textual tomada directo de la diapositiva de UVA 2! La definición de <em>«paquete completo para crear programas en Java»</em> corresponde al <strong>JDK</strong>, ¡NO a la JVM!",
    modelAnswer: `<p><strong>FALSO.</strong></p>
    <ul>
      <li><strong>Por qué es falso:</strong> El paquete de herramientas de desarrollo destinado a <strong>crear, compilar (<code>javac</code>) y depurar</strong> programas en Java es el <strong>JDK (<em>Java Development Kit</em>)</strong>, mientras que el entorno que provee bibliotecas y <code>CLASSPATH</code> para hacerlos funcionar es el <strong>JRE (<em>Java Runtime Environment</em>)</strong>.</li>
      <li><strong>¿Qué es la JVM y qué función cumple?</strong> La <strong>JVM (<em>Java Virtual Machine</em>)</strong> es el <strong>motor virtual interno de ejecución</strong> (contenido dentro del JRE). Su función es recibir el código intermedio neutral <strong>Bytecode (<code>.class</code>)</strong> cargado por el <code>ClassLoader</code>, verificarlo y <strong>leerlo, interpretarlo o compilarlo Just-In-Time (JIT) a código de máquina nativo</strong> del Sistema Operativo y hardware subyacentes, gestionando además la memoria RAM (Stack, Class, Heap) junto con el <em>Memory Manager</em>, el <em>Garbage Collector</em> y el <em>Exception Handler</em>.</li>
    </ul>`,
    followUpBridge: "Acordate siempre el orden de inclusión de las tres siglas: JDK (crear/compilar) ⊃ JRE (entorno para correr + CLASSPATH) ⊃ JVM (motor que ejecuta el bytecode)."
  },
  {
    id: "adel-09-portabilidad-jvm-java-vs-python",
    number: 9,
    kind: "oral_vf",
    verdict: "OJO A LA PREPOSICIÓN + DIFERENCIA CON PYTHON",
    verdictType: "oral",
    uva: "UVA 2",
    relatedTopicId: "uva2-jvm-arquitectura",
    rawPrompts: [
      "Un sistema es portable cuando permite correr varios SO.",
      "¿Qué permite la JVM? ¿Qué es lo que hace característico de Java gracias a tener una máquina virtual?",
      "¿Qué característica tiene Java que gracias a la JVM no tienen otros lenguajes de POO como Python? (¿Polimorfismo? También que es un lenguaje de alta portabilidad)."
    ],
    questionTitle: "Portabilidad y JVM: V/F «Un sistema es portable cuando permite correr varios SO» y ¿qué le da la JVM a Java frente a Python?",
    trapAnalysis: "Dos trampas letales acá:<br>1) En el V/F leé con lupa si dice <em>«correr <strong>EN</strong> varios SO»</em> (<strong>Verdadero</strong>) o literal <em>«permite correr varios SO»</em> (<strong>Falso</strong>: quien hace correr varios SO es un hipervisor como VirtualBox; un programa portable es aquel que <strong>puede ejecutarse SOBRE distintos SO</strong> sin recompilar).<br>2) Frente a Python, una alumna tiró <em>«¿Polimorfismo?»</em> — ¡NO! Python también es OO y tiene polimorfismo. Lo distintivo de la arquitectura JVM es el modelo <strong>post-procesado con Bytecode universal + JIT</strong>.",
    modelAnswer: `<p><strong>1. Sobre Portabilidad (Independencia de Plataforma):</strong><br>
    Un programa o sistema de software es <strong>portable</strong> cuando el mismo artefacto compilado puede <strong>ejecutarse sobre diferentes plataformas de hardware y Sistemas Operativos</strong> (Windows, Linux, macOS) sin necesidad de reescribir ni recompilar su código fuente (<em>Write Once, Run Anywhere</em>).</p>
    <p><strong>2. ¿Qué hace característico a Java gracias a la JVM frente a otros lenguajes POO como Python (o C++)?</strong></p>
    <ul>
      <li><strong>NO es el polimorfismo ni la herencia</strong> (porque Python y C++ también son orientados a objetos y tienen polimorfismo).</li>
      <li>Lo característico de Java es ser un <strong>lenguaje post-procesado (compilado + interpretado/JIT a través de la JVM)</strong> que brinda <strong>alta portabilidad de binarios precompilados y verificados</strong>:
        <ol>
          <li>En Java, <code>javac</code> realiza primero una <strong>compilación estática estricta</strong> (chequeando tipos, modificadores <code>private</code> reales y excepciones comprobadas) y genera un formato intermedio estándar independiente del SO llamado <strong>Bytecode (<code>.class</code>)</strong>, sin necesidad de entregar el código fuente como ocurre habitualmente con scripts <code>.py</code> interpretados en Python.</li>
          <li>Luego, la <strong>JVM específica de cada SO</strong> carga ese mismo <code>.class</code> y usa su compilador <strong>JIT (<em>Just-In-Time</em>)</strong> para traducir el bytecode caliente a código máquina nativo de alto rendimiento, administrando memoria (<em>Garbage Collector</em>) e hilos nativos reales en paralelo sobre múltiples núcleos.</li>
        </ol>
      </li>
    </ul>`,
    followUpBridge: "Recordá este matiz que encanta en los finales: el archivo .class (Bytecode) ES portable/neutral; la JVM en sí NO es portable (se instala una JVM distinta para Windows, otra para Linux y otra para Mac para que tu .class sea 100% portable)."
  },
  {
    id: "adel-10-contratos-y-firmas-orden-parametros",
    number: 10,
    kind: "vf",
    verdict: "FALSO (+ 5 ELEMENTOS DE LA FIRMA)",
    verdictType: "false",
    uva: "UVA 1 y UVA 3",
    relatedTopicId: "uva1-clases-objetos",
    rawPrompts: [
      "En POO contratos y firmas son lo mismo estableciendo relación con los atributos entre objetos. V o F.",
      "En el caso de la firma además de los parámetros es necesario también saber... «el orden de los parámetros» (luego también el tipo de dato de cada parámetro, cuántos parámetros, su nombre, qué devolvería).",
      "Contrato: acuerdo de las obligaciones, precondiciones, garantías y postcondiciones que promete hacer cada clase que va a cumplir. Firma: cada función, parámetros que tiene, tipo, orden de los parámetros."
    ],
    questionTitle: "V o F: «En POO contratos y firmas son lo mismo estableciendo relación con los atributos entre objetos» + Definición exacta de Firma (¡ojo al ORDEN!) y Contrato.",
    trapAnalysis: "El V/F es doblemente falso: contratos y firmas <strong>NO son lo mismo</strong>, y refieren a las <strong>operaciones/métodos e interacción funcional</strong>, no a 'relacionar atributos entre objetos'. Y atención a la repregunta oral: ¡el profesor pide explícitamente nombrar <strong>EL ORDEN DE LOS PARÁMETROS</strong> dentro de la firma!",
    modelAnswer: `<p><strong>Veredicto V/F: FALSO.</strong> Ni son sinónimos ni vinculan atributos entre objetos.</p>
    <p><strong>Definiciones exactas validadas por el profesor en la mesa:</strong></p>
    <ul>
      <li><strong>Firma (<em>Signature</em>):</strong> Especificación formal del encabezado de cada método o función. Para definirla completamente debés nombrar sus <strong>5 componentes</strong>:
        <ol>
          <li><strong>Nombre</strong> del método/función.</li>
          <li><strong>Cantidad</strong> de parámetros que recibe.</li>
          <li><strong>Tipo de dato</strong> de cada parámetro.</li>
          <li><strong>ORDEN de los parámetros</strong> <em>(clave: <code>registrar(String, int)</code> tiene distinta firma que <code>registrar(int, String)</code>)</em>.</li>
          <li><strong>Tipo de retorno</strong> (qué valor devuelve, o <code>void</code>). <em>(Nota técnica Java: para sobrecargar métodos el compilador distingue nombre + cantidad/tipos/orden de parámetros; el retorno forma parte de la declaración pública completa del método).</em></li>
        </ol>
      </li>
      <li><strong>Contrato de Clase:</strong> Acuerdo formal de comportamiento que establece las <strong>obligaciones, precondiciones</strong> (qué datos y estados válidos exige recibir el método/constructor) y las <strong>garantías o postcondiciones</strong> (qué resultado e invariantes promete cumplir la clase).</li>
    </ul>`,
    followUpBridge: "Conectalo con UVA 3: la Firma gobierna la Sobrecarga (cambiar cantidad, tipo u ORDEN de parámetros) y la Sobrescritura (@Override exige igual firma); el Contrato gobierna el Principio de Sustitución de Liskov (la subclase debe cumplir las garantías prometidas por el padre)."
  },
  {
    id: "adel-11-todo-lenguaje-poo-assembler-python",
    number: 11,
    kind: "vf",
    verdict: "FALSO (EJEMPLO DEL PROFE: ASSEMBLER)",
    verdictType: "false",
    uva: "UVA 1 y UVA 2",
    relatedTopicId: "uva1-origen-filosofia",
    rawPrompts: [
      "Todo lenguaje de programación puede utilizar la POO. V o F.",
      "V o F: Python para modelar un videojuego, y hablar de otros lenguajes más. «Según el profe: hay lenguajes más duros que no, como Assembler que es de bajo nivel»."
    ],
    questionTitle: "V o F: «Todo lenguaje de programación puede utilizar la POO» + Python en videojuegos y lenguajes que NO soportan POO (criterio exacto del profesor).",
    trapAnalysis: "La palabra absoluta <strong>«Todo»</strong> vuelve falsa la afirmación. ¡Usá el ejemplo textual que dio el profesor en la mesa: <strong>Assembler (lenguaje ensamblador de bajo nivel)</strong>!",
    modelAnswer: `<p><strong>1. «Todo lenguaje de programación puede utilizar la POO» → FALSO.</strong><br>
    No todos los lenguajes soportan el paradigma orientado a objetos, ni la POO es el único paradigma para resolver todo tipo de problema informático:</p>
    <ul>
      <li><strong>Lenguajes de bajo nivel ("más duros"):</strong> Como destacó el profesor, <strong>Assembler (Ensamblador)</strong> opera directamente con registros del procesador, direcciones de memoria e instrucciones de máquina; no posee clases, objetos, herencia ni polimorfismo nativos.</li>
      <li><strong>Otros paradigmas sin POO nativa:</strong> Lenguajes puramente imperativos/estructurados clásicos (como <strong>C estándar</strong>, Fortran 77 o COBOL clásico), funcionales puros (Haskell) o declarativos de consulta (SQL).</li>
    </ul>
    <p><strong>2. Sobre Python para modelar un videojuego vs. otros lenguajes POO:</strong><br>
    • <strong>Python</strong> SÍ es multiparadigma y soporta POO completa (clases, objetos, polimorfismo y herencia múltiple), por lo que <strong>sí permite modelar un videojuego</strong> (por ejemplo juegos 2D, lógica o prototipos con <em>Pygame</em>), tal como vimos en los ejemplos de UADE Connect.<br>
    • Sin embargo, al comparar lenguajes POO en la industria del videojuego: <strong>C++</strong> (Unreal Engine) y <strong>C#</strong> (Unity) dominan en motores 3D de alta exigencia gráfica por su velocidad y control de memoria, y <strong>Java</strong> demostró su potencia multiplataforma sobre la JVM en juegos masivos como <strong>Minecraft</strong> (ejemplo oficial de herencia con la clase <code>Pico</code> en UVA 1).</p>`,
    followUpBridge: "Si te pide la línea histórica de lenguajes POO de UVA 1.3: años 60 Simula (origen) → años 70 Smalltalk (POO puro) → años 80/90 C++ y Java (popularización) y lenguajes modernos multiparadigma como Python y C#."
  },
  {
    id: "adel-12-atributos-cualitativos-cuantitativos",
    number: 12,
    kind: "vf",
    verdict: "VERDADERO (+ DEFINIR AMBOS TIPOS)",
    verdictType: "true",
    uva: "UVA 1 y UVA 2",
    relatedTopicId: "uva1-clases-objetos",
    rawPrompts: [
      "V o F: Se define como atributos en POO a las variables definidas dentro de una clase que representan el estado, las características o los datos cualitativos y cuantitativos de un objeto. (Verdadero) -> Definir atributo cuantitativo y cualitativo."
    ],
    questionTitle: "V o F: «Se define como atributos en POO a las variables definidas dentro de una clase que representan el estado, las características o los datos cualitativos y cuantitativos de un objeto» + Definir cualitativo y cuantitativo.",
    trapAnalysis: "¡Esta sí es <strong>VERDADERA</strong>! Coincide con la definición oficial de UVA 1.6 agregando la clasificación estadística/descriptiva de los datos del estado en cualitativos y cuantitativos, que luego el profesor repregunta oralmente.",
    modelAnswer: `<p><strong>VERDADERO.</strong> Los atributos son las variables declaradas dentro de una clase que conforman el <strong>estado</strong> de cada instancia, modelando tanto sus características descriptivas como sus magnitudes medibles.</p>
    <p><strong>Repregunta oral — Diferencia entre Atributo Cualitativo y Atributo Cuantitativo:</strong></p>
    <ul>
      <li><strong>Atributo Cualitativo (de <em>cualidad</em>):</strong> Representa una propiedad descriptiva, categoría, clasificación nominal o condición no numérica del objeto (no tiene sentido sumarlos o promediarlos matemáticamente).<br>
      <em>Ejemplos en Java:</em> <code>private String nombre = "Ana";</code>, <code>private String raza = "Caniche";</code>, <code>private EstadoHabitacion estado = EstadoHabitacion.DISPONIBLE;</code> (<code>enum</code>), <code>private boolean esPremium = true;</code>.</li>
      <li><strong>Atributo Cuantitativo (de <em>cantidad</em>):</strong> Representa una magnitud numérica medible o contable sobre la que sí pueden realizarse operaciones matemáticas o comparaciones de orden numérico (puede ser <em>discreto</em> con enteros como <code>int</code>/<code>long</code>, o <em>continuo</em> con decimales como <code>double</code>/<code>float</code>).<br>
      <em>Ejemplos en Java:</em> <code>private int edad = 25;</code>, <code>private int numeroAsientos = 180;</code> (discretos); <code>private double altura = 1.65;</code>, <code>private double sueldo = 950000.50;</code> (continuos).</li>
    </ul>`,
    followUpBridge: "Conectalo con Ocultamiento (UVA 1.3) y Tipos de Datos (UVA 1.8 / UVA 2): tanto los atributos cualitativos como los cuantitativos deben declararse private para proteger el estado, usando primitivos (int, double, boolean) o referencias/Wrappers/Enums (String, Integer, EstadoHabitacion)."
  }
];
