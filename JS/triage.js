// Semáforo de urgencia: el médico elige el nivel en cada consulta (V, A o R en el backend).
const NIVELES = {
    R: { clase: 'rojo', texto: 'Semáforo rojo: atención inmediata' },
    A: { clase: 'amarillo', texto: 'Semáforo amarillo: urgente' },
    V: { clase: 'verde', texto: 'Semáforo verde: no urgente' }
};

/** Círculo de color. Sin nivel (consultas anteriores), se dibuja punteado. */
export function crearSemaforo(letra) {
    const nivel = NIVELES[letra];
    const texto = nivel ? nivel.texto : 'Sin semáforo registrado';

    const punto = document.createElement('span');
    punto.className = `semaforo semaforo--${nivel ? nivel.clase : 'sin'}`;
    punto.title = texto;
    punto.setAttribute('role', 'img');
    punto.setAttribute('aria-label', texto);   // el significado no depende solo del color
    return punto;
}