// Constante de conversión
// Km a millas (1 km = 0.621371 mi)
const kmAMillas = 0.621371;
const redondear = (valor, decimales = 1) =>
  Math.round(valor * 10 ** decimales) / 10 ** decimales;

// Entrada (constantes)
// km (>= 0) y minutos (> 0)
// const km = 42.5, minutos = 125;
// const km = 10, minutos = 60;
// const km = 0, minutos = 45;
// const km = 21.0975, minutos = 95;
const km = 60, minutos = 60;

// Conversión
const horasDecimales = minutos/60;
const horasEnteras = Math.floor(horasDecimales);
const minutosRestantes = minutos % 60;

const millas = km * kmAMillas;
const velocidadPromedio = km / horasDecimales;

// Salida 
// Un texto con el formato: 
// Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h.
console.log(`Recorrido: ${km} km (${redondear(millas,2)} mi) | Duración: ${horasEnteras} h ${minutosRestantes} min | Velocidad: ${redondear(velocidadPromedio,1)} km/h`);