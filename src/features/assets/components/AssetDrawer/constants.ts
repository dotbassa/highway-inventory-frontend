export const VALID_UBICACION_VIA = ["ascendente", "descendente", "bidireccional"] as const;

export const VALID_UBICACION_CODIGO = [
  "no_aplica",
  "lado_izquierdo",
  "lado_derecho",
  "mediana_altura",
  "lado_izquierdo_y_lado_derecho",
  "lado_derecho_y_mediana_altura",
  "lado_izquierdo_y_mediana_altura",
  "cada_200_metros",
  "a_nivel_de_piso",
] as const;

export const UBICACION_VIA_LABELS: Record<string, string> = {
  ascendente: "Ascendente",
  descendente: "Descendente",
  bidireccional: "Bidireccional",
};

export const UBICACION_CODIGO_LABELS: Record<string, string> = {
  no_aplica: "No aplica",
  lado_izquierdo: "Lado izquierdo",
  lado_derecho: "Lado derecho",
  mediana_altura: "Mediana altura",
  lado_izquierdo_y_lado_derecho: "Lado izquierdo y derecho",
  lado_derecho_y_mediana_altura: "Lado derecho y mediana altura",
  lado_izquierdo_y_mediana_altura: "Lado izquierdo y mediana altura",
  cada_200_metros: "Cada 200 metros",
  a_nivel_de_piso: "A nivel de piso",
};

export const ESTADO_LABELS: Record<string, string> = {
  nuevo: "Nuevo",
  existente: "Existente",
  retirado: "Retirado",
};
