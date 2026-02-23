/**
 * SISTEMA DE ESTUDIO INTERACTIVO - TESTING DE SOFTWARE
 * Desarrollado con amor para el mejor novio y futuro experto en QA.
 */

// 1. BANCO DE DATOS: Mensajes de Aliento y Amor
const mensajesAliento = [
    "Eres el más inteligente detodos¡! tu sigue",
    "Dale q es solo teoria bombon",
    "Estoy muy orgullosa de lo mucho que te esfuerzas. ¡Te amo!",
    "Tómate un respiro si lo necesitas guapo",
    "Si no entiendes vuelve a leer tesoro, vamos q puedes bombon",
    "¿Sabías que eres mi persona favorita en el mundo? <3",
    "guapo lindo muackmuack",
    "No te estreses tesoro vamos q se puede",
    "bugbugbuubugubug:vvv",
    " te amo chiquito mio 💜",
    " tu puedes miamor, fuerza,fuerza"
];

// 2. BANCO DE DATOS: Preguntas Verdadero/Falso (Extenso y Fiel al PDF)
const bancoPreguntas = [
    { q: "La calidad de software significa alcanzar la perfección absoluta.", a: false, e: "La calidad busca satisfacer requisitos y necesidades, no la perfección inexistente (Falacia del Nirvana)." },
    { q: "El QA (Aseguramiento de Calidad) se centra en los procesos.", a: true, e: "¡Correcto! QA previene errores mejorando los procesos de creación." },
    { q: "El Control de Calidad (QC) es una actividad reactiva.", a: true, e: "Sí, el QC detecta defectos una vez que el producto ya está hecho." },
    { q: "En el Ciclo de Deming, 'Evaluar' consiste en medir los resultados obtenidos.", a: true, e: "Exacto. Es la fase donde se comparan los resultados con lo planificado." },
    { q: "La norma ISO/IEC 9126 define 10 atributos principales de calidad.", a: false, e: "Define 6: Funcionalidad, Confiabilidad, Usabilidad, Eficiencia, Mantenibilidad y Portabilidad." },
    { q: "El nivel 5 de TMMI es el nivel 'Optimizado'.", a: true, e: "¡Correcto! Es donde reina la mejora continua y la prevención." },
    { q: "Un 'Error' es una equivocación humana del desarrollador.", a: true, e: "Así es. El error humano produce un defecto (bug) en el código." },
    { q: "Una 'Falla' es lo que el usuario percibe cuando el sistema no funciona.", a: true, e: "Exacto. Es la manifestación externa de un defecto." },
    { q: "El principio de 'Paradoja del Pesticida' dice que si repites las mismas pruebas, dejarán de encontrar defectos.", a: true, e: "¡Tal cual! Hay que rotar y actualizar los casos de prueba." },
    { q: "La técnica de 'Caja Blanca' se basa solo en las entradas y salidas sin ver el código.", a: false, e: "Esa es la Caja Negra. La Caja Blanca requiere conocer la estructura interna del código." },
    { q: "El testing exhaustivo es posible si se tiene suficiente tiempo.", a: false, e: "Principio 2: El testing exhaustivo es imposible debido a las infinitas combinaciones." },
    { q: "La detección temprana de defectos aumenta los costos del proyecto.", a: false, e: "¡Al contrario! Cuanto antes se detecte un error, más barato es arreglarlo." },
    { q: "El análisis de valores límite es una técnica de Caja Negra.", a: true, e: "Correcto. Se prueban los extremos de los rangos de entrada." },
    { q: "QA y Testing son exactamente lo mismo.", a: false, e: "No. El Testing es una parte del QA, pero el QA es mucho más amplio (procesos, cultura, etc.)." },
{ q: "Las pruebas funcionales evalúan cómo está implementado el código internamente.", a: false, e: "Falso. Se basan en las entradas y salidas (qué hace), no en cómo está implementado el código." },
{ q: "Las pruebas asociadas al cambio sirven para confirmar que no se introdujeron nuevos defectos tras una mejora.", a: true, e: "¡Exacto! Sirven para verificar que lo nuevo no rompió lo viejo." },
{ q: "Las pruebas estructurales están asociadas al enfoque de Caja Blanca.", a: true, e: "Correcto. En las estructurales se analiza el código y la arquitectura interna." },
{ q: "La Validación consiste en comprobar que el software cumple con las necesidades del usuario final.", a: true, e: "¡Correcto! Es confirmar que el producto final es lo que el cliente quería." },
{ q: "La Trazabilidad ayuda a identificar qué impacto tiene un cambio sobre las pruebas existentes.", a: true, e: "Exacto. Permite conectar requisitos, pruebas y defectos como un mapa." },
{ q: "Es más barato detectar un error al final del proyecto que prevenirlo al principio.", a: false, e: "¡Al revés! La prevención reduce costos y evita el retrabajo costoso." }
];

// 3. VARIABLES DE ESTADO
let preguntasMezcladas = [];
let indicePreguntaActual = 0;

// 4. FUNCIONES DE INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
    inicializarMensajes();
    inicializarQuiz();
});

// Función para mostrar mensajes de amor en los contenedores aleatorios del HTML
function inicializarMensajes() {
    const contenedores = document.querySelectorAll('.random-love-container');
    const mensajesCopia = [...mensajesAliento];
    
    contenedores.forEach(div => {
        if (mensajesCopia.length > 0) {
            const indexAleatorio = Math.floor(Math.random() * mensajesCopia.length);
            const mensaje = mensajesCopia.splice(indexAleatorio, 1)[0];
            
            div.innerHTML = `
                <div class="love-note">
                    <i>💜</i>
                    <p>${mensaje}</p>
                </div>
            `;
        }
    });
}

// 5. LÓGICA DEL QUIZ (TRIVIA)
function inicializarQuiz() {
    // Mezclamos las preguntas para que nunca sea el mismo orden
    preguntasMezcladas = bancoPreguntas.sort(() => Math.random() - 0.5);
    indicePreguntaActual = 0;
    mostrarPregunta();
}

function mostrarPregunta() {
    const container = document.getElementById('quiz-container');
    const item = preguntasMezcladas[indicePreguntaActual];

    container.innerHTML = `
        <div class="question-card">
            <p style="font-size: 0.9rem; color: var(--lavender-light);">Pregunta ${indicePreguntaActual + 1} de ${preguntasMezcladas.length}</p>
            <p style="font-size: 1.2rem; font-weight: bold;">${item.q}</p>
            <div class="btn-group">
                <button class="quiz-btn btn-true" onclick="validarRespuesta(true)">Verdadero</button>
                <button class="quiz-btn btn-false" onclick="validarRespuesta(false)">Falso</button>
            </div>
            <div id="res-feedback" class="feedback"></div>
        </div>
    `;
}

function validarRespuesta(eleccionUsuario) {
    const item = preguntasMezcladas[indicePreguntaActual];
    const feedbackDiv = document.getElementById('res-feedback');
    const botones = document.querySelectorAll('.quiz-btn');

    // Deshabilitar botones para evitar doble clic
    botones.forEach(btn => btn.disabled = true);

    feedbackDiv.style.display = "block";

    if (eleccionUsuario === item.a) {
        feedbackDiv.className = "feedback correct";
        feedbackDiv.innerHTML = `¡Correcto! ✨ ${item.e}`;
    } else {
        feedbackDiv.className = "feedback wrong";
        feedbackDiv.innerHTML = `No exactamente... 💡 ${item.e}`;
    }

    // Esperar 3 segundos y pasar a la siguiente pregunta
    setTimeout(() => {
        indicePreguntaActual++;
        if (indicePreguntaActual < preguntasMezcladas.length) {
            mostrarPregunta();
        } else {
            finalizarQuiz();
        }
    }, 3500);
}

function finalizarQuiz() {
    const container = document.getElementById('quiz-container');
    const feedbackFinal = document.getElementById('quiz-feedback');
    
    container.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h3>¡Has terminado el repaso de hoy! 🏆</h3>
            <p>Has recorrido todos los conceptos clave de Testing.</p>
            <button class="explain-btn" onclick="inicializarQuiz()">Reiniciar Test Aleatorio</button>
        </div>
    `;
    
    feedbackFinal.style.display = "block";
    feedbackFinal.innerHTML = `
        <i>💝</i>
        <p>bienuwu¡Te amo!</p>
    `;
}

// 6. FUNCIONALIDAD DE INTERFAZ (Botones de explicación sencilla)
function toggleSimple(id) {
    const elemento = document.getElementById(id);
    if (elemento.style.display === "block") {
        elemento.style.display = "none";
    } else {
        elemento.style.display = "block";
        // Pequeña animación de entrada
        elemento.style.animation = "fadeIn 0.5s";
    }
}

// Animación simple por código
const styleSheet = document.createElement("style");
styleSheet.innerText = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(styleSheet);