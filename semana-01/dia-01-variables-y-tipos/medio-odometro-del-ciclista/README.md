# Medio Odómetro del Ciclista

**Semana 1 · Día 1 · Variables y tipos** — *"cada kilómetro cuenta, pero solo si sabes medirlo"*

Un club de ciclismo de Medellín registra cada salida con dos datos: los kilómetros recorridos y la duración en minutos. El objetivo es convertir esos datos numéricos crudos en un resumen legible para sus miembros, usando variables, operadores y template literals.

## Enunciado resumido

Dado un recorrido en kilómetros y su duración en minutos, producir un resumen con la distancia en km y millas, la duración en horas y minutos, y la velocidad promedio en km/h.

### Entradas

- `km`: número decimal ≥ 0 (kilómetros recorridos).
- `minutos`: entero > 0 (duración total en minutos).
- No se valida la entrada: se asume que los datos son correctos.

### Salidas

Un único texto con el formato:

```
Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h
```

### Restricciones

- Sin condicionales ni ciclos (se ven en el día 2).
- Redondeo con `Math.round(valor * 10^n) / 10^n`: 2 decimales para millas, 1 para velocidad.
- Solo `let` y `const`, sin `var` ni concatenación con `+`.

## Análisis (fórmulas como en PSeInt)

```
kmAMillas es 0.621371
millas <- km * kmAMillas
horasDecimales <- minutos / 60
horasEnteras <- truncar(horasDecimales)        // Math.floor
minutosRestantes <- minutos mod 60             // operador %
velocidadPromedio <- km / horasDecimales       // km/h
```

## Solución explicada paso a paso

1. **Constante de conversión:** se declara `kmAMillas = 0.621371`, el factor oficial de km a millas. Al ser un valor fijo, va en `const`.
2. **Redondeo reutilizable:** se define `redondear(valor, decimales)`, que implementa el método pedido generalizado a N decimales: multiplica el valor por `10^decimales`, aplica `Math.round` y divide de nuevo por el mismo factor. Se usa tanto para millas (2 decimales) como para velocidad (1 decimal), evitando repetir la fórmula.
3. **Entradas:** dos `const` al inicio del archivo (`km`, `minutos`). Cada ejemplo de prueba se ejecuta comentando y descomentando la línea correspondiente.
4. **Conversión de duración:** con división entera y residuo. `horasDecimales = minutos / 60` preserva la fracción de hora; `horasEnteras = Math.floor(horasDecimales)` toma solo las horas completas y `minutosRestantes = minutos % 60` los minutos sobrantes. Dividir por la hora decimal en vez de multiplicar `km * 60 / minutos` evita una operación extra sin perder precisión.
5. **Millas y velocidad:** `millas = km * kmAMillas` convierte la distancia; `velocidadPromedio = km / horasDecimales` promedia la velocidad del trayecto.
6. **Salida:** un único template literal imprime todo el resumen, llamando a `redondear` para las millas y la velocidad, sin concatenación con `+`.

### Traza del ejemplo km = 42.5, minutos = 125

| Paso | Operación | Resultado |
|---|---|---|
| Horas decimales | 125 / 60 | 2.0833… |
| Horas enteras | Math.floor(2.0833…) | 2 |
| Minutos restantes | 125 % 60 | 5 |
| Millas | 42.5 × 0.621371 | 26.408267… → redondeo a 2: **26.41** |
| Velocidad | 42.5 / 2.0833… | 20.4 |
| Salida | template literal | `Recorrido: 42.5 km (26.41 mi) \| Duración: 2 h 5 min \| Velocidad: 20.4 km/h` |

## Tabla de pruebas

| # | km | minutos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | 42.5 | 125 | `Recorrido: 42.5 km (26.41 mi) \| Duración: 2 h 5 min \| Velocidad: 20.4 km/h` | Igual |
| 2 | 10 | 60 | `Recorrido: 10 km (6.21 mi) \| Duración: 1 h 0 min \| Velocidad: 10 km/h` | Igual |
| 3 (borde) | 0 | 45 | `Recorrido: 0 km (0 mi) \| Duración: 0 h 45 min \| Velocidad: 0 km/h` | Igual |
| 4 (propio) | 21.0975 | 95 | `Recorrido: 21.0975 km (13.11 mi) \| Duración: 1 h 35 min \| Velocidad: 13.3 km/h` | Igual |
| 5 (propio) | 60 | 60 | `Recorrido: 60 km (37.28 mi) \| Duración: 1 h 0 min \| Velocidad: 60 km/h` | Igual |

## Complejidad

- **Temporal: O(1)** — el programa ejecuta una cantidad fija de operaciones aritméticas y de impresión (una multiplicación, una división, un `floor`, un `%`, dos redondeos), independiente de los valores de `km` y `minutos`. No hay ciclos ni recursión.
- **Espacial: O(1)** — solo se almacenan un número fijo de constantes numéricas y un string; el consumo de memoria no crece con la entrada.