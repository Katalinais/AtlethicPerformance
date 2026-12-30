// Funcionalidades fuera del alcance de la Fase 1. Siguen en el código pero
// apagadas: sin enlaces en la navegación y con 404 en sus rutas (ver `proxy.ts`).
export const features = {
  calendar: false, // /calendario y /entrenador/agenda
  challenges: false, // /retos
};

export const disabledRoutes = [
  ...(features.calendar ? [] : ["/calendario", "/entrenador/agenda"]),
  ...(features.challenges ? [] : ["/retos"]),
];
