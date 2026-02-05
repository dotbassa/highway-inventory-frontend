/**
 * Configuración para testing del timeout de sesión
 * 
 * Para probar el sistema rápidamente:
 * 1. Importa esta configuración en AuthenticatedLayout.tsx
 * 2. Úsala en lugar de la configuración de producción
 * 3. El modal aparecerá después de 20 segundos de inactividad
 */

export const SESSION_TIMEOUT_TEST_CONFIG = {
  warningTimeout: 20 * 1000,      // 20 segundos → muestra advertencia
  maxSessionTime: 60 * 1000,      // 1 minuto → logout forzado
  warningDuration: 15 * 1000,     // 15 segundos para decidir
};

export const SESSION_TIMEOUT_PRODUCTION_CONFIG = {
  warningTimeout: 60 * 60 * 1000,      // 1 hora → muestra advertencia
  maxSessionTime: 2 * 60 * 60 * 1000,  // 2 horas → logout forzado
  warningDuration: 2 * 60 * 1000,       // 2 minutos para decidir
};

// Usar según ambiente
export const getSessionTimeoutConfig = () => {
  const isDevelopment = import.meta.env.DEV;
  const isTestMode = localStorage.getItem('TEST_SESSION_TIMEOUT') === 'true';
  
  if (isDevelopment && isTestMode) {
    return SESSION_TIMEOUT_TEST_CONFIG;
  }
  
  return SESSION_TIMEOUT_PRODUCTION_CONFIG;
};

/**
 * Para activar modo test, ejecuta en la consola del navegador:
 * localStorage.setItem('TEST_SESSION_TIMEOUT', 'true');
 * 
 * Para desactivarlo:
 * localStorage.removeItem('TEST_SESSION_TIMEOUT');
 */
