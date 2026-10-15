# Especificación funcional — The Cock Race Game

> Fuente de verdad funcional. Si el código y este documento no coinciden, uno de los dos tiene un error.
> Origen de los valores: proyecto Stitch `projects/13934697617744607486` (8 pantallas) + decisiones del equipo.

## 1. Objetivo del juego
El usuario ingresa datos de su gallo y ve **hasta dónde llegó** (kilómetros acumulados), con comparaciones divertidas contra referencias del mundo.

## 2. Entradas del usuario (`RaceInput`)

| Campo | Valores | Notas |
|---|---|---|
| `roosterId` | `shadow`, `goldie`, `blaze` | **Cosmético.** Modificador de fórmula = 1.0 para los tres (configurable). |
| `spanCm` | número (cm). Atajos del diseño: 5, 15, 30 | Envergadura de zancada. |
| `frequency.mode` | `daily` \| `weekly` | Interruptor Diario / Semanal. |
| `frequency.times` | entero ≥ 0 | `daily`: veces **por día**. `weekly`: veces **por semana**. |
| `period` | `month` \| `sixMonths` \| `year` \| `lifetime` | Ventana de tiempo. |
| `lifetimeRange` | `{ fromAge, toAge }` (años) | **Solo si `period = lifetime`.** Ej. 16 → 23 = 7 años de carrera. |

## 3. Fórmula `ballistic-v1`

```
días        = period fijo (30 | 180 | 365)   ó   (toAge − fromAge) × 365   si lifetime
sesiones    = daily  ? times × días
                     : times × (días / 7)
km          = (spanCm × stridesPerSession × sesiones × roosterModifier) / cmPerKm
```

Parámetros (en `src/config/formula.config.ts`):
- `stridesPerSession = 1000`
- `cmPerKm = 100000`
- `periodDays = { month: 30, sixMonths: 180, year: 365 }`
- `daysPerYear = 365`
- `roosterModifier = { shadow: 1, goldie: 1, blaze: 1 }`

### Decisiones confirmadas
- "Diario" = cantidad por día; "Semanal" = cantidad por semana.
- "Toda la vida" = años que el gallo lleva corriendo, derivado de un rango de edades que escribe el usuario.
- Los gallos no alteran el cálculo (por ahora).

## 4. Hitos de pista (`milestones`)

| Id | Nombre (diseño) | Km requeridos |
|---|---|---|
| `farm` | Cruzó la Granja | 5.0 |
| `highway` | Llegó a la Autopista | 35.0 |
| `country` | Cruzó el País Entero | 80.0 |
| `lunar-orbit` | Órbita Lunar Plumífera | 100.0 |

Un hito está **desbloqueado** si `km >= requeridos`. Si está bloqueado, se muestra `Faltan X Km`.

## 5. Comparaciones mundiales (`landmarks`)

Valores tomados de la pantalla "Comparación Mundial" (son juguetones, no exactos).

| Id | Nombre | Referencia (km) | Texto de resultado |
|---|---|---|---|
| `eiffel` | Torre Eiffel | 0.3 | Superada / No superada |
| `great-wall` | Muralla China | 21.1 | Superada / No superada |
| `everest` | Monte Everest (vertical) | 8.848 | `km / 8.848` veces subido |
| `channel` | Canal de la Mancha | 33.3 | `km / 33.3` veces cruzado |
| `marathon` | Maratón Olímpica | 42.195 | `km / 42.195` maratones |
| `mariana` | Fosa de las Marianas | 110 | Siguiente meta cósmica |
| `moon` | La Luna | 384400 | Destino final |

**Siguiente meta** = el primer hito/landmark cuya distancia aún no se alcanza.

## 6. Rangos (tiers) — provisional

Nombres del diseño: de "Pollito Dormilón" a "Gallo Alfa Supersónico". Umbrales provisionales, editables en `config/data/tiers.json`:

| Rango | Desde (km) |
|---|---|
| Pollito Dormilón | 0 |
| Gallo de Corral | 5 |
| Pico Veloz | 35 |
| Espolón de Hierro | 80 |
| Gallo Alfa Supersónico | 100 |

## 7. Estadísticas derivadas — provisional
Velocidad punta (km/h) y combustible ("Maíz N") son **decorativas**; se definen en `config/derivedStats.ts`. Sin impacto en el kilometraje.

## 8. Comunidad
- **Ranking global, "Top X%" y "Récord de hoy":** simulados, detrás del puerto `IRankingProvider`.
- **Desafíos por enlace** (`?reto=`): sin backend.

## 9. Monetización
Publicidad (banner, intermedio, con recompensa). **Sin compras dentro de la app.** Las monedas se ganan jugando o viendo anuncios con recompensa.

## 10. Inconsistencias conocidas del diseño
- Pantalla Paddock proyecta **81.0 km** y la de Pista muestra **83.2 km** con los mismos datos. Para pruebas: la fórmula se valida contra 81.0; el motor de landmarks e hitos se valida con 83.2 como entrada directa.
- "+14.5 Km / año" por +2 cm del Laboratorio no se puede reproducir sin saber la frecuencia base. **Pendiente de confirmar** en la Fase 10.
