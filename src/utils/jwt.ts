/**
 * Utilidades para manejar JWT tokens
 */

/**
 * Decodifica un JWT token y retorna su payload
 * @param token - Token JWT a decodificar
 * @returns Payload decodificado o null si el token es inválido
 */
export function decodeJWT(
  token: string | null | undefined
): Record<string, any> | null {
  try {
    // Validar que el token no sea null o undefined
    if (!token || typeof token !== "string") {
      return null;
    }

    // Un JWT tiene 3 partes separadas por puntos: header.payload.signature
    const parts = token.split(".");

    if (parts.length !== 3) {
      return null;
    }

    // El payload es la segunda parte (índice 1)
    const payload = parts[1];

    // Decodificar de base64url a string
    const decoded = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));

    // Parsear el JSON
    const parsed = JSON.parse(decoded);

    return parsed;
  } catch (error) {
    return null;
  }
}

/**
 * Verifica si un token JWT ha expirado
 * @param token - Token JWT a verificar
 * @returns true si el token ha expirado, false si aún es válido
 */
export function isTokenExpired(token: string | null | undefined): boolean {
  if (!token) return true;

  const payload = decodeJWT(token);

  if (!payload || !payload.exp) {
    return true; // Si no tiene exp, considerarlo expirado
  }

  // exp viene en segundos, Date.now() está en milisegundos
  const expirationTime = payload.exp * 1000;
  const currentTime = Date.now();

  return currentTime >= expirationTime;
}
