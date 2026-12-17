// Convierte lo que escribe el usuario en número; acepta coma o punto decimal ("73,8").
// Devuelve null si está vacío o no es un número válido, para no guardar un 0 falso.
export function parseDecimal(text: string): number | null {
  const s = text.trim().replace(",", ".");
  return /^\d+(\.\d+)?$/.test(s) ? Number(s) : null;
}
