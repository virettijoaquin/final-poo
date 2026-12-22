window.STUDY_DATA = window.STUDY_DATA || { uvas: [], roadmap: [], adelantado: [], resumen: [] };

window.STUDY_DATA.resumen = [
  {
    uvaId: "uva1",
    number: "UVA 1",
    title: "POO Base, Pilares, UML 2.5 y Relaciones",
    oneLiner: "Modelamos lo esencial de la realidad (Abstracción) en moldes (Clases, hijas de Object) para crear instancias (Objetos) cápsula con datos protegidos (Ocultamiento), conectados por mensajes y diagramados en UML.",
    mnemonics: [
      "P.I.N.M.O.: Plantillas, Instancias, Nada (null), Modelo superior (Object), Operaciones",
      "A-E-O: Abstracción = Filtro · Encapsulamiento = Frasco · Ocultamiento = Guardia (private)",
      "Rombo Blanco ◇ = Agregación (libre) · Rombo Negro ◆ = Composición (mueren juntos)"
    ],
    essentials: [
      {
        term: "Origen e Historia",
        core: "Presocráticos ('las cosas son cosas') + Platón (moldes jerárquicos → Clase raíz suprema Object). Años 60 Simula → 70 Smalltalk → 80/90 C++ y Java. No todo lenguaje soporta POO (ej. Assembler es de bajo nivel y no tiene POO)."
      },
      {
        term: "Clase vs. Objeto",
        core: "Clase = molde/plantilla abstracta (tipo de dato). Objeto = instancia concreta en memoria con Estado (atributos cualitativos como String/enum y cuantitativos como int/double), Comportamiento (métodos) e Identidad."
      },
      {
        term: "Mensaje ≠ Método ≠ Evento",
        core: "Mensaje = pedido directo a un receptor (p.saludar()). Método = código interno que lo ejecuta. Evento = aviso asíncrono de cambio/clic (solo dispara acción si hay un listener escuchando)."
      },
      {
        term: "Firma ≠ Contrato",
        core: "Firma (5 datos): nombre + cantidad + tipo + ORDEN de parámetros (+ retorno). Contrato: obligaciones, precondiciones exigidas y garantías/postcondiciones prometidas por la clase (toda clase define contrato, no solo las interfaces)."
      },
      {
        term: "Abstracción vs. Encapsulamiento vs. Ocultamiento",
        core: "NO son lo mismo. Abstracción: quedarse solo con lo relevante al problema (por eso en UML dibujás solo eso). Encapsulamiento (Wirfs-Brock): meter datos + métodos en una misma cápsula. Ocultamiento: cerrar atributos con private y exponer getters/setters/métodos validados."
      },
      {
        term: "Herencia y Polimorfismo",
        core: "Herencia: subclase reutiliza y especializa a superclase (extends). Java tiene Herencia Simple en clases (1 solo padre) y simula Herencia Compuesta con múltiples interfaces (implements A, B). Polimorfismo: distintos objetos responden a su manera al mismo mensaje (se logra con herencia + @Override, clases abstractas, interfaces o sobrecarga)."
      },
      {
        term: "Cohesión y Acoplamiento",
        core: "Cohesión = enfoque interno ADENTRO de la clase (buscar ALTA ↑). Acoplamiento = dependencia AFUERA entre clases (buscar BAJO ↓). Alta Cohesión + Bajo Acoplamiento = Bueno™; al revés = Malo™."
      },
      {
        term: "UML 2.5 (Booch, Rumbaugh, Jacobson → OMG)",
        core: "2 ramas: 1) Estructura/Estáticos (Clases, Objetos, Paquetes, Componentes, Despliegue, Estructura Compuesta); 2) Comportamiento/Dinámicos → Conductuales (Casos de Uso, Actividad, Máquina de Estados [ciclo de 1 objeto ante eventos]) e Interacción (Secuencia [mensajes cronológicos entre varios objetos], Comunicación, Tiempos, Global)."
      },
      {
        term: "Relaciones: Cardinalidad · Direccionalidad · Ordinalidad",
        core: "Cardinalidad: cuántos con cuántos (1..1, 1..N, N..M). Direccionalidad (¡sí importa!): Unidireccional (A→B, menor acoplamiento) vs. Bidireccional (A↔B, conocimiento mutuo). Ordinalidad: Agregación ◇ ('usa', la parte sobrevive sola: Biblioteca-Libro) vs. Composición ◆ ('dueño', nacen y mueren juntos: Casa-Habitación, Persona-Corazón)."
      },
      {
        term: "Primitivos vs. Wrappers y Constructor vs. Destructor",
        core: "Primitivos (int, double, boolean: 8 en minúscula, Stack, no son objetos, sin null) vs. Wrappers (Integer, Character, Double: objetos en Heap, obligatorios en ArrayList<>). Constructor: mismo nombre que clase, SIN retorno (ni void). En Java NO hay destructor (~Clase de C++): la RAM Heap la limpia el Garbage Collector."
      }
    ],
    traps: [
      "FALSO que Mensaje y Evento sean lo mismo.",
      "FALSO que solo con Interfaces haya polimorfismo o contratos.",
      "FALSO que el sentido (direccionalidad) de una relación no importe.",
      "En UML: triángulo vacío apunta al PADRE; rombo (◇ o ◆) va pegado al TODO/DUEÑO."
    ]
  },
  {
    uvaId: "uva2",
    number: "UVA 2",
    title: "Arquitectura Java (JDK/JRE/JVM), Memoria, Sintaxis y Arreglos",
    oneLiner: "Java compila .java a Bytecode (.class) portable con el JDK y lo ejecuta en cada SO mediante la JVM (dentro del JRE + CLASSPATH), separando Stack (locales/primitivos/flechas) de Heap (objetos/arreglos).",
    mnemonics: [
      "JDK (Crear/javac) ⊃ JRE (Correr/CLASSPATH) ⊃ JVM (Motor Bytecode + JIT)",
      "RAM: Class (planos + static) · Stack (métodos + primitivos + punteros) · Heap (new Objetos/Arreglos + GC)",
      "Tamaño: arr.length (arreglo) · str.length() (String) · lista.size() (Colección)"
    ],
    essentials: [
      {
        term: "JDK vs. JRE vs. JVM y Portabilidad",
        core: "JDK = paquete completo para CREAR/compilar (javac). JRE = entorno para EJECUTAR (librerías + acceso a variable del SO CLASSPATH). JVM = motor virtual que lee/interpreta/compila JIT el Bytecode (.class) al SO. Frente a Python, la JVM le da a Java post-procesamiento: Bytecode precompilado/verificado de alta portabilidad + JIT nativo sin entregar código fuente."
      },
      {
        term: "Flujo en 4 Etapas",
        core: "1) .java → javac → .class (Bytecode portable; la JVM NO es portable, hay una por SO). 2) ClassLoader carga .class en el JRE. 3) Operan JIT, Garbage Collector, Exception Handler y Memory Manager. 4) RAM (Stack, Class, Heap) → SO/Hardware."
      },
      {
        term: "Memoria y Primitivos vs. Referencias",
        core: "Primitivo guarda el valor directo. Variable de referencia es un APUNTADOR en el Stack que guarda la dirección del objeto en el Heap (ej. #08712) o null. Hacer a = b copia la dirección (apuntan al mismo objeto); a == b compara direcciones, no contenido."
      },
      {
        term: "Nomenclatura y Anatomía",
        core: "Si un nombre requiere comentario, está mal puesto. PascalCase (Clases/Interfaces), camelCase (métodos/variables), SCREAMING_SNAKE_CASE (constantes static final); kebab-case es ilegal en Java. Entrada: public (visible a JVM) static (sin hacer new previo) void (sin retorno) main(String[] args)."
      },
      {
        term: "50 Palabras Reservadas, static y Casteo",
        core: "Todas en minúscula (String NO es reservada, es clase; const y goto están reservadas pero prohibidas → se usa final). static = de clase (1 copia en área Class, NO puede usar this). Instancia = 1 copia por objeto en Heap. Local = en Stack, sin valor por defecto. break corta ciclo; continue salta a la siguiente vuelta. Casteo implícito (int→double) vs. explícito ((int) 9.9)."
      },
      {
        term: "Arreglos (Arrays)",
        core: "Objeto en el Heap de tamaño FIJO/inmutable, elementos del mismo tipo en memoria CONTIGUA, índices 0 a N-1. OJO: 'new Computadora[10]' crea SOLO el arreglo con 10 null (0 computadoras creadas aún). Tamaño de 2 formas: propiedad arr.length (sin paréntesis) o Array.getLength(arr) (java.lang.reflect.Array)."
      }
    ],
    traps: [
      "FALSO que la JVM sea 'el paquete para crear programas' (ese es el JDK).",
      "Un sistema portable es el que puede correr SOBRE varios SO sin recompilar (no el que 'hace correr varios SO').",
      "new Objeto[10] deja las 10 celdas en null: llamar arr[0].metodo() tira NullPointerException."
    ]
  },
  {
    uvaId: "uva3",
    number: "UVA 3",
    title: "Sobrecarga, Sobrescritura, GRASP y SOLID",
    oneLiner: "Sobrecarga elige en compilación por cambiar parámetros; Sobrescritura (@Override) elige en ejecución según el objeto real en el Heap. GRASP reparte responsabilidades y SOLID desacopla con abstracciones.",
    mnemonics: [
      "SobreCARGA = cambia CARGA de parámetros (Compilación) · SobreESCRITURA = REESCRIBE igual firma en hija (Ejecución)",
      "Promoción: byte → short → int (← char) → long → float → double",
      "GRASP (6): Experto · Creador · Controlador · Alta Cohesión/Bajo Acopl. · Polimorfismo · Fabricación Pura"
    ],
    essentials: [
      {
        term: "Sobrecarga (Overloading) — Tiempo de Compilación",
        core: "Mismo nombre en la misma clase, DISTINTA firma de parámetros (cambia cantidad, tipos u orden). Cambiar solo el retorno NO compila. Se resuelve en COMPILACIÓN porque javac ya ve en el código qué parámetros pasaste. Si no coincide exacto, promociona hacia arriba (byte→short→int→long→float→double y char→int)."
      },
      {
        term: "Sobrescritura (Overriding, @Override) — Tiempo de Ejecución",
        core: "Subclase redefine un método heredado con EXACTAMENTE LA MISMA FIRMA. Se resuelve en EJECUCIÓN porque si tenés 'Animal a = ...; a.hablar();', javac no sabe qué hija nacerá; recién en vivo la JVM mira el objeto real en el Heap. Constructores, static, private y final NO se sobrescriben."
      },
      {
        term: "Interfaz vs. Clase Abstracta",
        core: "Interfaz (implements): contrato puro; sus métodos normales NO tienen cuerpo (terminan en ';', salvo default/static de Java 8+); permite implementar varias. Clase abstracta (extends): no instanciable, pero SÍ puede tener atributos de estado, constructores y métodos con y sin cuerpo (solo 1 padre)."
      },
      {
        term: "Los 6 GRASP (Buenas prácticas de asignación de responsabilidades)",
        core: "1) Experto: calcula quien tiene los datos (aplica encapsulamiento). 2) Creador: hace 'new A' quien compone/contiene a A. 3) Controlador: recibe eventos de la UI y delega al modelo (no en el botón). 4) Alta Cohesión / Bajo Acoplamiento: brújula general. 5) Polimorfismo: métodos polimórficos en vez de if/switch por tipo. 6) Fabricación Pura: clase técnica inventada fuera del dominio (ej. RepositorioArchivo) para no ensuciar la cohesión del Experto."
      },
      {
        term: "Los 5 Principios SOLID",
        core: "• S (SRP): 1 clase = 1 sola responsabilidad / 1 sola razón para cambiar.\n• O (OCP): abierto a extensión (agregar subclases nuevas), cerrado a modificación (no abrir y romper código viejo).\n• L (Liskov): toda clase hija debe poder sustituir a su clase padre sin romper el programa ni contradecir su contrato (ej. Pingüino no debe heredar volar()).\n• I (ISP): muchas interfaces chicas y específicas en vez de una interfaz gigante con métodos que no usás.\n• D (DIP): negocio (alto nivel) y detalle técnico (bajo nivel, ej. TXT) NO se atan entre sí; ambos dependen de una interfaz en el medio (ej. IRepositorio)."
      }
    ],
    traps: [
      "GRASP significa General Responsibility Assignment Software Patterns, pero la cátedra remarca que son buenas prácticas/principios para asignar responsabilidades.",
      "GRASP y SOLID se asocian a Abstracción (interfaces en DIP/OCP/ISP) y Encapsulamiento (Experto opera sus propios datos ocultos) para lograr Alta Cohesión y Bajo Acoplamiento."
    ]
  },
  {
    uvaId: "uva4",
    number: "UVA 4",
    title: "Colecciones (List, Set, Map), equals/hashCode y Ordenamiento",
    oneLiner: "Estructuras dinámicas de objetos: List (índice + duplicados), Set (sin duplicados) y Map (clave única → valor, fuera de Collection), sustentadas en equals/hashCode y ordenadas con Comparable o Comparator.",
    mnemonics: [
      "Prefijos en Set y Map: Hash = Rápido O(1) sin orden · LinkedHash = Orden inserción · Tree = Ordenado ascendente",
      "equals true ⟹ MISMO hashCode obligatorio (pero mismo hashCode puede ser colisión)",
      "Comparable = adentro (compareTo 1) · Comparator = árbitro afuera (compare 2) → (- , 0 , +)"
    ],
    essentials: [
      {
        term: "List vs. Set vs. Map + Iterator",
        core: "De Collection heredan List y Set; Map NO hereda de Collection. List (ordenada por posición, admite duplicados: ArrayList rápido en get(i); LinkedList rápido insertando extremos; Vector sincronizado). Set (SIN duplicados: HashSet, LinkedHashSet, TreeSet). Map (pares put(clave, valor) con clave única, keySet(), values(): HashMap, LinkedHashMap, TreeMap). Iterator recorre cualquier Collection con hasNext() y next()."
      },
      {
        term: "Contrato equals() y hashCode()",
        core: "Heredados de Object (por defecto comparan dirección ==). Reglas equals: Simetría, Transitividad, Consistencia. hashCode devuelve int para ubicar el bucket en HashSet/HashMap (se combina con primo 31). Ley sagrada: si sobrescribís equals, debés sobrescribir hashCode para que objetos iguales vayan al mismo bucket."
      },
      {
        term: "Comparable<T> vs. Comparator<T>",
        core: "Retornan: < 0 si primero es menor, 0 si iguales, > 0 si mayor. Comparable: orden natural único ADENTRO de la clase con compareTo(otro) → Collections.sort(lista). Comparator: criterios múltiples AFUERA en clase separada con compare(a, b) sin tocar la clase original (cumple OCP) → Collections.sort(lista, new MiComparator())."
      }
    ],
    traps: [
      "FALSO que Map herede de Collection.",
      "FALSO que si dos objetos tienen igual hashCode deban ser iguales en equals() (eso es una colisión válida).",
      "Si en Persona escribís equals(Persona p) en vez de equals(Object o), sobrecargaste por error y HashSet falla."
    ]
  },
  {
    uvaId: "uva5",
    number: "UVA 5",
    title: "Manejo de Excepciones en Java",
    oneLiner: "Evento en ejecución que corta el flujo normal; tratarlas con try-catch-finally evita caídas y da robustez, distinguiendo Checked (obligatorias en javac) de Unchecked (errores lógicos en runtime).",
    mnemonics: [
      "Checked = Compilador Chequea (IOException) · Unchecked = Runtime lógico (NullPointer, Arithmetic)",
      "throw (sin s) = dispara adentro (throw new ...) · throws (con s) = avisa en la firma",
      "En múltiples catch: SIEMPRE la Hija específica arriba y el Padre general abajo"
    ],
    essentials: [
      {
        term: "Checked vs. Unchecked",
        core: "Checked (Comprobadas): javac obliga a capturar (try-catch) o declarar (throws), ej. IOException, FileNotFoundException, InterruptedException. Unchecked (No comprobadas, hijas de RuntimeException): fallos lógicos en ejecución, ej. NullPointerException, ArithmeticException, IllegalArgumentException, ArrayIndexOutOfBoundsException."
      },
      {
        term: "try - catch - finally",
        core: "try: código riesgoso. catch: manejo específico del error. finally: se ejecuta SIEMPRE (haya o no excepción) para cerrar recursos (ej. if (br != null) br.close() con su propio try-catch)."
      },
      {
        term: "Las 4 Buenas Prácticas de Cátedra",
        core: "1) Capturar excepciones específicas (no Exception genérica). 2) Jamás dejar un catch vacío. 3) Lanzar con 'throw new ...' cuando violan precondiciones (ej. saldo < 0). 4) Crear excepciones personalizadas extendiendo Exception o RuntimeException y llamando super(mensaje)."
      }
    ],
    traps: [
      "Si ponés catch (Exception e) arriba de catch (IOException e), NO compila (código inalcanzable).",
      "Si declarás BufferedReader br adentro del try, no es visible en finally (declaralo afuera en null, o usá try-with-resources)."
    ]
  },
  {
    uvaId: "uva6",
    number: "UVA 6",
    title: "Entrada/Salida (I/O), Swing (MVC) e Hilos",
    oneLiner: "Archivos binarios (Stream) o texto (Reader/Writer) con buffer y cierre automático; pantallas multiplataforma Swing ordenadas con Layouts y MVC; y multitarea con Hilos iniciados con start() y protegidos con synchronized.",
    mnemonics: [
      "...Stream = Bytes · ...Reader/Writer = Caracteres (Texto) + try-with-resources cierra solo",
      "Layouts Swing: Flow (fila) · Border (5 zonas N/S/E/O/Centro) · Grid (grilla) + MVC",
      "Hilos: start() CREA hilo nuevo · run() directo NO crea hilo · synchronized frena Race Conditions"
    ],
    essentials: [
      {
        term: "Flujos E/S (I/O), Buffering y try-with-resources",
        core: "Bytes: InputStream / OutputStream (FileInputStream/FileOutputStream). Caracteres/Texto: Reader / Writer (FileReader/FileWriter). Lanzan IOException (Checked). Mejores prácticas: Buffering (BufferedReader mejora velocidad agrupando en RAM y da readLine()) + try-with-resources ('try (BufferedReader br = ...)') que cierra solo sin finally largo."
      },
      {
        term: "Java Swing (JFC) y Arquitectura MVC",
        core: "Corre sobre la JVM (multiplataforma y más rico que AWT). Contenedores: JFrame (ventana principal) y JPanel (panel agrupador). Controles heredan de JComponent (JButton, JLabel, JTextField, JComboBox). Layouts: FlowLayout (línea izq→der), BorderLayout (Norte, Sur, Este, Oeste, Centro), GridLayout (matriz fija). MVC: Modelo (datos/negocio), Vista (GUI), Controlador (escucha eventos y coordina)."
      },
      {
        term: "Hilos (Threads): Concurrencia, Creación y Problemas",
        core: "Unidad mínima de ejecución dentro de un proceso (Stack propio, Heap compartido). Concurrencia (gestionar varias tareas a la vez) ≠ Paralelismo (correr físicamente al mismo tiempo en multinúcleo). Creación: extends Thread o implements Runnable (mejor: no gasta la herencia simple). Inicio OBLIGATORIO con start() (llamar run() directo corre secuencial en el mismo hilo). Thread.sleep() lanza InterruptedException. Problemas: Race Condition, Deadlock, Starvation → se controlan con synchronized."
      }
    ],
    traps: [
      "Llamar hilo.run() compila pero NO abre un nuevo hilo: siempre se inicializa con hilo.start().",
      "Elegir implements Runnable sobre extends Thread aprovecha que Java solo tiene herencia simple de clases."
    ]
  }
];
