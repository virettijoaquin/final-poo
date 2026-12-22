window.STUDY_DATA = window.STUDY_DATA || { uvas: [], roadmap: [] };

window.STUDY_DATA.uvas.push({
  id: "uva6",
  number: "UVA 6",
  title: "Entrada/Salida (E/S), Entorno Gráfico Swing (MVC) e Hilos",
  subtitle: "Flujos de bytes y caracteres con buffering y try-with-resources, interfaces gráficas Swing con Layout Managers y patrón MVC, y programación concurrente con Hilos.",
  sourceFile: "3.md",
  bibliography: [
    "ORACLE JAVA Documentación Oficial — Los Tutoriales de Java (I/O, Swing JFC y Concurrencia)"
  ],
  cheatSheetSummary: "<strong>Mapa mental express de UVA 6:</strong> 1) <strong>E/S (I/O):</strong> flujos de <em>bytes</em> (<code>InputStream</code> / <code>OutputStream</code>) para binarios crudos y de <em>caracteres</em> (<code>Reader</code> / <code>Writer</code>) para texto, optimizados con <strong>Buffering</strong> y cerrados automáticamente con <strong><code>try-with-resources</code></strong>. 2) <strong>Swing (JFC):</strong> GUI multiplataforma sobre la JVM con contenedores (<code>JFrame</code>, <code>JPanel</code>), componentes hijos de <code>JComponent</code>, <strong>Layout Managers</strong> (<code>FlowLayout</code>, <code>BorderLayout</code>, <code>GridLayout</code>) y arquitectura <strong>MVC</strong>. 3) <strong>Hilos:</strong> unidad mínima de ejecución dentro de un proceso; creados con <code>extends Thread</code> o <code>implements Runnable</code>, arrancados SIEMPRE con <strong><code>start()</code></strong> (nunca llamando directo a <code>run()</code>) y sincronizados con <strong><code>synchronized</code></strong> para evitar <em>Race Conditions, Deadlocks y Starvation</em>.",
  topics: [
    {
      id: "uva6-io",
      code: "6.1",
      title: "Flujos de Entrada/Salida (E/S): Bytes vs. Caracteres, Buffering y try-with-resources",
      tags: ["InputStream", "OutputStream", "Reader", "Writer", "BufferedReader", "try-with-resources", "IOException"],
      highYield: true,
      story: {
        title: "Las cañerías de agua cruda vs. las de texto, y el carrito de supermercado (Buffer)",
        content: `<p>Un <strong>Flujo (Stream)</strong> en Java es una cañería conectada entre tu programa y el exterior (un archivo en disco o la red): si trae datos hacia tu programa es de <strong>Entrada</strong>; si saca datos hacia afuera es de <strong>Salida</strong>.</p>
        <p>Ahora bien, hay dos tipos de cañerías: si vas a mandar una foto JPG o un PDF binario, usás la cañería cruda de <strong>Bytes (<code>InputStream</code> / <code>OutputStream</code>)</strong>. Si vas a leer o guardar un archivo <code>.txt</code> o <code>.csv</code> con tildes y eñes (como la persistencia del TPO), usás la cañería inteligente de <strong>Caracteres (<code>Reader</code> / <code>Writer</code>)</strong>.</p>
        <p>¿Y qué es el <strong>Buffering</strong>? Ir al disco rígido byte por byte es como ir al supermercado a comprar 20 huevos haciendo 20 viajes de a 1 huevo en la mano: lentísimo. Envolver el flujo en un <strong><code>BufferedReader</code></strong> es llevar un maple/carrito: hace un solo viaje al disco, trae un bloque grande a memoria RAM y te los va entregando al instante. Y con <strong><code>try-with-resources</code></strong>, la puerta del depósito se cierra sola al salir sin escribir todo aquel <code>finally</code> gigante.</p>`
      },
      technical: {
        content: `<p><strong>1. Clasificación de Flujos de E/S en <code>java.io</code>:</strong></p>
        <ul>
          <li><strong>Por dirección:</strong> Flujos de <em>Entrada</em> (leen desde una fuente externa hacia el programa) y Flujos de <em>Salida</em> (escriben desde el programa hacia un destino).</li>
          <li><strong>Por tipo de unidad transportada (las 4 clases base abstractas):</strong></li>
        </ul>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Familia</th><th>Clases Base Abstractas</th><th>Implementaciones de Archivos</th><th>Cuándo Usarlos</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Flujos de Bytes</strong><br><em>(8 bits crudos)</em></td>
                <td><code>InputStream</code> (lectura)<br><code>OutputStream</code> (escritura)</td>
                <td><code>FileInputStream</code><br><code>FileOutputStream</code></td>
                <td>Datos binarios puros: imágenes, audio, PDFs, archivos arbitrarios byte a byte.</td>
              </tr>
              <tr>
                <td><strong>Flujos de Caracteres</strong><br><em>(Unicode 16 bits)</em></td>
                <td><code>Reader</code> (lectura)<br><code>Writer</code> (escritura)</td>
                <td><code>FileReader</code><br><code>FileWriter</code></td>
                <td>Archivos de texto plano (<code>.txt</code>, <code>.csv</code>, JSON, persistencia del TPO).</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>2. Excepciones y las 3 Mejores Prácticas Modernas (UVA 6.1):</strong></p>
        <ol>
          <li><strong>Manejo obligatorio de <code>IOException</code>:</strong> Excepción comprobada (Checked) más común en toda operación de E/S.</li>
          <li><strong>Uso de <code>try-with-resources</code>:</strong> Sintaxis <code>try (Recurso r = new ...) { ... }</code> que <strong>cierra automáticamente</strong> cualquier recurso que implemente <code>AutoCloseable</code> / <code>Closeable</code> al terminar el bloque (haya o no excepción), eliminando el boilerplate propenso a errores del <code>finally</code> manual.</li>
          <li><strong>Buffering (Amortiguamiento en memoria):</strong> Envolver flujos base en <code>BufferedInputStream</code> / <code>BufferedOutputStream</code> o <code>BufferedReader</code> / <code>BufferedWriter</code> para agrupar accesos físicos a disco y multiplicar el rendimiento (además <code>BufferedReader</code> habilita <code>readLine()</code>).</li>
          <li><strong>Evitar bloqueo y fuga de recursos:</strong> Garantizar siempre el cierre para no dejar archivos bloqueados en el Sistema Operativo.</li>
        </ol>`
      },
      examTrap: `<p><strong>Regla nemotécnica infalible para no mezclar las 4 jerarquías de <code>java.io</code>:</strong><br>
      • Si el nombre de la clase termina en <strong><code>Stream</code></strong> (<code>FileInputStream</code>, <code>BufferedInputStream</code>) → trabaja con <strong>BYTES</strong>.<br>
      • Si el nombre termina en <strong><code>Reader</code> o <code>Writer</code></strong> (<code>FileReader</code>, <code>FileWriter</code>, <code>BufferedReader</code>) → trabaja con <strong>CARACTERES (Texto)</strong>.</p>`,
      example: {
        title: "Lectura y Escritura moderna con Buffering + try-with-resources",
        explanation: "Comparamos lo limpio que queda el acceso a archivos aplicando simultáneamente las 3 mejores prácticas de UVA 6.1 (ideal para la persistencia del TPO):",
        blocks: [
          {
            lang: "Java",
            label: "try-with-resources + BufferedReader / BufferedWriter manejando IOException",
            code: `import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;

public class RepositorioTextoModerna {

    public void guardarLinea(String ruta, String registro) {
        // try-with-resources: cierra automáticamente 'bw' (y el FileWriter interno) al salir del bloque!
        try (BufferedWriter bw = new BufferedWriter(new FileWriter(ruta, true))) {
            bw.write(registro);
            bw.newLine();
        } catch (IOException e) {
            System.out.println("Error de E/S al escribir archivo: " + e.getMessage());
        }
    }

    public void mostrarContenido(String ruta) {
        try (BufferedReader br = new BufferedReader(new FileReader(ruta))) {
            String linea;
            while ((linea = br.readLine()) != null) {
                System.out.println(linea);
            }
        } catch (IOException e) {
            System.out.println("Error de E/S al leer archivo: " + e.getMessage());
        }
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "Stream = Bytes (Fotos) · Reader/Writer = Texto · T.B.C. (Try-with-resources · Buffer · Close)",
        title: "Distinción instantánea de clases y las 3 prácticas de oro",
        content: `<p>• Sufijo <strong><code>...Stream</code></strong> = <strong>Bytes</strong>; Sufijo <strong><code>...Reader / ...Writer</code></strong> = <strong>Caracteres</strong>.<br>
        • Las 3 buenas prácticas de E/S = <strong>T.B.C.</strong>: <strong>T</strong>ry-with-resources (cierre automático), <strong>B</strong>uffering (velocidad en RAM), <strong>C</strong>errar siempre para no bloquear el SO.</p>`
      },
      relations: [
        {
          targetId: "uva5-casos-practicos",
          targetName: "IOException, FileNotFoundException y Cierre en finally",
          targetUva: "UVA 5",
          type: "Evolución directa de UVA 5.2",
          explanation: "try-with-resources reemplaza de forma limpia y segura el bloque finally con try-catch anidado visto en TryFinallyDemo de UVA 5.2."
        },
        {
          targetId: "uva3-grasp",
          targetName: "GRASP Fabricación Pura y SOLID DIP para Persistencia",
          targetUva: "UVA 3",
          type: "Dónde ubicar el código de E/S",
          explanation: "Nunca pongas FileReader o FileWriter adentro de una entidad de negocio (ej. Huesped o Pedido): aislalos siempre en una clase de Fabricación Pura (RepositorioArchivo) detrás de una interfaz (DIP)."
        },
        {
          targetId: "tpo-alojamiento",
          targetName: "Requisito Obligatorio de Persistencia en Archivos TXT del TPO",
          targetUva: "TPO",
          type: "Implementación del TPO",
          explanation: "El TPO de la materia exige persistencia mediante archivos de texto, implementada exactamente con FileReader/FileWriter + BufferedReader/BufferedWriter."
        }
      ],
      glossary: [
        { term: "Flujo (Stream) de E/S", definition: "Abstracción de canal secuencial que transporta datos desde una fuente de entrada o hacia un destino de salida." },
        { term: "try-with-resources", definition: "Construcción try(...) de Java que declara recursos AutoCloseable y garantiza su cierre automático al finalizar el bloque." },
        { term: "Buffering", definition: "Técnica que interpone un bloque de memoria intermedia (buffer) para reducir la cantidad de lecturas/escrituras físicas costosas sobre disco o red." }
      ],
      quiz: [
        {
          q: "Diferenciá los flujos de bytes de los flujos de caracteres nombrando sus 4 clases base en Java, y explicá qué ventajas aportan el Buffering y try-with-resources.",
          a: "Los flujos de bytes (clases base InputStream y OutputStream, ej. FileInputStream/FileOutputStream) operan con bytes crudos de 8 bits ideales para archivos binarios; los flujos de caracteres (clases base Reader y Writer, ej. FileReader/FileWriter) operan con caracteres de texto. El Buffering (BufferedReader/BufferedInputStream) mejora la eficiencia agrupando lecturas/escrituras en RAM en vez de acceder byte a byte al disco. El try-with-resources automatiza el cierre seguro (.close()) del recurso al salir del try, evitando fugas/bloqueos y reduciendo el código repetitivo del finally."
        }
      ]
    },
    {
      id: "uva6-swing-mvc",
      code: "6.2",
      title: "Entorno Gráfico Java Swing: Contenedores, Componentes, Layout Managers y Patrón MVC",
      tags: ["Swing", "JFC", "AWT", "JFrame", "JPanel", "JComponent", "FlowLayout", "BorderLayout", "GridLayout", "MVC"],
      highYield: true,
      story: {
        title: "La ventana vacía, los paneles organizadores y el director de tráfico MVC",
        content: `<p>Armar una pantalla en <strong>Java Swing</strong> es como decorar una vidriera con piezas de LEGO:</p>
        <p>1. Primero ponés el marco exterior de la ventana con barra de título y botón cerrar: ese contenedor principal es el <strong><code>JFrame</code></strong>.<br>
        2. Adentro no tirás los botones sueltos al azar: ponés bandejas organizadoras (<strong><code>JPanel</code></strong>), y a cada bandeja le asignás un decorador automático (<strong>Layout Manager</strong>): uno que los pone en filita como palabras de un renglón (<code>FlowLayout</code>), otro que divide en Norte-Sur-Este-Oeste-Centro como un mapa (<code>BorderLayout</code>), o uno que arma una grilla tipo tablero (<code>GridLayout</code>).<br>
        3. Sobre los paneles apoyás los controles interactivos hijos de <strong><code>JComponent</code></strong> (<code>JLabel</code>, <code>JTextField</code>, <code>JButton</code>, <code>JComboBox</code>).</p>
        <p>¿Y dónde va la lógica cuando el usuario aprieta el <code>JButton</code>? ¡Jamás adentro del botón! Usás <strong>MVC</strong>: la <strong>Vista</strong> solo muestra ventanas, el <strong>Modelo</strong> guarda los datos reales (<code>User</code>), y el <strong>Controlador</strong> escucha el clic del botón, le pide al Modelo que guarde y actualiza la Vista.</p>`
      },
      technical: {
        content: `<p><strong>1. ¿Qué es Java Swing y por qué superó a AWT?</strong></p>
        <ul>
          <li>Framework de interfaces gráficas de usuario (GUI) perteneciente a las <strong>JFC (Java Foundation Classes)</strong>.</li>
          <li><strong>Independiente de la plataforma</strong> gracias a que se ejecuta íntegramente sobre la <strong>JVM</strong> ("componentes livianos"), ofreciendo mucha mayor flexibilidad, riqueza visual y componentes (tablas, listas, combos) que su predecesor <strong>AWT</strong> (que dependía rígidamente de ventanas nativas del SO).</li>
        </ul>
        <p><strong>2. Bloques de construcción y Jerarquía:</strong></p>
        <ul>
          <li><strong>Contenedores:</strong>
            <ul>
              <li><strong><code>JFrame</code>:</strong> Contenedor de <em>nivel superior</em> que representa la ventana principal de la aplicación en el escritorio.</li>
              <li><strong><code>JPanel</code>:</strong> Contenedor <em>genérico intermedio</em> para agrupar y organizar subconjuntos de componentes adentro de un <code>JFrame</code>.</li>
            </ul>
          </li>
          <li><strong>Componentes (Controles UI):</strong> <code>JButton</code>, <code>JLabel</code>, <code>JTextField</code>, <code>JComboBox</code>, etc. <strong>Todos heredan de la superclase común <code>JComponent</code>.</strong></li>
        </ul>
        <p><strong>3. Layout Managers (Gestores de diseño automático de tamaño y posición):</strong></p>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Layout Manager</th><th>Cómo distribuye los componentes en el contenedor</th></tr>
            </thead>
            <tbody>
              <tr><td><strong><code>FlowLayout</code></strong></td><td>Los coloca secuencialmente en línea de <strong>izquierda a derecha</strong> (pasando al renglón siguiente si no entran; es el layout por defecto de <code>JPanel</code>).</td></tr>
              <tr><td><strong><code>BorderLayout</code></strong></td><td>Divide el contenedor en <strong>5 regiones cardinales:</strong> <code>NORTH</code>, <code>SOUTH</code>, <code>EAST</code>, <code>WEST</code> y <code>CENTER</code> (es el layout por defecto de <code>JFrame</code>).</td></tr>
              <tr><td><strong><code>GridLayout</code></strong></td><td>Organiza los componentes en una <strong>cuadrícula/matriz rectangular fija</strong> de filas × columnas de igual tamaño.</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>4. Arquitectura Model-View-Controller (MVC) en Swing:</strong></p>
        <ul>
          <li><strong>Modelo (Model):</strong> Entidades de datos, reglas de negocio y lógica de conexión con la persistencia (ej. clase <code>User</code> y su repositorio; no sabe que existe Swing).</li>
          <li><strong>Vista (View):</strong> Componentes GUI (<code>JFrame</code>, <code>JPanel</code>, <code>JTextField</code>, <code>JButton</code>) dedicados exclusivamente a visualizar datos y capturar entradas.</li>
          <li><strong>Controlador (Controller):</strong> Intermediario que escucha los <strong>eventos</strong> de la Vista, invoca operaciones sobre el Modelo y refresca la Vista.</li>
        </ul>`
      },
      examTrap: `<p><strong>Tres preguntas clásicas de Swing en examen:</strong><br>
      1. <em>"¿De qué clase base heredan los controles de Swing como JButton, JLabel y JTextField?"</em> → De <strong><code>JComponent</code></strong> (y pertenecen a las <strong>JFC — Java Foundation Classes</strong>).<br>
      2. <em>"¿Cuáles son las 5 regiones de BorderLayout?"</em> → Norte (<code>NORTH</code>), Sur (<code>SOUTH</code>), Este (<code>EAST</code>), Oeste (<code>WEST</code>) y Centro (<code>CENTER</code>).<br>
      3. <em>"¿Qué diferencia hay entre JFrame y JPanel?"</em> → <code>JFrame</code> es la ventana independiente de nivel superior; <code>JPanel</code> es un panel agrupador interno que va adentro de un <code>JFrame</code> (u otro <code>JPanel</code>).</p>`,
      example: {
        title: "Aplicación completa de Gestión de Usuarios en Swing siguiendo MVC en 3 pasos (Caso de cátedra)",
        explanation: "Implementamos exactamente los 3 pasos del ejemplo oficial de UVA 6.2 (1. Modelo User, 2. Vista JFrame/JPanel con Layouts, 3. Controlador de eventos):",
        blocks: [
          {
            lang: "Java",
            label: "1. Modelo (User) + 2. Vista (JFrame, JPanel, BorderLayout, FlowLayout) + 3. Controlador MVC",
            code: `import javax.swing.*;
import java.awt.*;
import java.util.ArrayList;
import java.util.List;

// PASO 1 — MODELO: Datos y lógica de dominio (100% desacoplado de Swing)
class User {
    private String nombre;
    public User(String nombre) { this.nombre = nombre; }
    public String getNombre() { return nombre; }
}

// PASO 2 — VISTA: Contenedores (JFrame, JPanel), Layouts y JComponents
class UserView extends JFrame {
    private JTextField txtNombre = new JTextField(15);
    private JButton btnAgregar = new JButton("Registrar Usuario");
    private DefaultListModel<String> modeloLista = new DefaultListModel<>();
    private JList<String> listaVisual = new JList<>(modeloLista);

    public UserView() {
        super("Gestión de Usuarios — MVC Swing");
        setLayout(new BorderLayout()); // 5 regiones: NORTH, SOUTH, EAST, WEST, CENTER

        JPanel panelFormulario = new JPanel(new FlowLayout()); // Línea izq -> der
        panelFormulario.add(new JLabel("Nombre:"));
        panelFormulario.add(txtNombre);
        panelFormulario.add(btnAgregar);

        add(panelFormulario, BorderLayout.NORTH);
        add(new JScrollPane(listaVisual), BorderLayout.CENTER);
        setSize(420, 300);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    }

    public String getNombreIngresado() { return txtNombre.getText().trim(); }
    public void limpiarCampo() { txtNombre.setText(""); }
    public void agregarUsuarioALista(String nombre) { modeloLista.addElement(nombre); }
    public JButton getBtnAgregar() { return btnAgregar; }
}

// PASO 3 — CONTROLADOR: Escucha eventos de la Vista y coordina con el Modelo
class UserController {
    private List<User> usuarios = new ArrayList<>();
    private UserView vista;

    public UserController(UserView vista) {
        this.vista = vista;
        // Manejo del Evento de clic en el botón
        this.vista.getBtnAgregar().addActionListener(e -> registrar());
    }

    private void registrar() {
        String nombre = vista.getNombreIngresado();
        if (!nombre.isEmpty()) {
            User nuevo = new User(nombre);
            usuarios.add(nuevo);
            vista.agregarUsuarioALista(nuevo.getNombre());
            vista.limpiarCampo();
        }
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "F-B-G (Fila · Brújula x5 · Grilla) + JFrame (Ventana) > JPanel (Bandeja) > JComponent",
        title: "Los 3 Layouts y la jerarquía visual de Swing",
        content: `<p>• <strong>F</strong>lowLayout = <strong>F</strong>ila de izquierda a derecha.<br>
        • <strong>B</strong>orderLayout = <strong>B</strong>rújula de 5 zonas (Norte, Sur, Este, Oeste, Centro).<br>
        • <strong>G</strong>ridLayout = <strong>G</strong>rilla matricial fija.<br>
        • Y <strong>MVC</strong>: <strong>M</strong>odelo (datos puros) · <strong>V</strong>ista (<code>JFrame/JPanel</code>) · <strong>C</strong>ontrolador (escucha eventos y une a ambos).</p>`
      },
      relations: [
        {
          targetId: "uva1-clases-objetos",
          targetName: "Eventos (UVA 1.2) y Prohibición de println en el Modelo (UVA 1.1)",
          targetUva: "UVA 1",
          type: "Cierre del círculo conceptual",
          explanation: "El clic en un JButton dispara el Evento definido en UVA 1.2, y MVC explica por qué el Modelo nunca debe imprimir directo en consola ni en pantalla: eso es responsabilidad exclusiva de la Vista."
        },
        {
          targetId: "uva2-jvm-arquitectura",
          targetName: "Ejecución Multiplataforma sobre la JVM",
          targetUva: "UVA 2",
          type: "Por qué Swing es portable",
          explanation: "La cátedra remarca que Swing logra independencia de plataforma porque renderiza sus componentes sobre la JVM vista en UVA 2, a diferencia del viejo AWT."
        },
        {
          targetId: "uva3-grasp",
          targetName: "GRASP Controlador, Alta Cohesión/Bajo Acoplamiento y SOLID SRP",
          targetUva: "UVA 3",
          type: "Arquitectura limpia",
          explanation: "MVC aplica SRP (tres razones distintas para cambiar separadas en 3 capas) y GRASP Controlador (el controlador recibe los eventos UI y delega al dominio)."
        },
        {
          targetId: "uva6-hilos",
          targetName: "Interfaces Gráficas Responsivas mediante Hilos de Fondo",
          targetUva: "UVA 6",
          type: "Evitar que la ventana se congele",
          explanation: "Si al hacer clic en un JButton ejecutás una descarga lenta en el mismo hilo de la interfaz, la ventana Swing se congela ('No responde'). En UVA 6.3 lo resolvemos delegando tareas pesadas a un Hilo separado!"
        }
      ],
      glossary: [
        { term: "Java Swing (JFC)", definition: "Framework gráfico multiplataforma de las Java Foundation Classes para construir interfaces GUI ricas sobre la JVM." },
        { term: "JFrame vs. JPanel", definition: "JFrame es el contenedor ventana principal de nivel superior; JPanel es un contenedor intermedio para agrupar controles internos." },
        { term: "Layout Manager", definition: "Objeto encargado de calcular y disponer automáticamente la posición y tamaño de los componentes dentro de un contenedor Swing." },
        { term: "Patrón MVC", definition: "Arquitectura que desacopla una aplicación en Modelo (datos/negocio), Vista (interfaz visual) y Controlador (gestión de eventos y coordinación)." }
      ],
      quiz: [
        {
          q: "Explicá qué es Java Swing, por qué supera a AWT, cuáles son sus contenedores/componentes/Layout Managers principales y cómo se aplica MVC en él.",
          a: "Swing es el framework GUI de las Java Foundation Classes (JFC); supera a AWT en flexibilidad y riqueza de controles manteniendo independencia de plataforma gracias a ejecutarse sobre la JVM. Se construye con contenedores (JFrame como ventana principal y JPanel como agrupador), controles que heredan de JComponent (JButton, JLabel, JTextField, JComboBox) y Layout Managers (FlowLayout en línea izq-der, BorderLayout en 5 regiones N/S/E/O/Centro, y GridLayout en cuadrícula). Con MVC: el Modelo encapsula datos y persistencia, la Vista arma los JFrame/JPanel, y el Controlador maneja los eventos actualizando Modelo y Vista."
        }
      ]
    },
    {
      id: "uva6-hilos",
      code: "6.3",
      title: "Hilos (Threads) en Java: Concurrencia vs. Paralelismo, Thread vs. Runnable, start() y Sincronización",
      tags: ["Hilos", "Thread", "Runnable", "start vs run", "Concurrencia vs Paralelismo", "synchronized", "Deadlock", "Race Condition", "Starvation"],
      highYield: true,
      story: {
        title: "Un cocinero malabarista vs. cuatro cocineros reales, y la llave única del baño",
        content: `<p>Un programa común sin hilos es un cocinero que pone a hervir agua y se queda mirando la olla 10 minutos sin cortar ni una cebolla. Crear <strong>Hilos</strong> es abrir múltiples rutas de ejecución adentro de la misma cocina (proceso).</p>
        <p>Ahora distinguí dos palabras que encantan en los finales: <strong>Concurrencia</strong> es <em>un solo cocinero</em> atendiendo 3 hornallas a la vez (corta cebolla, revuelve la salsa, vuelve a la cebolla: <em>gestiona</em> varias tareas superpuestas). <strong>Paralelismo</strong> es tener <em>4 cocineros físicos</em> (un procesador de 4 núcleos) cortando 4 cosas literalmente en el mismo milisegundo.</p>
        <p>¿Cuál es el peligro cuando varios cocineros comparten la misma mesada (el <strong>Heap</strong>)?<br>
        • Si dos meten la mano en la misma salera a la vez sin turnarse, tiran doble sal: <strong>Race Condition (Condición de carrera)</strong>.<br>
        • Si Juan tiene la sartén y espera la espátula de Pedro, mientras Pedro tiene la espátula y espera la sartén de Juan, se quedan congelados para siempre: <strong>Deadlock (Bloqueo mutuo)</strong>.<br>
        • Y si uno acapara la hornalla todo el día y al ayudante nunca le toca turno: <strong>Starvation (Inanición)</strong>.<br>
        La solución en Java es ponerle cerradura a la zona crítica con <strong><code>synchronized</code></strong>.</p>`
      },
      technical: {
        content: `<p><strong>1. Definición de Hilo (Thread):</strong> Es la <strong>ruta o unidad de ejecución más pequeña dentro de un proceso</strong>, que corre dentro del contexto de un programa compartiendo memoria (Heap) para ejecutar múltiples tareas simultáneamente (tareas de fondo, descargas, GUIs responsivas).</p>
        <p><strong>2. Conceptos Clave y los 3 Problemas Clásicos de Concurrencia:</strong></p>
        <ul>
          <li><strong>Concurrencia vs. Paralelismo:</strong>
            <ul>
              <li><strong>Concurrencia:</strong> Capacidad de estructurar y <em>manejar múltiples hilos</em> en progreso potencialmente al mismo tiempo (gestión multitarea, incluso en 1 solo núcleo alternando rodajas de tiempo).</li>
              <li><strong>Paralelismo:</strong> Ejecución de múltiples hilos o procesos <em>físicamente en el mismo instante exacto</em> sobre hardware multinúcleo.</li>
            </ul>
          </li>
          <li><strong>Sincronización (<code>synchronized</code> y <code>java.util.concurrent</code>):</strong> Controla el acceso ordenado de múltiples hilos a recursos compartidos para evitar inconsistencia de datos.</li>
          <li><strong>Los 3 Problemas Comunes:</strong>
            <ol>
              <li><strong>Race Conditions (Condiciones de carrera):</strong> Dos o más hilos leen y modifican un dato compartido al mismo tiempo y el resultado final queda corrupto según quién llegó microsegundos antes.</li>
              <li><strong>Deadlocks (Bloqueos mutuos / abrazo mortal):</strong> El hilo A retiene el recurso 1 esperando el 2, mientras el hilo B retiene el 2 esperando el 1; ninguno avanza jamás.</li>
              <li><strong>Starvation (Inanición):</strong> Un hilo queda postergado indefinidamente sin lograr acceso al CPU o al recurso porque otros hilos lo acaparan.</li>
            </ol>
          </li>
        </ul>
        <p><strong>3. Las 2 Formas de Crear Hilos y la Regla Obligatoria de <code>start()</code>:</strong></p>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Vía de Creación</th><th>Cómo se escribe</th><th>Ventaja Arquitectónica</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Extendiendo <code>Thread</code></strong></td>
                <td><code>class MiHilo extends Thread</code> + sobrescribir <code>run()</code> → <code>new MiHilo().start();</code></td>
                <td>Directo y simple para ejemplos cortos, pero gasta la única herencia simple de clase en Java.</td>
              </tr>
              <tr>
                <td><strong>2. Implementando <code>Runnable</code></strong></td>
                <td><code>class Tarea implements Runnable</code> + implementar <code>run()</code> → <code>new Thread(new Tarea()).start();</code></td>
                <td><strong>Preferida en buen diseño OO:</strong> separa la <em>tarea</em> del <em>mecanismo de hilo</em> y deja libre <code>extends</code> para heredar de otra clase.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Arranque:</strong> Para iniciar un hilo nuevo en la JVM debe invocarse <strong>obligatoriamente <code>start()</code></strong> sobre la instancia de <code>Thread</code>, lo cual reserva su nuevo Stack en el SO y llama internamente a <code>run()</code> en paralelo.</p>`
      },
      examTrap: `<p><strong>¡LA TRAMPA #1 DE HILOS EN FINALES! (<code>ht.start()</code> vs. <code>ht.run()</code>):</strong><br>
      Si en un código de examen ves <code>HelloThread ht = new HelloThread(); ht.run();</code>, ¿compila? <strong>¡Sí, compila sin error! Pero NO CREA NINGÚN HILO NUEVO:</strong> ejecuta <code>run()</code> como un método común y secuencial adentro del mismo hilo <code>main</code> bloqueando todo. Únicamente <strong><code>ht.start()</code></strong> le pide a la JVM crear el nuevo hilo concurrente. ¡Y recordá que <code>Thread.sleep(...)</code> lanza la excepción comprobada (Checked) <strong><code>InterruptedException</code></strong>!</p>`,
      example: {
        title: "Caso oficial DownloadTask con Runnable + Thread.sleep() + Recurso compartido synchronized",
        explanation: "Incluye el ejemplo de descarga simultánea de la presentación (con la buena práctica de restaurar la bandera de interrupción) y el uso de synchronized:",
        blocks: [
          {
            lang: "Java",
            label: "Creación con Runnable, inicio con start(), manejo de InterruptedException y synchronized",
            code: `class ContadorDescargasSeguro {
    private int completadas = 0;

    // synchronized evita Race Conditions cuando varios hilos terminan al mismo tiempo!
    public synchronized void registrarExito() {
        completadas++;
    }

    public synchronized int getCompletadas() {
        return completadas;
    }
}

class DownloadTask implements Runnable {
    private final String file;
    private final ContadorDescargasSeguro contador;

    public DownloadTask(String file, ContadorDescargasSeguro contador) {
        this.file = file;
        this.contador = contador;
    }

    @Override
    public void run() {
        System.out.println("Downloading: " + file);
        try {
            // Thread.sleep lanza InterruptedException (Checked Exception de UVA 5!)
            Thread.sleep((int) (Math.random() * 2000));
            contador.registrarExito();
            System.out.println("Downloaded: " + file);
        } catch (InterruptedException e) {
            // Buena práctica oficial de cátedra al capturar InterruptedException:
            Thread.currentThread().interrupt();
        }
    }
}

public class DemoHilos {
    public static void main(String[] args) {
        ContadorDescargasSeguro marcador = new ContadorDescargasSeguro();

        Thread t1 = new Thread(new DownloadTask("parcial1.pdf", marcador));
        Thread t2 = new Thread(new DownloadTask("final_poo.pdf", marcador));

        // OBLIGATORIO invocar start() (y NUNCA run() directo) para correr en concurrencia!
        t1.start();
        t2.start();
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "C ≠ P (Malabarista vs. Equipo) · R-D-S (Carrera · Abrazo · Hambre) · start() DESPIEGA, run() CAMINA",
        title: "Todas las definiciones clave de Hilos en un renglón",
        content: `<p>• <strong>C</strong>oncurrencia = gestionar muchas tareas a la vez (malabarista); <strong>P</strong>aralelismo = ejecutarlas físicamente a la vez (multinúcleo).<br>
        • Los 3 peligros <strong>R-D-S</strong>: <strong>R</strong>ace Condition (chocan sin turno), <strong>D</strong>eadlock (bloqueo mutuo A↔B), <strong>S</strong>tarvation (inanición sin turno).<br>
        • <strong><code>start()</code></strong> despega un hilo nuevo; llamar <strong><code>run()</code></strong> a mano camina en el mismo hilo actual.</p>`
      },
      relations: [
        {
          targetId: "uva1-herencia-polimorfismo",
          targetName: "Herencia Simple en Java: por qué gana implements Runnable",
          targetUva: "UVA 1",
          type: "Justificación de diseño OO",
          explanation: "Conecta UVA 6 con UVA 1: como Java solo permite herencia simple de clases (extends), implementar la interfaz Runnable evita gastar tu única superclase en Thread y favorece Bajo Acoplamiento."
        },
        {
          targetId: "uva2-memoria-referencias",
          targetName: "Stack por Hilo vs. Heap Compartido y Palabra Reservada synchronized",
          targetUva: "UVA 2",
          type: "Causa física en RAM",
          explanation: "En la JVM (UVA 2), cada hilo tiene su propio Stack aislado, pero comparten los objetos del Heap. La palabra reservada synchronized bloquea el monitor del objeto en el Heap para que entre un solo hilo por vez."
        },
        {
          targetId: "uva4-colecciones",
          targetName: "Vector vs. ArrayList en entornos Multihilo",
          targetUva: "UVA 4",
          type: "Elección de colección",
          explanation: "En UVA 4 vimos que Vector es una implementación clásica sincronizada (thread-safe), mientras que ArrayList y HashMap no son sincronizados por defecto para ser más rápidos en un solo hilo."
        },
        {
          targetId: "uva5-excepciones",
          targetName: "InterruptedException como Checked Exception en Thread.sleep()",
          targetUva: "UVA 5",
          type: "Manejo obligatorio con try-catch",
          explanation: "Thread.sleep() puede ser interrumpido por otro hilo, por lo que lanza la Checked Exception InterruptedException, exigiendo un bloque try-catch donde se restaura el estado con Thread.currentThread().interrupt()."
        }
      ],
      glossary: [
        { term: "Hilo (Thread)", definition: "Unidad o ruta mínima de ejecución independiente dentro de un mismo proceso que comparte el espacio de memoria Heap." },
        { term: "Concurrencia vs. Paralelismo", definition: "Concurrencia es gestionar múltiples tareas intercaladas o superpuestas; paralelismo es ejecutarlas físicamente al mismo instante en múltiples núcleos." },
        { term: "Race Condition (Condición de Carrera)", definition: "Fallo de concurrencia donde el estado final depende del orden impredecible en que varios hilos acceden y mutan un recurso compartido sin sincronización." },
        { term: "Deadlock (Bloqueo Mutuo)", definition: "Parálisis permanente donde dos o más hilos esperan circularmente recursos retenidos por el otro." },
        { term: "Starvation (Inanición)", definition: "Situación en la que un hilo nunca obtiene tiempo de CPU o acceso a un recurso acaparado por otros hilos." }
      ],
      quiz: [
        {
          q: "¿Cuál es la diferencia entre Concurrencia y Paralelismo, cuáles son las 2 formas de crear hilos en Java y qué pasa si llamás a 'run()' en vez de 'start()'?",
          a: "Concurrencia es estructurar y gestionar múltiples hilos en progreso superpuesto (multitarea), mientras que Paralelismo es ejecutarlos físicamente al mismo tiempo en hardware multinúcleo. Se crean extendiendo la clase Thread o implementando la interfaz Runnable (definiendo la lógica en run()). Si llamás a run() directamente en lugar de start(), NO se inicia un nuevo hilo concurrente: el método se ejecuta de forma síncrona y secuencial en el hilo actual."
        }
      ]
    }
  ]
});
