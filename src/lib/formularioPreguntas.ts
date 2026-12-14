// Orden de las columnas en la hoja de respuestas del Google Form. Hace falta
// tenerlo acá porque respuestas_formulario.respuestas es jsonb, y Postgres no
// conserva el orden de las claves. Los "Cuál/es?" repetidos van prefijados con
// la pregunta anterior, igual que como están guardados.
const ORDEN_PREGUNTAS = [
  'Dirección de correo electrónico',
  'Nombre y apellido',
  'Fecha de nacimiento',
  'DNI',
  'Dirección',
  'Ciudad',
  'Teléfono',
  'Teléfono de emergencia y a quién pertenece',
  'Ocupación actual',
  'Estás actualmente embarazada?',
  'Estuviste embarazada?',
  'Intervenciones quirúrgicas',
  'Intervenciones quirúrgicas — Cuál/es?',
  'Enfermedades',
  'Enfermedades — Cuál/es?',
  'Alergias',
  'Alergias — Cuál/es?',
  'Antecedentes de enfermedades',
  'Antecedentes de enfermedades — Cuál/es?',
  'Medicación',
  'Medicación — Cuál/es?',
  'Tenés algún implante metálico/electrónico/marcapasos?',
  'Anticonceptivos',
  'Su piel cicatriza de forma normal?',
  'Toma medicación para la tiroides?',
  'Está bajo atención médica?',
  'Realiza actividad física?',
  'Qué actividad/es? Cuánta?',
  'Consumo de agua por día',
  'Consumo de alcohol',
  'Fuma regularmente?',
  'Toma sol?',
  'Horas de sueño por día aprox.',
  'Tiene rutina de cuidado facial?',
  'Cuál?',
  'Utiliza protector solar?',
  'Se realiza o realizó algún tratamiento facial?',
  'Cómo siente la piel al despertarse y al salir de bañarse?',
  'Suelen salirle puntos negros o granitos?',
  'Se le descama o reseca la piel?',
  'Se le sensibiliza al usar algún producto?',
  'Se realizó algún relleno facial?',
  'Cuál/es? Hace cuánto?',
  'Algo que quiera agregar?',
]

const POSICION = new Map(ORDEN_PREGUNTAS.map((pregunta, i) => [pregunta, i]))

/**
 * Pares [pregunta, respuesta] en el orden de la hoja. Una pregunta que no esté
 * en la lista (agregada o reescrita después en el form) va al final.
 */
export function respuestasOrdenadas(respuestas: Record<string, string>): [string, string][] {
  const posicion = (pregunta: string) => POSICION.get(pregunta) ?? ORDEN_PREGUNTAS.length
  return Object.entries(respuestas).sort(([a], [b]) => posicion(a) - posicion(b))
}
