/* ============================================
   GENERADOR DE CERTIFICADOS - APP.JS
   ============================================ */

// ====== ELEMENTOS DEL DOM ======
const formulario = document.getElementById('formulario-certificado');
const inputNombre = document.getElementById('inputNombre');
const inputCurso = document.getElementById('inputCurso');
const inputFecha = document.getElementById('inputFecha');

const nombre = document.getElementById('nombre');
const curso = document.getElementById('curso');
const fecha = document.getElementById('fecha');

const btnGenerar = document.getElementById('btnGenerar');
const btnLimpiar = document.getElementById('btnLimpiar');
const btnDescargarPDF = document.getElementById('btnDescargarPDF');
const btnImprimir = document.getElementById('btnImprimir');

const certificado = document.getElementById('certificado');

// ====== ESTADO GLOBAL ======
let certificadoGenerado = false;

// ====== INICIALIZACIÓN ======
document.addEventListener('DOMContentLoaded', () => {
    inicializarEventos();
    establecerFechaHoy();
});

// ====== FUNCIONES DE EVENTOS ======

/**
 * Inicializa todos los eventos de la aplicación
 */
function inicializarEventos() {
    // Eventos de entrada en tiempo real
    inputNombre.addEventListener('input', actualizarNombre);
    inputCurso.addEventListener('input', actualizarCurso);
    inputFecha.addEventListener('change', actualizarFecha);

    // Eventos de botones
    btnGenerar.addEventListener('click', generarCertificado);
    btnLimpiar.addEventListener('click', (e) => {
        e.preventDefault();
        limpiarFormulario();
    });
    btnDescargarPDF.addEventListener('click', descargarPDF);
    btnImprimir.addEventListener('click', imprimirCertificado);

    // Validación en tiempo real
    inputNombre.addEventListener('blur', validarNombre);
    inputCurso.addEventListener('blur', validarCurso);
    inputFecha.addEventListener('blur', validarFecha);
}

/**
 * Actualiza el nombre en el certificado en tiempo real
 */
function actualizarNombre() {
    const valor = inputNombre.value.trim();
    if (valor) {
        nombre.textContent = valor.toUpperCase();
        limpiarError('errorNombre');
    } else {
        nombre.textContent = '[Nombre del Participante]';
    }
}

/**
 * Actualiza el curso en el certificado en tiempo real
 */
function actualizarCurso() {
    const valor = inputCurso.value.trim();
    if (valor) {
        curso.textContent = valor;
        limpiarError('errorCurso');
    } else {
        curso.textContent = '[Nombre del Curso]';
    }
}

/**
 * Actualiza la fecha en el certificado en tiempo real
 */
function actualizarFecha() {
    const valor = inputFecha.value;
    if (valor) {
        const fechaObj = new Date(valor);
        const fechaFormato = formatearFecha(fechaObj);
        fecha.textContent = fechaFormato;
        limpiarError('errorFecha');
    } else {
        fecha.textContent = '[DD/MM/YYYY]';
    }
}

// ====== VALIDACIÓN ======

/**
 * Valida que el nombre no esté vacío
 */
function validarNombre() {
    const valor = inputNombre.value.trim();
    if (!valor) {
        mostrarError('errorNombre', 'El nombre es requerido');
        return false;
    } else if (valor.length < 3) {
        mostrarError('errorNombre', 'El nombre debe tener al menos 3 caracteres');
        return false;
    }
    return true;
}

/**
 * Valida que el curso no esté vacío
 */
function validarCurso() {
    const valor = inputCurso.value.trim();
    if (!valor) {
        mostrarError('errorCurso', 'El nombre del curso es requerido');
        return false;
    } else if (valor.length < 3) {
        mostrarError('errorCurso', 'El curso debe tener al menos 3 caracteres');
        return false;
    }
    return true;
}

/**
 * Valida que la fecha esté seleccionada
 */
function validarFecha() {
    const valor = inputFecha.value;
    if (!valor) {
        mostrarError('errorFecha', 'La fecha es requerida');
        return false;
    }

    const fechaSeleccionada = new Date(valor);
    const hoy = new Date();

    if (fechaSeleccionada > hoy) {
        mostrarError('errorFecha', 'La fecha no puede ser en el futuro');
        return false;
    }

    return true;
}

/**
 * Valida todos los campos del formulario
 */
function validarFormularioCompleto() {
    const esValido = 
        validarNombre() && 
        validarCurso() && 
        validarFecha();
    
    return esValido;
}

/**
 * Muestra un mensaje de error
 */
function mostrarError(idError, mensaje) {
    const elemento = document.getElementById(idError);
    elemento.textContent = mensaje;
    elemento.classList.add('mostrar');
}

/**
 * Limpia un mensaje de error
 */
function limpiarError(idError) {
    const elemento = document.getElementById(idError);
    elemento.textContent = '';
    elemento.classList.remove('mostrar');
}

// ====== FUNCIONES PRINCIPALES ======

/**
 * Genera el certificado validando el formulario
 */
function generarCertificado(e) {
    e.preventDefault();

    if (!validarFormularioCompleto()) {
        console.log('Formulario inválido');
        return;
    }

    certificadoGenerado = true;
    animarCertificado();
    console.log('✓ Certificado generado correctamente');
}

/**
 * Añade una animación al certificado
 */
function animarCertificado() {
    certificado.style.animation = 'none';
    // Trigger para reiniciar la animación
    setTimeout(() => {
        certificado.style.animation = 'fadeIn 0.5s ease-in-out';
    }, 10);
}

/**
 * Limpia el formulario y la vista previa
 */
function limpiarFormulario() {
    formulario.reset();
    nombre.textContent = '[Nombre del Participante]';
    curso.textContent = '[Nombre del Curso]';
    fecha.textContent = '[DD/MM/YYYY]';
    establecerFechaHoy();
    certificadoGenerado = false;
    
    // Limpiar errores
    document.querySelectorAll('.error-mensaje').forEach(error => {
        error.classList.remove('mostrar');
        error.textContent = '';
    });

    console.log('Formulario limpiado');
}

/**
 * Descargar el certificado como PDF
 */
function descargarPDF() {
    if (!certificadoGenerado) {
        alert('Por favor, genera el certificado primero');
        return;
    }

    const nombreArchivo = `Certificado_${inputNombre.value.replace(/\s+/g, '_')}_${new Date().getTime()}.pdf`;

    const opciones = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: nombreArchivo,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { orientation: 'landscape', unit: 'in', format: 'a4' },
        pagebreak: { mode: 'css' }
    };

    // Usar el elemento del certificado
    html2pdf().set(opciones).from(certificado).save();
    
    console.log('PDF descargado: ' + nombreArchivo);
}

/**
 * Imprime el certificado
 */
function imprimirCertificado() {
    if (!certificadoGenerado) {
        alert('Por favor, genera el certificado primero');
        return;
    }

    window.print();
}

// ====== FUNCIONES UTILITARIAS ======

/**
 * Establece la fecha de hoy en el input de fecha
 */
function establecerFechaHoy() {
    const hoy = new Date();
    const año = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    
    inputFecha.value = `${año}-${mes}-${dia}`;
    inputFecha.max = `${año}-${mes}-${dia}`;
}

/**
 * Formatea una fecha al formato DD/MM/YYYY
 *
 * @param {Date} fecha - Objeto de fecha a formatear
 * @returns {string} Fecha formateada
 */
function formatearFecha(fecha) {
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const año = fecha.getFullYear();
    
    return `${dia}/${mes}/${año}`;
}

/**
 * Obtiene el nombre de un mes en español
 *
 * @param {number} numeroMes - Número del mes (0-11)
 * @returns {string} Nombre del mes
 */
function obtenerNombreMes(numeroMes) {
    const meses = [
        'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
        'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
    ];
    return meses[numeroMes];
}

// ====== VERIFICACIÓN INICIAL ======
console.log('✓ Script de Generador de Certificados cargado correctamente');
