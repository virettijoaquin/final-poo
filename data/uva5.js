window.STUDY_DATA = window.STUDY_DATA || { uvas: [], roadmap: [] };

window.STUDY_DATA.uvas.push({
  id: "uva5",
  number: "UVA 5",
  title: "Manejo de Excepciones en Java",
  subtitle: "Anatomía de las excepciones, Checked vs. Unchecked, bloques try-catch-finally, lanzamiento con throw, excepciones personalizadas y liberación segura de recursos.",
  sourceFile: "3.md",
  bibliography: [
    "GUARDATI, Silvia (2015). Cap. 1 — Estructuras de datos básicas POO con JAVA (Alfaomega)"
  ],
  cheatSheetSummary: "<strong>Mapa mental express de UVA 5:</strong> Una <strong>excepción</strong> es un evento en ejecución que interrumpe el flujo normal de instrucciones; manejarla previene caídas abruptas y mantiene la <strong>robustez</strong>. Se dividen en <strong>Comprobadas / Checked</strong> (el compilador obliga a tratarlas, ej. <code>IOException</code>, <code>FileNotFoundException</code>) y <strong>No Comprobadas / Unchecked</strong> (errores lógicos/de ejecución hijos de <code>RuntimeException</code>, ej. <code>NullPointerException</code>, <code>ArithmeticException</code>, <code>IllegalArgumentException</code>). Se gestionan con <strong><code>try</code></strong> (código riesgoso), <strong><code>catch</code></strong> (captura específica, nunca vacía) y <strong><code>finally</code></strong> (se ejecuta <em>siempre</em> para cerrar recursos), lanzando errores propios con <strong><code>throw new ...</code></strong>.",
  topics: [
    {
      id: "uva5-excepciones",
      code: "5.1",
      title: "Anatomía de una Excepción: Checked vs. Unchecked, try-catch-finally, throw y Buenas Prácticas",
      tags: ["Checked vs Unchecked", "IOException", "NullPointerException", "try-catch-finally", "throw vs throws", "Buenas Prácticas"],
      highYield: true,
      story: {
        title: "El control obligatorio de aduana antes de despegar vs. tropezarse con los cordones desatados",
        content: `<p>En un viaje en avión pueden pasar dos clases muy distintas de imprevistos:</p>
        <p>El primero es que haya tormenta en la pista o esté cerrada la frontera de destino: la torre de control (el compilador <strong><code>javac</code></strong>) <strong>ni siquiera te deja despegar</strong> si no presentaste por escrito un Plan B (capturarlo en un <code>try-catch</code> o avisar con <code>throws</code>). Esas son las <strong>Excepciones Comprobadas (Checked)</strong>, como abrir un archivo que quizás no está en el disco (<code>IOException</code>).</p>
        <p>El segundo imprevisto es dividir por cero o querer llamar a un objeto <code>null</code>: eso es como caminar con los cordones desatados (un descuido lógico del programador). La torre de control no te pide un formulario por cada paso que das, pero si en pleno vuelo pisás el cordón, te caés en vivo: esas son las <strong>Excepciones No Comprobadas (Unchecked)</strong>.</p>
        <p>Y pase lo que pase —aterrices perfecto o de emergencia—, <strong>siempre</strong> hay que apagar las turbinas al final: ese protocolo incondicional es el bloque <strong><code>finally</code></strong>.</p>`
      },
      technical: {
        content: `<p><strong>1. Definición e Importancia:</strong> Una excepción es un <strong>evento que ocurre durante la ejecución de un programa que interrumpe el flujo normal de instrucciones</strong>. Su manejo cumple dos objetivos esenciales:</p>
        <ul>
          <li><strong>Prevenir fallos abruptos</strong> en tiempo de ejecución.</li>
          <li><strong>Mantener la robustez</strong> y consistencia del programa.</li>
        </ul>
        <div class="study-table-wrap">
          <table class="study-table">
            <thead>
              <tr><th>Categoría</th><th>Excepciones Comprobadas (Checked)</th><th>Excepciones No Comprobadas (Unchecked)</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Control del compilador</strong></td>
                <td><strong>Obligatorio en compilación (<code>javac</code>):</strong> si no las capturás con <code>try-catch</code> ni las propagás con <code>throws</code>, el código <strong>NO compila</strong>.</td>
                <td><strong>No exigido en compilación:</strong> ocurren en tiempo de ejecución (heredan de <code>RuntimeException</code>).</td>
              </tr>
              <tr>
                <td><strong>Qué representan</strong></td>
                <td>Condiciones externas previsibles fuera del control directo del código (archivos faltantes, corte de red, interrupción de hilo).</td>
                <td>Errores lógicos de programación o uso inválido de la API (deberían prevenirse validando contratos).</td>
              </tr>
              <tr>
                <td><strong>Ejemplos exactos de cátedra</strong></td>
                <td><code>IOException</code>, <code>FileNotFoundException</code>, <code>InterruptedException</code> (UVA 6).</td>
                <td><code>NullPointerException</code>, <code>ArithmeticException</code>, <code>IllegalArgumentException</code>, <code>ArrayIndexOutOfBoundsException</code>.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>2. Estructura de control <code>try - catch - finally</code>:</strong></p>
        <ul>
          <li><strong>Bloque <code>try</code>:</strong> Encierra las instrucciones susceptibles de lanzar una excepción. Si una línea falla, salta inmediatamente al <code>catch</code> compatible sin ejecutar el resto del <code>try</code>.</li>
          <li><strong>Bloque <code>catch</code>:</strong> Captura y trata el objeto excepción. Pueden encadenarse <strong>múltiples bloques <code>catch</code></strong> para distintos tipos (siempre ordenados <strong>de la subclase más específica a la superclase más general</strong>).</li>
          <li><strong>Bloque <code>finally</code>:</strong> Se ejecuta <strong>SIEMPRE</strong> después de <code>try</code> y <code>catch</code>, se haya lanzado excepción o no (incluso si hubo un <code>return</code> adentro del <code>try</code>). Su uso principal es <strong>cerrar o liberar recursos</strong> (archivos, flujos, conexiones).</li>
        </ul>
        <p><strong>3. Las 4 Buenas Prácticas oficiales de UVA 5.1:</strong></p>
        <ol>
          <li><strong>Usar excepciones específicas:</strong> Capturar el tipo concreto (<code>FileNotFoundException</code>, <code>ArithmeticException</code>) en vez de bolsas genéricas como <code>catch (Exception e)</code>.</li>
          <li><strong>Evitar ignorar excepciones:</strong> Jamás dejar un bloque <code>catch {}</code> vacío ("tragarse el error" oculta bugs graves).</li>
          <li><strong>Lanzar excepciones explícitamente (<code>throw</code>):</strong> Usar <code>throw new ...</code> para rechazar estados o argumentos inválidos (ej. <code>accountBalance &lt; 0</code>).</li>
          <li><strong>Crear excepciones personalizadas:</strong> Definir clases de excepción propias del dominio de negocio.</li>
        </ol>`
      },
      examTrap: `<p><strong>Dos distinciones fijas de examen:</strong><br>
      1. <strong><code>throw</code> (singular) vs. <code>throws</code> (con 's'):</strong> <code>throw</code> va <em>adentro del cuerpo del método</em> seguido de una instancia (<code>throw new IllegalArgumentException("...");</code>) para disparar la excepción; <code>throws</code> va <em>en la firma del método</em> seguido del nombre de la clase (<code>public void leer() throws IOException</code>) para avisar que el método puede propagarla a quien lo llamó.<br>
      2. <strong>Orden de múltiples <code>catch</code>:</strong> Si ponés primero <code>catch (IOException e)</code> y abajo <code>catch (FileNotFoundException e)</code>, <strong>¡NO COMPILA!</strong> Porque <code>FileNotFoundException</code> es hija de <code>IOException</code>: el primer <code>catch</code> atraparía todo y el segundo quedaría inalcanzable (<em>unreachable code</em>).</p>`,
      example: {
        title: "Validación con throw + Múltiples catch ordenados + finally",
        explanation: "Integramos el ejemplo oficial de validación de balance negativo de cátedra con captura específica y limpieza en finally:",
        blocks: [
          {
            lang: "Java",
            label: "Uso correcto de throw, catch específicos de menor a mayor jerarquía y finally",
            code: `public class CuentaBancaria {
    private double accountBalance;

    public CuentaBancaria(double saldoInicial) {
        // Buena práctica oficial UVA 5.1: lanzar excepción específica con 'throw'
        if (saldoInicial < 0) {
            throw new IllegalArgumentException("El balance de la cuenta no puede ser negativo.");
        }
        this.accountBalance = saldoInicial;
    }

    public double calcularCuotaPromedio(int cantidadCuotas) {
        try {
            if (cantidadCuotas == 0) {
                // Provocaría división por cero (en enteros lanza ArithmeticException)
                int testEntero = 10 / cantidadCuotas;
            }
            return this.accountBalance / cantidadCuotas;
        } catch (ArithmeticException e) {
            // 1° Captura específica (nunca vacía!)
            System.out.println("Error aritmético: no se puede dividir por cero. " + e.getMessage());
            return 0.0;
        } finally {
            // Se ejecuta SIEMPRE, haya fallado o retornado normalmente
            System.out.println("Operación de cálculo auditada y finalizada.");
        }
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "Checked = Compilador Chequea · throw DISPARA (1) vs. throws AVISA (firma) · Hija antes que Padre",
        title: "Tres anclas para no dudar en ningún multiple-choice",
        content: `<p>• <strong>Checked</strong> = el <strong>C</strong>ompilador te <strong>C</strong>hequea (si no hay <code>try/throws</code>, no compila).<br>
        • <strong><code>throw</code></strong> (corto, acción inmediata) = dispara <code>new Excepcion()</code>; <strong><code>throws</code></strong> (con <em>s</em>, en la firma) = avisa qué puede salir.<br>
        • En múltiples <code>catch</code>: <strong>primero la Hija específica, después el Padre general</strong> (como un colador fino arriba de uno grueso).</p>`
      },
      relations: [
        {
          targetId: "uva1-pilares-ocultamiento",
          targetName: "Ocultamiento y Contratos de Clase (Precondiciones)",
          targetUva: "UVA 1",
          type: "Defensa del invariante",
          explanation: "Cuando un método o setter recibe un valor que viola el Contrato de Clase de UVA 1 (como saldo negativo o menos de 2 alas en Avión), usa throw new IllegalArgumentException para proteger el estado oculto."
        },
        {
          targetId: "uva2-jvm-arquitectura",
          targetName: "Compilador javac vs. Exception Handler de la JVM",
          targetUva: "UVA 2",
          type: "Dónde actúa cada categoría",
          explanation: "En el diagrama de UVA 2: javac verifica las Checked Exceptions en compilación, mientras que el subsistema Exception Handler de la JVM desenrolla el Stack buscando un bloque catch compatible en ejecución."
        },
        {
          targetId: "uva1-ciclo-vida-constructores",
          targetName: "Ausencia de Destructores y Cierre Determinístico en finally",
          targetUva: "UVA 1",
          type: "Limpieza de recursos",
          explanation: "Como el Garbage Collector de Java solo limpia memoria Heap sin garantía de instante exacto, el bloque finally cumple el rol determinístico de cerrar recursos del SO."
        },
        {
          targetId: "uva6-io",
          targetName: "Flujos I/O (IOException) e Hilos (InterruptedException)",
          targetUva: "UVA 6",
          type: "Aplicación obligatoria en UVA 6",
          explanation: "Tanto abrir/leer archivos en UVA 6.1 (IOException) como pausar un hilo con Thread.sleep() en UVA 6.3 (InterruptedException) lanzan Checked Exceptions que obligan a aplicar lo aprendido en UVA 5."
        }
      ],
      glossary: [
        { term: "Excepción", definition: "Evento anómalo representado por un objeto que ocurre durante la ejecución de un programa e interrumpe su flujo normal." },
        { term: "Checked Exception (Comprobada)", definition: "Excepción verificada en tiempo de compilación que Java obliga a capturar en un catch o declarar con throws (ej. IOException)." },
        { term: "Unchecked Exception (No Comprobada)", definition: "Excepción derivada de RuntimeException que refleja fallos lógicos en ejecución y no requiere declaración obligatoria (ej. NullPointerException)." },
        { term: "Bloque finally", definition: "Cláusula opcional posterior a try/catch cuyo código se ejecuta garantizadamente ocurra o no una excepción, destinada a liberar recursos." }
      ],
      quiz: [
        {
          q: "Diferenciá Excepciones Comprobadas (Checked) de No Comprobadas (Unchecked), da dos ejemplos de cada una y enumerá las 4 buenas prácticas de manejo vistas en la cátedra.",
          a: "Checked: el compilador javac exige obligatoriamente manejarlas con try-catch o declararlas con throws (ej. IOException, FileNotFoundException, InterruptedException). Unchecked: heredan de RuntimeException, representan errores lógicos en tiempo de ejecución y el compilador no obliga a declararlas (ej. NullPointerException, ArithmeticException, IllegalArgumentException). Las 4 buenas prácticas son: 1) capturar excepciones específicas en vez de Exception genérica, 2) nunca ignorarlas dejando bloques catch vacíos, 3) lanzarlas explícitamente con throw ante estados inválidos, y 4) crear excepciones personalizadas para errores propios del dominio."
        }
      ]
    },
    {
      id: "uva5-casos-practicos",
      code: "5.2",
      title: "Casos Prácticos Oficiales (División, Archivos y Cierre en finally) + Excepciones Personalizadas",
      tags: ["ArithmeticException", "FileNotFoundException", "BufferedReader", "close() en finally", "Excepción Personalizada"],
      highYield: true,
      story: {
        title: "Cerrar la canilla del laboratorio aunque se haya cortado la luz en medio del experimento",
        content: `<p>Estás leyendo un archivo línea por línea con una manguera abierta al disco rígido (<code>BufferedReader</code>). En la línea 50 el disco falla y salta una chispa (<code>IOException</code>). Si pusiste <code>br.close()</code> al final del bloque <code>try</code>, ¡el programa saltó directo al <code>catch</code> y <strong>nunca ejecutó el cierre</strong>! El archivo queda trabado en el sistema operativo.</p>
        <p>Por eso en el Caso Práctico 3 de la cátedra aprendemos el patrón clásico: declarás la variable <code>BufferedReader br = null;</code> <em>afuera</em> del <code>try</code>, abrís y leés adentro, y en el bloque <strong><code>finally</code></strong> preguntás <code>if (br != null)</code> y cerrás la canilla... ¡envolviendo ese <code>br.close()</code> en su propio <code>try-catch</code> chiquito por si la canilla misma se trabó al cerrar!</p>`
      },
      technical: {
        content: `<p>La Exposición de Experto 2 de UVA 5 consolida tres patrones prácticos indispensables para examen escrito y código en papel:</p>
        <ol>
          <li><strong>Caso 1 — Error aritmético en ejecución (<code>ArithmeticException</code>, Unchecked):</strong> Ocurre al dividir enteros por cero (<code>int c = 10 / 0;</code>). Se captura específicamente y se inspecciona el detalle técnico con <code>e.getMessage()</code>.</li>
          <li><strong>Caso 2 — Apertura de archivo inexistente (<code>FileNotFoundException</code>, Checked):</strong> Al instanciar <code>new FileReader(file)</code>, el compilador exige tratar <code>FileNotFoundException</code> (subclase de <code>IOException</code>).</li>
          <li><strong>Caso 3 — Garantía de cierre de flujos en <code>finally</code> (<code>TryFinallyDemo</code>):</strong>
            <ul>
              <li>Declarar la referencia <code>BufferedReader br = null;</code> <strong>antes</strong> del <code>try</code> (si la declararas adentro del <code>try</code>, sería una variable local invisible en el ámbito del <code>finally</code>).</li>
              <li>En <code>finally</code>: verificar primero <strong><code>if (br != null)</code></strong> (porque si <code>new FileReader</code> falló al abrir, <code>br</code> quedó en <code>null</code> y llamar <code>br.close()</code> tiraría <code>NullPointerException</code>!).</li>
              <li>Envolver <code>br.close()</code> en un <code>try-catch (IOException ex)</code> interno porque <code>close()</code> también declara <code>throws IOException</code>. <em>(En UVA 6 veremos cómo Java 7+ simplifica este patrón con <code>try-with-resources</code>).</em></li>
            </ul>
          </li>
          <li><strong>Cómo escribir una Excepción Personalizada (Buena práctica #4):</strong> Se crea una clase cuyo nombre termina en <code>Exception</code> que extiende de <code>Exception</code> (si querés que sea Checked) o de <code>RuntimeException</code> (si querés Unchecked) y delega el mensaje al constructor del padre con <code>super(mensaje)</code>.</li>
        </ol>`
      },
      examTrap: `<p><strong>Mirá el detalle fino si te dan a corregir un código con <code>finally</code> en el examen:</strong><br>
      Fijate tres errores clásicos que ponen a propósito en exámenes:<br>
      1) Declarar <code>BufferedReader br</code> <em>adentro</em> del <code>try</code> y querer usar <code>br</code> en <code>finally</code> (no compila por alcance de variable local).<br>
      2) Olvidar el <code>if (br != null)</code> antes de <code>br.close()</code> (riesgo de <code>NullPointerException</code> que tapa la excepción original).<br>
      3) Olvidar que <code>br.close()</code> mismo puede lanzar <code>IOException</code>.</p>`,
      example: {
        title: "Patrón completo TryFinallyDemo de cátedra + Excepción Personalizada del Dominio",
        explanation: "Tenés juntos el código exacto del Caso 3 de la diapositiva y una excepción propia lista para usar en cualquier ejercicio de final:",
        blocks: [
          {
            lang: "Java",
            label: "Caso 3 Oficial (BufferedReader + finally seguro) y Excepción Personalizada",
            code: `import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

// Excepción Personalizada Checked del dominio (hereda de Exception y pasa mensaje con super)
class ArchivoVacioException extends Exception {
    public ArchivoVacioException(String mensaje) {
        super(mensaje);
    }
}

public class TryFinallyDemo {
    public static void main(String[] args) {
        BufferedReader br = null; // Afuera del try para que sea visible en finally!
        try {
            br = new BufferedReader(new FileReader("archivo.txt"));
            String line = br.readLine();
            if (line == null) {
                throw new ArchivoVacioException("El archivo existe pero no contiene registros.");
            }
            while (line != null) {
                System.out.println(line);
                line = br.readLine();
            }
        } catch (ArchivoVacioException e) {
            System.out.println("Validación de negocio: " + e.getMessage());
        } catch (IOException e) { // También atrapa FileNotFoundException (que es subclase de IOException)
            System.out.println("Error al leer el archivo: " + e.getMessage());
        } finally {
            try {
                if (br != null) {
                    br.close(); // Garantiza liberar el descriptor de archivo pase lo que pase
                }
            } catch (IOException ex) {
                System.out.println("Error al cerrar el archivo: " + ex.getMessage());
            }
        }
    }
}`
          }
        ]
      },
      mnemonic: {
        acronym: "Afuera null · Adentro abro · En finally: if (!= null) close() con try",
        title: "Receta de 3 pasos para cerrar recursos a mano sin fallar",
        content: `<p>1️⃣ <strong>Afuera</strong> del <code>try</code>: <code>Recurso r = null;</code><br>
        2️⃣ <strong>Adentro</strong> del <code>try</code>: <code>r = new ...</code> + lectura.<br>
        3️⃣ En <strong><code>finally</code></strong>: <code>if (r != null) r.close();</code> protegido con su mini <code>try-catch</code> (o pasar a <code>try-with-resources</code> de UVA 6).</p>`
      },
      relations: [
        {
          targetId: "uva1-herencia-polimorfismo",
          targetName: "Herencia y super(mensaje) al crear Excepciones Personalizadas",
          targetUva: "UVA 1",
          type: "Extensión de jerarquía",
          explanation: "Crear una excepción personalizada aplica Herencia simple de UVA 1: tu clase extiende Exception o RuntimeException y reutiliza el atributo message heredado de Throwable invocando super(mensaje)."
        },
        {
          targetId: "uva2-palabras-flujo",
          targetName: "Alcance (Scope) de Variables Locales en el Stack",
          targetUva: "UVA 2",
          type: "Por qué br va afuera del try",
          explanation: "Por las reglas de ámbito de variables locales de UVA 2, toda variable declarada dentro de las llaves { } del try muere al cerrarse esa llave; por eso debe declararse afuera para llegar viva a finally."
        },
        {
          targetId: "uva6-io",
          targetName: "Evolución a try-with-resources y Buffering en UVA 6.1",
          targetUva: "UVA 6",
          type: "Simplificación moderna",
          explanation: "En UVA 6.1 vemos que toda esa ceremonia de 10 líneas en finally se automatiza escribiendo 'try (BufferedReader br = new BufferedReader(...)) { ... }', que cierra el recurso solo."
        }
      ],
      glossary: [
        { term: "e.getMessage()", definition: "Método heredado de Throwable que retorna la cadena descriptiva asociada a la instancia de excepción capturada." },
        { term: "Excepción Personalizada", definition: "Clase definida por el desarrollador que extiende Exception o RuntimeException para representar con semántica clara un error propio del negocio." }
      ],
      quiz: [
        {
          q: "¿Por qué en el patrón clásico de lectura con BufferedReader y finally hay que verificar 'if (br != null)' dentro del finally?",
          a: "Porque si el archivo no existía o falló el constructor 'new FileReader(\"archivo.txt\")' en la primera línea del try, la asignación a 'br' nunca se completó y 'br' sigue valiendo null. Cuando obligatoriamente se ejecuta el bloque finally, si llamáramos a 'br.close()' sin comprobar 'br != null', lanzaríamos un NullPointerException dentro del finally."
        }
      ]
    }
  ]
});
