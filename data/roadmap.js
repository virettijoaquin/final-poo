window.STUDY_DATA = window.STUDY_DATA || { uvas: [], roadmap: [] };

window.STUDY_DATA.roadmap = [
  {
    id: "uva1",
    number: "UVA 1",
    title: "Introducción a la POO y UML",
    source: "1.md",
    status: "loaded",
    summary: "Orígenes filosóficos (presocráticos y Platón), historia (Simula a Java), clase/objeto, abstracción, encapsulamiento vs. ocultamiento, cohesión y acoplamiento, herencia simple/compuesta, polimorfismo, UML 2.5 completo (14 diagramas y 3 principales), cardinalidad, direccionalidad, agregación vs. composición, primitivos vs. wrappers, constructores vs. destructores."
  },
  {
    id: "uva2",
    number: "UVA 2",
    title: "Funcionamiento de los Lenguajes POO (Java, JVM y Arreglos)",
    source: "1.md",
    status: "loaded",
    summary: "Plataforma Java (JDK, JRE, JVM, JIT, ClassLoader, Garbage Collector, CLASSPATH), áreas de memoria (Stack, Heap, Class), tipos primitivos vs. referencias, convenciones de nomenclatura y estilos de casing, estructura de un programa, las 50 palabras reservadas, static vs. instancia, control de flujo, casteo y arreglos (primitivos, referencias, .length y Array.getLength)."
  },
  {
    id: "uva3",
    number: "UVA 3",
    title: "Sobrecarga, Sobrescritura, Patrones GRASP y Principios SOLID",
    source: "2.md",
    status: "loaded",
    summary: "Sobrecarga (overloading) y reglas de promoción/casteo automático, sobrescritura (@Override), traducción de UML a Java, los 6 patrones GRASP (Experto, Creador, Controlador, Alta Cohesión/Bajo Acoplamiento, Polimorfismo, Fabricación Pura) y los 5 principios SOLID (SRP, OCP, LSP, ISP, DIP)."
  },
  {
    id: "uva4",
    number: "UVA 4",
    title: "Framework de Colecciones, Igualdad y Ordenamiento",
    source: "2.md",
    status: "loaded",
    summary: "Jerarquía Collection (List: ArrayList, LinkedList, Vector; Set: HashSet, TreeSet, LinkedHashSet) y Map (HashMap, TreeMap, LinkedHashMap), Iterator, contratos y reglas de equals() y hashCode() (primo 31), ordenamiento natural (Comparable) y personalizado (Comparator) + LinkedList<Auto>."
  },
  {
    id: "uva5",
    number: "UVA 5",
    title: "Manejo de Excepciones en Java",
    source: "3.md",
    status: "loaded",
    summary: "Anatomía de excepciones, Checked (IOException, FileNotFoundException) vs. Unchecked (NullPointerException, ArithmeticException), bloques try-catch-finally, throw vs. throws, los 3 casos prácticos oficiales, excepciones personalizadas y cierre seguro de recursos."
  },
  {
    id: "uva6",
    number: "UVA 6",
    title: "Entrada/Salida (I/O), Entorno Gráfico Swing (MVC) e Hilos",
    source: "3.md",
    status: "loaded",
    summary: "Flujos de bytes (InputStream/OutputStream) y caracteres (Reader/Writer), buffering y try-with-resources; Java Swing (JComponent, JFrame, JPanel, Flow/Border/GridLayout) con arquitectura MVC; Hilos (Thread vs. Runnable, start() vs. run(), concurrencia vs. paralelismo, synchronized, deadlock, starvation, race conditions)."
  },
  {
    id: "tpo",
    number: "TPO Final",
    title: "Integración Total de las 6 UVAs — Caso Real TPO (Alojamiento)",
    source: "3.md",
    status: "loaded",
    summary: "Matriz maestra y código integrador conectando las 6 UVAs sobre el proyecto del Grupo 5 (Gestión de Alojamiento): Huesped abstracta, EstadoHabitacion, Composición vs. Agregación, GRASP, SOLID (DIP + IRepositorio), Map/TreeSet, Excepciones e I/O en archivos TXT."
  }
];
