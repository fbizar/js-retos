# Cajero sin ciclos: desglose de billetes

**Semana 1 · Día 1 · Variables y tipos** (reto difícil) — *"el cajero no piensa en billetes, piensa en divisiones y residuos"*

Un cajero automático de prueba debe entregar un monto en pesos usando la menor cantidad de billetes posible, con denominaciones de 100.000, 50.000, 20.000, 10.000, 5.000 y 2.000 pesos, y una moneda de 1.000.

## Enunciado resumido

Dado un monto en pesos, determinar cuántas unidades de cada denominación se entregan (de mayor a menor, estrategia voraz) y el total de piezas, usando solo división entera, residuo y asignación compuesta.

### Entradas

- `monto`: entero ≥ 0, múltiplo de 1.000.
- No se valida la entrada: se asume que el dato es correcto.

### Salidas

Siete líneas, una por denominación (incluyendo las que entregan 0 unidades), y una línea final con el total de piezas. Ejemplo con `monto = 187000`:

```
100.000 x1
50.000 x1
20.000 x1
10.000 x1
5.000 x1
2.000 x1
1.000 x0
Total de piezas: 6
```

### Restricciones

- Sin ciclos ni arreglos: una línea de cálculo por denominación.
- Sin condicionales: las denominaciones con 0 unidades también se imprimen.
- Actualización del restante con `%=` y del total con `+=`.

## Análisis (fórmulas como en PSeInt)

Para cada denominación `d`, de mayor a menor:

```
piezas <- truncar(restante / d)     // Math.floor
restante <- restante mod d          // asignación compuesta %=
totalPiezas <- totalPiezas + piezas // asignación compuesta +=
```

## Solución explicada paso a paso

1. **Estado inicial:** `restante` arranca con el valor de `monto` y `totalPiezas` en 0. `restante` es la única variable que cambia entre denominaciones; es lo que la estrategia voraz "reparte".
2. **Denominaciones de mayor a menor:** para cada una se calcula cuántas unidades caben completas en `restante` con `Math.floor(restante / denominacion)`. Si no cabe ninguna, el cociente entero es 0 y no hace falta ningún condicional para imprimirlo.
3. **Actualización con residuo:** después de "sacar" esas unidades, `restante %= denominacion` deja únicamente lo que la denominación no pudo cubrir. Este residuo es exactamente lo que intentarán cubrir las denominaciones más pequeñas.
4. **Acumulación del total:** cada cantidad de piezas se suma a `totalPiezas` con `+=`. Al terminar los siete bloques, el restante es 0 (el monto es múltiplo de 1.000, la denominación más pequeña) y el total queda completo.
5. **Salida:** ocho `console.log`, uno por denominación en orden descendente y uno final con el total.

### ¿Por qué funciona la estrategia voraz con estas denominaciones?

Tomar siempre la mayor denominación posible es óptimo aquí porque cada billete grande puede reemplazarse por piezas menores usando **la misma cantidad o más** de piezas, nunca menos:

- 100.000 = 2 × 50.000
- 50.000 = 2 × 20.000 + 1 × 10.000
- 20.000 = 2 × 10.000
- 10.000 = 2 × 5.000
- 5.000 = 2 × 2.000 + 1 × 1.000
- 2.000 = 2 × 1.000

Es decir, ninguna combinación de billetes pequeños cubre un billete grande con menos piezas. Por eso, dejar pasar la oportunidad de usar un billete grande nunca puede conducir a una solución con menos piezas, y el voraz produce el desglose mínimo. Esto no es cierto para sistemas de monedas arbitrarios: con monedas de 1, 3 y 4, el voraz resuelve 6 como 4+1+1 (3 piezas) cuando el óptimo es 3+3 (2 piezas). Que el voraz funcione depende de la estructura de las denominaciones, y en el sistema colombiano de este reto se cumple.

### Traza del ejemplo monto = 187000

Tabla de variables por paso (valores después de procesar cada denominación):

| Paso | Denominación | piezas | restante (después de %) | totalPiezas |
|---|---|---|---|---|
| Inicial | — | — | 187.000 | 0 |
| 1 | 100.000 | 1 | 87.000 | 1 |
| 2 | 50.000 | 1 | 37.000 | 2 |
| 3 | 20.000 | 1 | 17.000 | 3 |
| 4 | 10.000 | 1 | 7.000 | 4 |
| 5 | 5.000 | 1 | 2.000 | 5 |
| 6 | 2.000 | 1 | 0 | 6 |
| 7 | 1.000 | 0 | 0 | 6 |

Detalle: en el paso 7 el restante ya es 0, así que `Math.floor(0 / 1.000) = 0`; la moneda de 1.000 se imprime con `x0` sin necesidad de condicionales.

## Tabla de pruebas

| # | monto | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| 1 | 187.000 | 100.000 x1, 50.000 x1, 20.000 x1, 10.000 x1, 5.000 x1, 2.000 x1, 1.000 x0 · Total: 6 | Igual |
| 2 | 9.000 | 100.000 x0, 50.000 x0, 20.000 x0, 10.000 x0, 5.000 x1, 2.000 x2, 1.000 x0 · Total: 3 | Igual |
| 3 (borde) | 0 | Todas las denominaciones x0 · Total: 0 | Igual |
| 4 (borde) | 1.000 | Solo 1.000 x1 · Total: 1 | Igual |
| 5 (propio) | 235.000 | 100.000 x2, 50.000 x0, 20.000 x1, 10.000 x1, 5.000 x1, 2.000 x0, 1.000 x0 · Total: 5 | Igual |
| 6 (propio) | 2.000.000 | 100.000 x20, resto x0 · Total: 20 | Igual |

## Complejidad

- **Temporal: O(1)** — el número de denominaciones es fijo (7), así que el programa ejecuta siempre la misma cantidad de operaciones: 7 divisiones enteras, 7 residuos y 7 sumas, sin importar el tamaño del monto. No hay ciclos ni recursión.
- **Espacial: O(1)** — se almacenan una cantidad fija de variables (una constante por denominación, `restante`, `totalPiezas`), independientemente de la magnitud del monto.