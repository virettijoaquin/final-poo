window.STUDY_DATA = window.STUDY_DATA || { uvas: [], roadmap: [] };

window.STUDY_DATA.uvas.push({
  id: "tpo",
  number: "TPO Final",
  title: "Integración Total de las 6 UVAs — Caso Real TPO (Gestión de Alojamiento)",
  subtitle: "Cómo conectar todas las UVAs de la materia en un sistema real (y defender decisiones de diseño OO, UML, GRASP, SOLID, Colecciones, Excepciones e I/O en la mesa de examen).",
  sourceFile: "3.md",
  bibliography: [
    "Consigna Oficial TPO Integrador UADE (15841) + Arquitectura Grupo 5 (Gestión de Alojamiento Visita Papa León XIV)"
  ],
  cheatSheetSummary: "<strong>Por qué este módulo vale oro en el final:</strong> En los exámenes finales de UADE suelen pedirte <em>'dame un ejemplo concreto aplicado a un sistema o a tu TPO'</em>. Acá tenés el mapa completo que une las <strong>6 UVAs</strong> sobre tu propio proyecto (<strong>Gestión de Alojamiento</strong>): <strong>UVA 1</strong> (Herencia abstracta en <code>Huesped</code>, Composición <code>Pedido ◆── DetallePedido</code>, Agregación con <code>Producto</code>, Diagrama de Clases y Máquina de Estados de <code>Habitacion</code>), <strong>UVA 2</strong> (Enums, paquetes, referencias en Heap), <strong>UVA 3</strong> (<code>@Override</code>, GRASP Controlador en <code>GestorAlojamiento</code>, Fabricación Pura en <code>RepositorioArchivo</code>, y los 5 SOLID), <strong>UVA 4</strong> (<code>List</code>/<code>Map</code>, <code>equals/hashCode</code> por documento/número, <code>Comparable/Comparator</code>), <strong>UVA 5 y 6</strong> (Persistencia TXT con <code>BufferedReader/Writer</code>, <code>try-with-resources</code>, <code>IOException</code> y Swing MVC).",
  topics: [
    {
      id: "tpo-alojamiento",
      code: "TPO.1",
      title: "Radiografía Arquitectónica Integradora: Las 6 UVAs Aplicadas al Sistema de Alojamiento",
      tags: ["Integración 6 UVAs", "Defensa Oral", "Huesped", "EstadoHabitacion", "GestorAlojamiento", "IRepositorio", "GRASP + SOLID"],
      highYield: true,
      story: {
        title: "El hotel en plena visita internacional donde cada concepto de la materia tiene nombre y apellido",
        content: `<p>Si en la mesa de hoy el profesor te pide ejemplificar cualquier concepto de la materia, no inventes en el aire clases <code>A</code> y <code>B</code>: llevá todo a tu propio hotel del TPO (<strong>Sistema de Gestión de Alojamiento</strong>), que ya conocés de memoria:</p>
        <p>• Llegan periodistas, custodios de seguridad y obispos: todos comparten documento y contacto, pero cada perfil tiene atributos propios → clase abstracta <strong><code>Huesped</code></strong> y subclases <code>Periodista</code>, <code>PersonalSeguridad</code> y <code>PersonalEclesiastico</code> (<strong>Herencia, Abstracción, OCP y LSP</strong>).<br>
        • Una <strong><code>Habitacion</code></strong> pasa de <code>DISPONIBLE</code> → <code>OCUPADA</code> → <code>PENDIENTE_LIMPIEZA</code> → <code>EN_LIMPIEZA</code> → <code>DISPONIBLE</code> → ¡ejemplo perfecto de <strong>Diagrama de Máquina de Estados UML</strong>!<br>
        • Un <strong><code>Pedido</code></strong> gastronómico es dueño exclusivo de sus renglones <strong><code>DetallePedido</code></strong> (si borrás el pedido mueren sus renglones = <strong>Composición ◆ + GRASP Creador + Experto</strong>), pero el <strong><code>Producto</code></strong> del menú sigue existiendo aunque borres el detalle (= <strong>Agregación ◇</strong>).<br>
        • La recepción interactúa con ventanas Swing (<strong>Vista MVC</strong>) que hablan con <strong><code>GestorAlojamiento</code></strong> (<strong>GRASP Controlador</strong>), el cual persiste en archivos <code>.txt</code> a través de la interfaz <strong><code>IRepositorio</code></strong> implementada por <strong><code>RepositorioArchivo</code></strong> (<strong>SOLID DIP + GRASP Fabricación Pura + UVA 6 I/O + UVA 5 Excepciones</strong>).</p>`
      },
      technical: {
        content: `<p><strong>Matriz maestra "Tema de Examen → Ejemplo Real de tu TPO" (para responder cualquier repregunta oral en 5 segundos):</strong></p>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>UVA y Concepto Evaluado</th><th>Dónde y Cómo se Aplica en el TPO (Grupo 5)</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>UVA 1 · Abstracción, Ocultamiento, Herencia y Polimorfismo</strong></td>
                <td>Clase abstracta <code>Huesped</code> con atributos <code>private</code>/<code>protected</code> (documento, nombre, correo) y subclases <code>Periodista</code> (medio), <code>PersonalSeguridad</code> (organismo) y <code>PersonalEclesiastico</code> (rango), redefiniendo polimórficamente su ficha o prioridad.</td>
              </tr>
              <tr>
                <td><strong>UVA 1 · UML (Clases y Estados) + Composición vs. Agregación</strong></td>
                <td>• <strong>Máquina de Estados:</strong> ciclo de vida de <code>Habitacion</code> según <code>EstadoHabitacion</code> (<code>DISPONIBLE</code>, <code>OCUPADA</code>, <code>PENDIENTE_LIMPIEZA</code>, <code>EN_LIMPIEZA</code>, <code>FUERA_DE_SERVICIO</code>).<br>• <strong>Composición ◆:</strong> <code>Pedido ◆── 1..* DetallePedido</code>.<br>• <strong>Agregación ◇:</strong> <code>Estadia ◇── Huesped</code> y <code>DetallePedido ◇── Producto</code>.</td>
              </tr>
              <tr>
                <td><strong>UVA 3 · Los 6 Patrones GRASP</strong></td>
                <td>• <strong>Controlador:</strong> <code>GestorAlojamiento</code> centraliza casos de uso.<br>• <strong>Experto:</strong> <code>DetallePedido</code> calcula <code>subtotal = cantidad * precioUnitario</code> y <code>Pedido</code> suma el <code>total</code>.<br>• <strong>Creador:</strong> <code>Pedido</code> instancia sus <code>DetallePedido</code>.<br>• <strong>Fabricación Pura:</strong> <code>RepositorioArchivo</code> aísla la lectura/escritura en disco manteniendo Alta Cohesión y Bajo Acoplamiento.</td>
              </tr>
              <tr>
                <td><strong>UVA 3 · Los 5 Principios SOLID</strong></td>
                <td>• <strong>SRP:</strong> separación clara entre entidades, <code>GestorAlojamiento</code> y <code>RepositorioArchivo</code>.<br>• <strong>OCP y LSP:</strong> sumar un nuevo perfil <code>InvitadoDiplomatico extends Huesped</code> no obliga a modificar <code>Estadia</code>.<br>• <strong>ISP:</strong> interfaces segregadas <code>IGestionEstadia</code> e <code>IGestionMantenimiento</code>.<br>• <strong>DIP:</strong> <code>GestorAlojamiento</code> depende de la interfaz <code>IRepositorio</code>, no de <code>RepositorioArchivo</code> concreto.</td>
              </tr>
              <tr>
                <td><strong>UVA 4 · Colecciones, equals/hashCode y Ordenamiento</strong></td>
                <td>• <code>Map&lt;Integer, Habitacion&gt;</code> para buscar cuartos en <code>O(1)</code> por número; <code>Set&lt;Huesped&gt;</code> con <code>equals/hashCode</code> por <code>documento</code> para impedir huéspedes duplicados; <code>List&lt;Estadia&gt;</code> ordenada por <code>fechaIngreso</code> con <code>Comparable</code> o por habitación con <code>Comparator</code>.</td>
              </tr>
              <tr>
                <td><strong>UVA 5 y 6 · Excepciones, Archivos I/O, Swing MVC e Hilos</strong></td>
                <td>• Excepciones de negocio (<code>HabitacionNoDisponibleException</code>) + captura de <code>IOException</code>.<br>• Persistencia en texto con <code>BufferedReader</code>/<code>BufferedWriter</code> y <code>try-with-resources</code>.<br>• Pantallas en <code>JFrame</code>/<code>JPanel</code> desacopladas por MVC (y guardado/exportación en segundo plano con <code>Runnable</code> para no congelar Swing).</td>
              </tr>
            </tbody>
          </table>
        </div>`
      },
      examTrap: `<p><strong>Consejo estratégico de mesa final UADE:</strong> Si el examen es oral o tiene una pregunta abierta de desarrollo, seguir la fórmula <strong>1) Definición técnica exacta → 2) Regla/trampa clave → 3) Ejemplo concreto conectado con otra UVA (como este sistema)</strong> demuestra dominio real de ingeniería y cierra la pregunta sin dejar huecos a repreguntas dudosas.</p>`,
      example: {
        title: "Esqueleto Integrador en Java uniendo UVAs 1, 2, 3, 4, 5 y 6",
        explanation: "Mirá cómo conviven Herencia, Composición, GRASP, SOLID (DIP), Colecciones (Map + Comparable), Excepciones Personalizadas e I/O con try-with-resources en un diseño de 10:",
        blocks: [
          {
            lang: "Java",
            label: "Mini-arquitectura ejemplar que integra las 6 UVAs de la materia",
            code: `import java.io.*;
import java.util.*;

enum EstadoHabitacion { DISPONIBLE, OCUPADA, PENDIENTE_LIMPIEZA, EN_LIMPIEZA, FUERA_DE_SERVICIO }

// UVA 5: Excepción personalizada del dominio
class HabitacionOcupadaException extends Exception {
    public HabitacionOcupadaException(String msg) { super(msg); }
}

// UVA 1 + UVA 4: Abstracción, Ocultamiento, equals/hashCode y Comparable
abstract class Huesped implements Comparable<Huesped> {
    private final String documento;
    private final String apellido;

    protected Huesped(String documento, String apellido) {
        if (documento == null || documento.isEmpty()) {
            throw new IllegalArgumentException("Documento obligatorio.");
        }
        this.documento = documento;
        this.apellido = apellido;
    }

    public String getDocumento() { return documento; }
    public String getApellido() { return apellido; }
    public abstract String obtenerPerfil(); // Polimorfismo obligatorio en subclases (OCP/LSP)

    @Override
    public int compareTo(Huesped otro) { return this.apellido.compareToIgnoreCase(otro.apellido); }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        return Objects.equals(documento, ((Huesped) o).documento);
    }

    @Override
    public int hashCode() { return 31 + Objects.hashCode(documento); }
}

class Periodista extends Huesped {
    private String medio;
    public Periodista(String doc, String ape, String medio) { super(doc, ape); this.medio = medio; }
    @Override public String obtenerPerfil() { return "Prensa (" + medio + ")"; }
}

// UVA 3 (DIP): Abstracción de persistencia
interface IRepositorioHuesped {
    void guardar(Huesped h) throws IOException;
}

// UVA 3 (Fabricación Pura) + UVA 6 (BufferedWriter + try-with-resources)
class RepositorioHuespedTxt implements IRepositorioHuesped {
    private final String rutaArchivo;
    public RepositorioHuespedTxt(String rutaArchivo) { this.rutaArchivo = rutaArchivo; }

    @Override
    public void guardar(Huesped h) throws IOException {
        try (BufferedWriter bw = new BufferedWriter(new FileWriter(rutaArchivo, true))) {
            bw.write(h.getDocumento() + ";" + h.getApellido() + ";" + h.obtenerPerfil());
            bw.newLine();
        }
    }
}

// UVA 3 (GRASP Controlador + DIP) + UVA 4 (Map / Set)
class GestorAlojamiento {
    private final Map<Integer, EstadoHabitacion> habitaciones = new HashMap<>();
    private final Set<Huesped> huespedesRegistrados = new TreeSet<>(); // Usa Comparable!
    private final IRepositorioHuesped repositorio;

    public GestorAlojamiento(IRepositorioHuesped repositorio) {
        this.repositorio = repositorio; // Inyección por interfaz (Bajo Acoplamiento + DIP)
    }

    public void registrarHuespedEnCuarto(Huesped h, int nroCuarto)
            throws HabitacionOcupadaException, IOException {
        if (habitaciones.getOrDefault(nroCuarto, EstadoHabitacion.DISPONIBLE) != EstadoHabitacion.DISPONIBLE) {
            throw new HabitacionOcupadaException("La habitación " + nroCuarto + " no está disponible.");
        }
        habitaciones.put(nroCuarto, EstadoHabitacion.OCUPADA);
        huespedesRegistrados.add(h);
        repositorio.guardar(h);
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "Fórmula de Mesa Oral 3D: Definición → Distinción/Trampa → Dominio (Ejemplo TPO + Otra UVA)",
        title: "Cómo estructurar cada respuesta oral hoy para cerrar con nota alta",
        content: `<p>Ante cualquier pregunta del tribunal aplicá <strong>3D</strong>:<br>
        1️⃣ <strong>D</strong>efinición formal limpia (con vocabulario de cátedra).<br>
        2️⃣ <strong>D</strong>istinción clave (ej. <em>"a diferencia del encapsulamiento..."</em> / <em>"a diferencia de sobrecarga..."</em>).<br>
        3️⃣ <strong>D</strong>ominio y conexión (ej. <em>"en nuestro sistema de alojamiento se ve en... y se conecta con la UVA X porque..."</em>).</p>`
      },
      relations: [
        {
          targetId: "uva1-pilares-ocultamiento",
          targetName: "Pilares de POO, UML y Relaciones (UVA 1)",
          targetUva: "UVA 1",
          type: "Cimientos del modelo",
          explanation: "Provee la jerarquía Huesped, el Diagrama de Clases, la Máquina de Estados de Habitación y la diferencia entre Composición (Pedido-Detalle) y Agregación (Detalle-Producto)."
        },
        {
          targetId: "uva3-grasp",
          targetName: "GRASP y SOLID (UVA 3)",
          targetUva: "UVA 3",
          type: "Justificación arquitectónica",
          explanation: "Explica por qué existen GestorAlojamiento (Controlador), RepositorioArchivo (Fabricación Pura) e IRepositorio (DIP), logrando Alta Cohesión y Bajo Acoplamiento."
        },
        {
          targetId: "uva4-colecciones",
          targetName: "Colecciones, Igualdad y Orden (UVA 4)",
          targetUva: "UVA 4",
          type: "Estructuras en memoria",
          explanation: "Sustituye arreglos rígidos por List, Set (con equals/hashCode) y Map, permitiendo búsquedas rápidas y listados ordenados con Comparable/Comparator."
        },
        {
          targetId: "uva6-io",
          targetName: "Excepciones, Flujos I/O, Swing MVC e Hilos (UVA 5 y UVA 6)",
          targetUva: "UVA 5 y UVA 6",
          type: "Robustez, Persistencia e Interfaz",
          explanation: "Completa la aplicación real con persistencia en archivos de texto (BufferedReader/Writer + try-with-resources), manejo de IOException/excepciones propias y separación visual MVC."
        }
      ],
      glossary: [
        { term: "Persistencia en Archivos de Texto", definition: "Almacenamiento duradero del estado de los objetos en disco (ej. formato delimitado en .txt/.csv) para que sobreviva tras apagarse la JVM." },
        { term: "Inyección de Dependencias por Constructor", definition: "Técnica práctica para aplicar DIP pasando la implementación concreta de una interfaz (ej. IRepositorio) desde afuera al construir el controlador." }
      ],
      quiz: [
        {
          q: "Simulacro integrador final: Elegí un flujo completo (por ejemplo 'Registrar un pedido o una estadía y guardarlo en disco') y nombrá qué conceptos de las UVAs 1, 2, 3, 4, 5 y 6 intervienen de punta a punta.",
          a: "1) UVA 6 (Swing MVC): el usuario hace clic en un JButton dentro de un JPanel/JFrame (Vista), disparando un Evento (UVA 1). 2) UVA 3 (GRASP Controlador): GestorAlojamiento recibe la petición sin acoplar la UI al modelo. 3) UVA 1 y 3 (Composición + Creador + Experto + Ocultamiento): Pedido instancia internamente sus DetallePedido (private) y calcula el total. 4) UVA 4 (Colecciones): el pedido o huésped se indexa en un Map/Set en el Heap (UVA 2) validando unicidad con equals() y hashCode(). 5) UVA 3 (Fabricación Pura + DIP): el gestor invoca IRepositorio.guardar(), implementado por RepositorioArchivo. 6) UVA 5 y 6 (I/O + Excepciones): RepositorioArchivo escribe el .txt con BufferedWriter dentro de un try-with-resources, capturando o propagando IOException para mantener la robustez."
        }
      ]
    }
  ]
});
