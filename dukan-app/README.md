# 🥑 Mi Dieta Dukan

Aplicación web para controlar las **cuatro fases del método Dukan**, llevar el
**control de peso** y consultar los **alimentos permitidos y prohibidos** de
cada etapa.

## Características

- **Las 4 fases explicadas**: Ataque, Crucero, Consolidación y Estabilización.
  - Objetivo, duración y reglas de cada fase.
  - Listado de alimentos ✅ permitidos y ⛔ prohibidos por fase.
- **Control de peso**:
  - Registro diario de peso (uno por fecha).
  - Peso inicial, peso objetivo y cálculo de IMC (opcional, con la altura).
  - Tarjetas de resumen: peso actual, pérdida desde el inicio, kilos que faltan
    y porcentaje de progreso hacia el objetivo.
  - Gráfica de evolución dibujada con `canvas` (sin librerías externas).
  - Tabla con el historial y variación (Δ) entre pesadas.
- **Datos guardados en el navegador** con `localStorage`: no se envía nada a
  ningún servidor y persisten entre sesiones.

## Uso

Al ser 100 % HTML/CSS/JS estático, basta con abrir el archivo:

```
dukan-app/index.html
```

en cualquier navegador moderno. No requiere instalación ni conexión.

## Estructura

| Archivo       | Contenido                                             |
|---------------|-------------------------------------------------------|
| `index.html`  | Estructura de la página                                |
| `styles.css`  | Estilos y diseño responsive                            |
| `data.js`     | Datos de las 4 fases (reglas, alimentos, duración)     |
| `app.js`      | Lógica: fases, registro de peso, gráfica, persistencia |

## Aviso

⚠️ Información **divulgativa** sobre el método Dukan. No sustituye el consejo de
un médico o nutricionista. Consulta siempre con un profesional antes de iniciar
cualquier dieta.
