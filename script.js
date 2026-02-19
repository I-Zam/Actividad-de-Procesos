// ============================================
// PROCESAMIENTO DE MATERIALES - SCRIPT
// Herramienta Interactiva para Educación
// ============================================

// DATOS COMPRIMIDOS
const procesosData = {
    metales: [
        {id: 1, nombre: "Fundición en Arena", ventajas: ["Bajo costo", "Formas complejas"], desventajas: ["Baja precisión", "Acabado pobre"], aplicacion: "Piezas grandes, bloques de motor", dificultad: "Fácil"},
        {id: 2, nombre: "Die Casting", ventajas: ["Alta precisión", "Producción rápida"], desventajas: ["Alto costo inicial", "Limitado a metales ligeros"], aplicacion: "Componentes de aluminio y zinc", dificultad: "Medio"},
        {id: 3, nombre: "Cera Perdida", ventajas: ["Formas muy complejas", "Excelente acabado"], desventajas: ["Muy costoso", "Lento"], aplicacion: "Joyería, componentes aeroespaciales", dificultad: "Difícil"},
        {id: 4, nombre: "Forja", ventajas: ["Excelente resistencia", "Cierra porosidades"], desventajas: ["Limitado a formas simples", "Requiere equipo pesado"], aplicacion: "Ejes, cigüeñales, componentes críticos", dificultad: "Medio"},
        {id: 5, nombre: "Laminación", ventajas: ["Producción masiva", "Control de espesor"], desventajas: ["Anisotropía", "Requiere equipos grandes"], aplicacion: "Láminas, placas, perfiles", dificultad: "Fácil"},
        {id: 6, nombre: "Extrusión", ventajas: ["Secciones constantes", "Buena precisión"], desventajas: ["Limitado a perfiles", "Alto costo inicial"], aplicacion: "Perfiles de aluminio, tuberías", dificultad: "Medio"},
        {id: 7, nombre: "Trefilado", ventajas: ["Alambres finos", "Endurecimiento por deformación"], desventajas: ["Requiere recocidos", "Lento"], aplicacion: "Alambres, cables, resortes", dificultad: "Fácil"},
        {id: 8, nombre: "Temple", ventajas: ["Aumenta dureza", "Rápido"], desventajas: ["Aumenta fragilidad", "Requiere control"], aplicacion: "Herramientas, cuchillas", dificultad: "Difícil"},
        {id: 9, nombre: "Revenido", ventajas: ["Reduce fragilidad", "Mejora tenacidad"], desventajas: ["Reduce dureza", "Requiere precisión"], aplicacion: "Ajuste de propiedades después del temple", dificultad: "Difícil"},
        {id: 10, nombre: "Recocido", ventajas: ["Ablanda el material", "Elimina tensiones"], desventajas: ["Reduce resistencia", "Lento"], aplicacion: "Preparación para deformación", dificultad: "Fácil"}
    ],
    ceramicos: [
        {id: 11, nombre: "Prensado Uniaxial", ventajas: ["Rápido", "Económico"], desventajas: ["Densidad no uniforme", "Limitado a formas simples"], aplicacion: "Baldosas, ladrillos", dificultad: "Fácil"},
        {id: 12, nombre: "Prensado Isostático", ventajas: ["Densidad uniforme", "Formas complejas"], desventajas: ["Más costoso", "Más lento"], aplicacion: "Componentes de precisión", dificultad: "Medio"},
        {id: 13, nombre: "Slip Casting", ventajas: ["Formas huecas", "Precisión"], desventajas: ["Muy lento", "Requiere moldes especiales"], aplicacion: "Porcelana, sanitarios", dificultad: "Medio"},
        {id: 14, nombre: "Extrusión de Pastas", ventajas: ["Producción continua", "Económico"], desventajas: ["Limitado a perfiles", "Requiere control"], aplicacion: "Tuberías cerámicas, ladrillos", dificultad: "Fácil"},
        {id: 15, nombre: "Sinterización", ventajas: ["Densificación", "Propiedades mejoradas"], desventajas: ["Requiere altas temperaturas", "Lento"], aplicacion: "Cerámica técnica, óxidos", dificultad: "Difícil"},
        {id: 16, nombre: "Vitrificación", ventajas: ["Impermeable", "Durabilidad"], desventajas: ["Requiere altas temperaturas", "Frágil"], aplicacion: "Porcelana, esmaltes", dificultad: "Difícil"},
        {id: 17, nombre: "Soplado de Vidrio", ventajas: ["Formas complejas", "Rápido"], desventajas: ["Requiere habilidad", "Limitaciones de tamaño"], aplicacion: "Botellas, vasos, adornos", dificultad: "Medio"},
        {id: 18, nombre: "Vidrio Flotado", ventajas: ["Superficie plana", "Económico"], desventajas: ["Limitado a láminas", "Requiere equipos especiales"], aplicacion: "Vidrios de ventanas", dificultad: "Fácil"},
        {id: 19, nombre: "Templado Térmico", ventajas: ["Resistencia a impacto", "Seguridad"], desventajas: ["No se puede cortar después", "Más costoso"], aplicacion: "Vidrios de seguridad, puertas", dificultad: "Medio"}
    ],
    polimeros: [
        {id: 20, nombre: "Moldeo por Inyección", ventajas: ["Producción masiva", "Precisión"], desventajas: ["Alto costo inicial", "Limitado a termoplásticos"], aplicacion: "Juguetes, componentes electrónicos", dificultad: "Fácil"},
        {id: 21, nombre: "Extrusión de Plástico", ventajas: ["Producción continua", "Económico"], desventajas: ["Limitado a perfiles", "Requiere control"], aplicacion: "Tuberías, películas, perfiles", dificultad: "Fácil"},
        {id: 22, nombre: "Moldeo por Soplado", ventajas: ["Formas huecas", "Económico"], desventajas: ["Limitado a termoplásticos", "Espesor no uniforme"], aplicacion: "Botellas, tanques", dificultad: "Medio"},
        {id: 23, nombre: "Termoformado", ventajas: ["Formas complejas", "Bajo costo de moldes"], desventajas: ["Espesor variable", "Limitado a láminas"], aplicacion: "Empaques, bandejas, señalética", dificultad: "Fácil"},
        {id: 24, nombre: "Moldeo por Compresión", ventajas: ["Bajo costo", "Buenas propiedades"], desventajas: ["Lento", "Limitado a termoestables"], aplicacion: "Componentes eléctricos, aislantes", dificultad: "Medio"},
        {id: 25, nombre: "RTM (Resin Transfer Molding)", ventajas: ["Bajo costo de moldes", "Buenas propiedades"], desventajas: ["Más lento", "Requiere control"], aplicacion: "Componentes reforzados, autopartes", dificultad: "Difícil"}
    ],
    compuestos: [
        {id: 26, nombre: "Laminado Manual", ventajas: ["Bajo costo", "Flexible"], desventajas: ["Lento", "Calidad variable"], aplicacion: "Barcos, tanques, estructuras", dificultad: "Fácil"},
        {id: 27, nombre: "Pultrusión", ventajas: ["Producción continua", "Propiedades uniformes"], desventajas: ["Limitado a perfiles", "Requiere equipos especiales"], aplicacion: "Perfiles reforzados, tuberías", dificultad: "Medio"},
        {id: 28, nombre: "Filament Winding", ventajas: ["Excelente resistencia", "Optimizado para presión"], desventajas: ["Limitado a formas cilíndricas", "Costoso"], aplicacion: "Tanques de presión, tuberías", dificultad: "Difícil"},
        {id: 29, nombre: "Infiltración Líquida", ventajas: ["Buena densidad", "Propiedades mejoradas"], desventajas: ["Requiere control", "Más costoso"], aplicacion: "Compuestos de matriz metálica", dificultad: "Difícil"},
        {id: 30, nombre: "CVI (Chemical Vapor Infiltration)", ventajas: ["Densidad uniforme", "Propiedades excelentes"], desventajas: ["Muy costoso", "Muy lento"], aplicacion: "Compuestos de matriz cerámica de alto desempeño", dificultad: "Difícil"}
    ],
    aditiva: [
        {id: 31, nombre: "FDM (Fused Deposition Modeling)", ventajas: ["Bajo costo", "Fácil de usar"], desventajas: ["Baja resolución", "Limitado a termoplásticos"], aplicacion: "Prototipos, piezas funcionales", dificultad: "Fácil"},
        {id: 32, nombre: "SLA (Stereolithography)", ventajas: ["Alta resolución", "Precisión"], desventajas: ["Costoso", "Limitado a resinas"], aplicacion: "Joyería, prototipado de precisión", dificultad: "Medio"},
        {id: 33, nombre: "SLS (Selective Laser Sintering)", ventajas: ["Formas complejas", "Sin soportes"], desventajas: ["Muy costoso", "Acabado pobre"], aplicacion: "Componentes complejos, metales", dificultad: "Difícil"},
        {id: 34, nombre: "Binder Jetting", ventajas: ["Rápido", "Bajo costo"], desventajas: ["Baja resistencia", "Requiere post-procesamiento"], aplicacion: "Moldes, modelos", dificultad: "Medio"},
        {id: 35, nombre: "Metal Printing", ventajas: ["Geometrías complejas", "Bajo desperdicio"], desventajas: ["Muy costoso", "Requiere post-procesamiento"], aplicacion: "Componentes aeroespaciales, médicos", dificultad: "Difícil"}
    ]
};

// ESTADO GLOBAL
let currentView = 'mapa-mental';
let selectedFamilia = null;
let selectedProceso = null;
let quizPreguntas = [];
let quizScore = 0;
let currentQuizQuestion = 0;
let todasLasProcesos = [];

// INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
    // Compilar todos los procesos
    todasLasProcesos = Object.values(procesosData).flat();
    
    // Llenar selectores de comparación
    populateComparacionSelects();
});

// ============================================
// NAVEGACIÓN DE VISTAS
// ============================================

function switchView(viewName) {
    // Ocultar todas las vistas
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    
    // Ocultar todos los botones de navegación
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Mostrar vista seleccionada
    const view = document.getElementById(viewName);
    if (view) {
        view.classList.add('active');
    }
    
    // Marcar botón como activo
    event.target.classList.add('active');
    
    currentView = viewName;
}

// ============================================
// MAPA MENTAL
// ============================================

function selectFamilia(familia) {
    selectedFamilia = familia;
    const procesos = procesosData[familia] || [];
    
    const panel = document.getElementById('procesos-panel');
    const list = document.getElementById('procesos-list');
    
    list.innerHTML = procesos.map(p => `
        <div class="proceso-item" onclick="selectProceso('${familia}', ${p.id})">
            <h4>${p.nombre}</h4>
            <p>Dificultad: ${p.dificultad}</p>
        </div>
    `).join('');
    
    panel.style.display = 'block';
    document.getElementById('proceso-detail').style.display = 'none';
}

function selectProceso(familia, procesoId) {
    const procesos = procesosData[familia];
    const proceso = procesos.find(p => p.id === procesoId);
    
    if (!proceso) return;
    
    selectedProceso = proceso;
    
    const detail = document.getElementById('proceso-detail');
    const content = document.getElementById('detail-content');
    
    content.innerHTML = `
        <h2>${proceso.nombre}</h2>
        
        <div class="detail-section">
            <h3>📋 Descripción</h3>
            <p>${proceso.aplicacion}</p>
        </div>
        
        <div class="detail-section">
            <h3>✅ Ventajas</h3>
            <div class="ventajas">
                <ul>
                    ${proceso.ventajas.map(v => `<li>${v}</li>`).join('')}
                </ul>
            </div>
        </div>
        
        <div class="detail-section">
            <h3>❌ Desventajas</h3>
            <div class="desventajas">
                <ul>
                    ${proceso.desventajas.map(d => `<li>${d}</li>`).join('')}
                </ul>
            </div>
        </div>
        
        <div class="detail-section">
            <h3>🎯 Aplicaciones Industriales</h3>
            <p>${proceso.aplicacion}</p>
        </div>
        
        <div class="detail-section">
            <h3>📊 Nivel de Dificultad</h3>
            <p><strong>${proceso.dificultad}</strong></p>
        </div>
    `;
    
    detail.style.display = 'block';
}

function closeProcesosPanel() {
    document.getElementById('procesos-panel').style.display = 'none';
    document.getElementById('proceso-detail').style.display = 'none';
}

function closeProcesoDetail() {
    document.getElementById('proceso-detail').style.display = 'none';
}

// ============================================
// QUIZ
// ============================================

function startQuiz() {
    quizPreguntas = generarPreguntas();
    quizScore = 0;
    currentQuizQuestion = 0;
    mostrarPreguntaQuiz();
}

function generarPreguntas() {
    const preguntas = [];
    
    for (let i = 0; i < 10; i++) {
        const proceso = todasLasProcesos[Math.floor(Math.random() * todasLasProcesos.length)];
        const tipo = Math.random() > 0.5 ? 'ventaja' : 'aplicacion';
        
        let pregunta, respuestaCorrecta;
        
        if (tipo === 'ventaja') {
            pregunta = `¿Cuál es una ventaja de ${proceso.nombre}?`;
            respuestaCorrecta = proceso.ventajas[0];
        } else {
            pregunta = `¿Cuál es una aplicación de ${proceso.nombre}?`;
            respuestaCorrecta = proceso.aplicacion;
        }
        
        const opciones = [respuestaCorrecta];
        
        // Agregar opciones incorrectas
        while (opciones.length < 4) {
            const otroProceso = todasLasProcesos[Math.floor(Math.random() * todasLasProcesos.length)];
            const opcion = tipo === 'ventaja' ? otroProceso.ventajas[0] : otroProceso.aplicacion;
            
            if (!opciones.includes(opcion)) {
                opciones.push(opcion);
            }
        }
        
        preguntas.push({
            pregunta: pregunta,
            respuestaCorrecta: respuestaCorrecta,
            opciones: opciones.sort(() => Math.random() - 0.5),
            proceso: proceso.nombre
        });
    }
    
    return preguntas;
}

function mostrarPreguntaQuiz() {
    if (currentQuizQuestion >= quizPreguntas.length) {
        mostrarResultadosQuiz();
        return;
    }
    
    const pregunta = quizPreguntas[currentQuizQuestion];
    const content = document.getElementById('quiz-content');
    
    content.innerHTML = `
        <div class="question">
            <h3>${pregunta.pregunta}</h3>
            <p style="color:#999; font-size:0.9em;">Proceso: ${pregunta.proceso}</p>
            <div class="options">
                ${pregunta.opciones.map((opcion, idx) => `
                    <div class="option" onclick="responderQuiz('${opcion}', '${pregunta.respuestaCorrecta}')">
                        ${opcion}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    document.getElementById('quiz-progress').textContent = `Pregunta ${currentQuizQuestion + 1} de ${quizPreguntas.length}`;
}

function responderQuiz(respuesta, correcta) {
    const opciones = document.querySelectorAll('.option');
    opciones.forEach(op => op.style.pointerEvents = 'none');
    
    opciones.forEach(op => {
        if (op.textContent.includes(respuesta)) {
            if (respuesta === correcta) {
                op.classList.add('correct');
                quizScore++;
            } else {
                op.classList.add('incorrect');
            }
        }
        
        if (op.textContent.includes(correcta)) {
            op.classList.add('correct');
        }
    });
    
    setTimeout(() => {
        currentQuizQuestion++;
        mostrarPreguntaQuiz();
    }, 1500);
}

function mostrarResultadosQuiz() {
    const porcentaje = Math.round((quizScore / quizPreguntas.length) * 100);
    const content = document.getElementById('quiz-content');
    
    content.innerHTML = `
        <div style="text-align:center; padding:30px;">
            <h2 style="color:#3B82F6; font-size:2em;">¡Quiz Completado!</h2>
            <p style="font-size:1.5em; margin:20px 0;">Puntuación: ${quizScore}/${quizPreguntas.length}</p>
            <p style="font-size:1.2em; color:#666;">Porcentaje: ${porcentaje}%</p>
        </div>
    `;
    
    document.getElementById('quiz-score').style.display = 'block';
    document.getElementById('score-text').textContent = `${quizScore}/${quizPreguntas.length} (${porcentaje}%)`;
}

function resetQuiz() {
    document.getElementById('quiz-content').innerHTML = '<p style="text-align:center; color:#999;">Haz clic en "Comenzar" para empezar</p>';
    document.getElementById('quiz-score').style.display = 'none';
    quizScore = 0;
    currentQuizQuestion = 0;
}

// ============================================
// COMPARACIÓN
// ============================================

function populateComparacionSelects() {
    const select1 = document.getElementById('proceso1-select');
    const select2 = document.getElementById('proceso2-select');
    
    todasLasProcesos.forEach(proceso => {
        const option1 = document.createElement('option');
        option1.value = proceso.id;
        option1.textContent = proceso.nombre;
        select1.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = proceso.id;
        option2.textContent = proceso.nombre;
        select2.appendChild(option2);
    });
}

function updateComparacion() {
    const id1 = parseInt(document.getElementById('proceso1-select').value);
    const id2 = parseInt(document.getElementById('proceso2-select').value);
    
    if (!id1 || !id2) return;
    
    const proceso1 = todasLasProcesos.find(p => p.id === id1);
    const proceso2 = todasLasProcesos.find(p => p.id === id2);
    
    if (!proceso1 || !proceso2) return;
    
    const result = document.getElementById('comparacion-result');
    const tbody = document.getElementById('comparacion-tbody');
    
    document.getElementById('comp-header1').textContent = proceso1.nombre;
    document.getElementById('comp-header2').textContent = proceso2.nombre;
    
    const criterios = [
        {nombre: 'Costo', p1: proceso1.ventajas.includes('Bajo costo') ? 'Bajo' : 'Alto', p2: proceso2.ventajas.includes('Bajo costo') ? 'Bajo' : 'Alto'},
        {nombre: 'Velocidad', p1: proceso1.ventajas.includes('Rápido') ? 'Rápido' : 'Lento', p2: proceso2.ventajas.includes('Rápido') ? 'Rápido' : 'Lento'},
        {nombre: 'Precisión', p1: proceso1.ventajas.includes('Precisión') ? 'Alta' : 'Media', p2: proceso2.ventajas.includes('Precisión') ? 'Alta' : 'Media'},
        {nombre: 'Complejidad de Formas', p1: proceso1.ventajas.includes('Formas complejas') ? 'Sí' : 'No', p2: proceso2.ventajas.includes('Formas complejas') ? 'Sí' : 'No'},
        {nombre: 'Dificultad', p1: proceso1.dificultad, p2: proceso2.dificultad}
    ];
    
    tbody.innerHTML = criterios.map(c => `
        <tr>
            <td><strong>${c.nombre}</strong></td>
            <td>${c.p1}</td>
            <td>${c.p2}</td>
        </tr>
    `).join('');
    
    result.style.display = 'block';
}
