/**
 * Hook para detectar inactividad del usuario y gestionar timeout de sesión
 * 
 * @features
 * - Detecta inactividad (mouse, teclado, touch)
 * - Muestra advertencia antes de cerrar sesión
 * - Auto-logout después de tiempo configurado
 * - Renovación automática de sesión al detectar actividad
 */

import { useEffect, useRef, useState } from "react";
import { useAuthStore } from "../stores/authStore";

interface UseSessionTimeoutOptions {
  /**
   * Tiempo de inactividad antes de mostrar advertencia (ms)
   * @default 3600000 (1 hora)
   */
  warningTimeout?: number;
  
  /**
   * Tiempo total máximo de sesión (ms)
   * @default 7200000 (2 horas)
   */
  maxSessionTime?: number;
  
  /**
   * Tiempo de la advertencia antes de logout (ms)
   * @default 120000 (2 minutos)
   */
  warningDuration?: number;
  
  /**
   * Eventos que resetean el timer de inactividad
   */
  events?: string[];
}

const DEFAULT_OPTIONS: Required<UseSessionTimeoutOptions> = {
  warningTimeout: 60 * 60 * 1000,      // 1 hora
  maxSessionTime: 2 * 60 * 60 * 1000,  // 2 horas
  warningDuration: 2 * 60 * 1000,       // 2 minutos
  events: [
    "mousedown",
    "mousemove",
    "keypress",
    "scroll",
    "touchstart",
    "click",
  ],
};

export function useSessionTimeout(options?: UseSessionTimeoutOptions) {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  
  const [showWarning, setShowWarning] = useState(false);
  const [countdown, setCountdown] = useState(0);
  
  const warningTimerRef = useRef<number | null>(null);
  const logoutTimerRef = useRef<number | null>(null);
  const countdownIntervalRef = useRef<number | null>(null);
  const sessionStartRef = useRef<number>(Date.now());
  
  const logout = useAuthStore((state) => state.logout);

  /**
   * Limpia todos los timers
   */
  const clearTimers = () => {
    if (warningTimerRef.current) {
      window.clearTimeout(warningTimerRef.current);
      warningTimerRef.current = null;
    }
    if (logoutTimerRef.current) {
      window.clearTimeout(logoutTimerRef.current);
      logoutTimerRef.current = null;
    }
    if (countdownIntervalRef.current) {
      window.clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
  };

  /**
   * Cierra la sesión del usuario
   */
  const handleLogout = () => {
    clearTimers();
    logout();
    setShowWarning(false);
  };

  /**
   * Inicia el countdown de la advertencia
   */
  const startCountdown = () => {
    setCountdown(Math.floor(opts.warningDuration / 1000));
    
    countdownIntervalRef.current = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          handleLogout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  /**
   * Muestra la advertencia de inactividad
   */
  const showWarningModal = () => {
    setShowWarning(true);
    startCountdown();
    
    // Timer final para logout automático
    logoutTimerRef.current = window.setTimeout(() => {
      handleLogout();
    }, opts.warningDuration);
  };

  /**
   * Resetea los timers de inactividad
   */
  const resetTimers = () => {
    const sessionTime = Date.now() - sessionStartRef.current;
    
    // Si ya pasó el tiempo máximo de sesión, logout directo
    if (sessionTime >= opts.maxSessionTime) {
      handleLogout();
      return;
    }
    
    clearTimers();
    setShowWarning(false);
    
    // Calcular tiempo restante hasta advertencia
    const remainingSessionTime = opts.maxSessionTime - sessionTime;
    const timeUntilWarning = Math.min(opts.warningTimeout, remainingSessionTime - opts.warningDuration);
    
    if (timeUntilWarning > 0) {
      warningTimerRef.current = window.setTimeout(() => {
        showWarningModal();
      }, timeUntilWarning);
    } else {
      // Muy poco tiempo restante, mostrar advertencia inmediatamente
      showWarningModal();
    }
  };

  /**
   * Extiende la sesión del usuario
   */
  const extendSession = () => {
    sessionStartRef.current = Date.now();
    resetTimers();
  };

  /**
   * Calcula tiempo restante de sesión en formato legible
   */
  const getSessionTimeRemaining = () => {
    const elapsed = Date.now() - sessionStartRef.current;
    const remaining = opts.maxSessionTime - elapsed;
    
    if (remaining <= 0) return "0:00";
    
    const hours = Math.floor(remaining / (60 * 60 * 1000));
    const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
    
    return hours > 0 ? `${hours}:${minutes.toString().padStart(2, "0")}` : `${minutes}:00`;
  };

  // Configurar listeners de actividad
  useEffect(() => {
    const handleActivity = () => {
      if (!showWarning) {
        resetTimers();
      }
    };

    // Iniciar timers
    resetTimers();

    // Agregar event listeners
    opts.events.forEach((event) => {
      window.addEventListener(event, handleActivity);
    });

    // Cleanup
    return () => {
      clearTimers();
      opts.events.forEach((event) => {
        window.removeEventListener(event, handleActivity);
      });
    };
  }, [showWarning]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    showWarning,
    countdown,
    extendSession,
    handleLogout,
    getSessionTimeRemaining,
  };
}
