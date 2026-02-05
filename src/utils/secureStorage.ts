/**
 * Secure Storage Utilities
 *
 */

/**
 * Codifica datos en base64 (ofuscación básica)
 * NO es encriptación real, solo dificulta lectura casual
 */
function encode(data: string): string {
  try {
    return btoa(encodeURIComponent(data));
  } catch {
    return data;
  }
}

/**
 * Decodifica datos de base64
 */
function decode(data: string): string {
  try {
    return decodeURIComponent(atob(data));
  } catch {
    return data;
  }
}

/**
 * Genera un prefijo único por sesión del navegador
 * Esto ayuda a invalidar automáticamente tokens en nuevas sesiones
 */
function getSessionPrefix(): string {
  const key = "__session_id__";
  let sessionId = sessionStorage.getItem(key);

  if (!sessionId) {
    sessionId = `s_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    sessionStorage.setItem(key, sessionId);
  }

  return sessionId;
}

/**
 * Almacena un valor de forma más segura
 * Usa sessionStorage (se borra al cerrar el navegador) con ofuscación
 */
export function secureSet(key: string, value: string): void {
  try {
    const prefixedKey = `${getSessionPrefix()}_${key}`;
    const encoded = encode(value);
    sessionStorage.setItem(prefixedKey, encoded);
  } catch (error) {}
}

/**
 * Recupera un valor almacenado de forma segura
 */
export function secureGet(key: string): string | null {
  try {
    const prefixedKey = `${getSessionPrefix()}_${key}`;
    const encoded = sessionStorage.getItem(prefixedKey);

    if (!encoded) return null;

    return decode(encoded);
  } catch (error) {
    return null;
  }
}

/**
 * Elimina un valor almacenado
 */
export function secureRemove(key: string): void {
  try {
    const prefixedKey = `${getSessionPrefix()}_${key}`;
    sessionStorage.removeItem(prefixedKey);
  } catch (error) {}
}

/**
 * Limpia todos los datos seguros almacenados
 */
export function secureClear(): void {
  try {
    const prefix = getSessionPrefix();
    const keys = Object.keys(sessionStorage);

    keys.forEach((key) => {
      if (key.startsWith(prefix)) {
        sessionStorage.removeItem(key);
      }
    });

    sessionStorage.removeItem("__session_id__");
  } catch (error) {}
}

/**
 * Verifica si hay una sesión activa válida
 */
export function hasActiveSession(): boolean {
  return sessionStorage.getItem("__session_id__") !== null;
}
