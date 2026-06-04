//Elvis Jesus Hernandez | 2021-0805
export function numberToSpanish(value: number): string {
  if (!Number.isInteger(value) || value < 1 || value > 1000) {
    return 'Ingrese un número entero del 1 al 1000';
  }


  

  const unidades = [
    '',
    'uno',
    'dos',
    'tres',
    'cuatro',
    'cinco',
    'seis',
    'siete',
    'ocho',
    'nueve',
  ];

  const especiales: Record<number, string> = {
    10: 'diez',
    11: 'once',
    12: 'doce',
    13: 'trece',
    14: 'catorce',
    15: 'quince',
    20: 'veinte',
  };

  const decenas = [
    '',
    '',
    'veinte',
    'treinta',
    'cuarenta',
    'cincuenta',
    'sesenta',
    'setenta',
    'ochenta',
    'noventa',
  ];

  const centenas = [
    '',
    'ciento',
    'doscientos',
    'trescientos',
    'cuatrocientos',
    'quinientos',
    'seiscientos',
    'setecientos',
    'ochocientos',
    'novecientos',
  ];

  if (value === 1000) return 'mil';

  if (value === 100) return 'cien';

  if (value < 10) return unidades[value];

  if (especiales[value]) return especiales[value];

  if (value > 15 && value < 20)  return `dieci${unidades[value - 10]}`;

  if (value > 20 && value < 30) return `veinti${unidades[value - 20]}`;

  if (value < 100) {
    const d = Math.floor(value / 10);
    const u = value % 10;

    if (u === 0) {
      return decenas[d];
    }

    return `${decenas[d]} y ${unidades[u]}`;
  }

  const c = Math.floor(value / 100);
  const restante = value % 100;

  if (restante === 0) {
    return centenas[c];
  }

  return `${centenas[c]} ${numberToSpanish(restante)}`;
}