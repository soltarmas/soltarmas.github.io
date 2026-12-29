// Datos del catálogo de Soltar. Para cambiar un producto se edita solo este archivo.
// Fotos: fotos/<foto>-<color>-<estructura>-1.jpg. Para sumar más: guardar -2.jpg, -3.jpg... y poner en el producto
//   fotos: { 'roble-negra': 3 }  (clave color-estructura, valor = cantidad). La galería aparece sola.
// sin: ['blanco-negra'] = combinación color-estructura que no se ofrece o todavía no tiene foto.
// Alturas: altura: { que: 'Altura del asiento', min: 60, max: 80 }  (en cm; si es fija, min igual a max)
{
  const negra = { id: 'negra', nombre: 'Negra' }, cromada = { id: 'cromada', nombre: 'Cromada' }, dorada = { id: 'dorada', nombre: 'Dorada con ruedas' };
  const blanco = { id: 'blanco', nombre: 'Blanco', hex: '#ffffff' }, negro = { id: 'negro', nombre: 'Negro', hex: '#242424' };
  const asiento = { que: 'Altura del asiento' }, tapa = { que: 'Altura de la mesa', min: 70, max: 90 };
  window.CATALOGO = {
    marca: 'Soltar',
    whatsapp: '5491151818388',     // con código de país, solo números
    instagram: 'https://www.instagram.com/soltar_arg',
    productos: [
      { id: 'banqueta-rombo', foto: 'rombo', tipo: 'Banqueta', nombre: 'Banqueta Rombo', provisorio: true, altura: { ...asiento, min: 64, max: 83 },
        colores: [{ id: 'suela', nombre: 'Suela', hex: '#a0623c' }, { id: 'ocre', nombre: 'Ocre', hex: '#b5762f' }, { id: 'marron', nombre: 'Marrón oscuro', hex: '#5c3524' }, { id: 'bordo', nombre: 'Bordó', hex: '#5a2a2a' }, { id: 'beige', nombre: 'Beige', hex: '#d6bf9f' }, blanco, { id: 'gris', nombre: 'Gris', hex: '#a3a7aa' }, { id: 'veteado', nombre: 'Negro veteado', hex: '#4a4a4a' }, negro, { id: 'marino', nombre: 'Azul marino', hex: '#233154' }, { id: 'turquesa', nombre: 'Turquesa', hex: '#8abfb2' }],
        estructuras: [cromada, negra],
        fotos: { 'suela-cromada': 3, 'ocre-cromada': 3, 'marron-cromada': 3, 'bordo-cromada': 4, 'beige-cromada': 3, 'blanco-cromada': 3, 'gris-cromada': 3, 'veteado-cromada': 3, 'negro-cromada': 3, 'marino-cromada': 4, 'turquesa-cromada': 4,
          'suela-negra': 2, 'ocre-negra': 2, 'blanco-negra': 3, 'marron-negra': 2, 'bordo-negra': 2, 'beige-negra': 3, 'gris-negra': 2, 'veteado-negra': 3, 'negro-negra': 3, 'marino-negra': 4, 'turquesa-negra': 4 } },
      { id: 'banqueta-esterilla', foto: 'esterilla', tipo: 'Banqueta', nombre: 'Banqueta Esterilla', provisorio: true, altura: { ...asiento, min: 63, max: 81 }, fotos: { negra: 7, cromada: 7 }, colores: [{ id: '', nombre: 'Beige', hex: '#d8cfbd' }], estructuras: [negra, cromada] },
      { id: 'banqueta-trenzada', foto: 'trenzada', tipo: 'Banqueta', nombre: 'Banqueta Trenzada', provisorio: true, altura: { ...asiento, min: 63, max: 81 }, fotos: { negra: 6, cromada: 6 }, colores: [{ id: '', nombre: 'Gris', hex: '#85868a' }], estructuras: [negra, cromada] },
      { id: 'banqueta-calada', foto: 'calada', tipo: 'Banqueta', nombre: 'Banqueta Calada', provisorio: true, altura: { ...asiento, min: 63, max: 81 }, fotos: { negra: 5, cromada: 5 }, colores: [{ id: '', nombre: 'Chocolate', hex: '#7a6054' }], estructuras: [negra, cromada] },
      { id: 'banqueta-acanalada', foto: 'rectangulos', tipo: 'Banqueta', nombre: 'Banqueta Rectángulos', altura: { ...asiento, min: 63, max: 81 }, fotos: { cromada: 3, negra: 3 }, colores: [{ ...negro, id: '' }], estructuras: [cromada, negra] },
      { id: 'banqueta-cuadros', foto: 'cuadros6', tipo: 'Banqueta', nombre: 'Banqueta Cuadros', provisorio: true, altura: { ...asiento, min: 63, max: 81 }, fotos: { cromada: 4 }, colores: [{ id: '', nombre: 'Gris', hex: '#818783' }], estructuras: [cromada] },
      { id: 'banqueta-damero', foto: 'cuadros9', tipo: 'Banqueta', nombre: 'Banqueta Tres Cuadrados', altura: { ...asiento, min: 63, max: 81 }, fotos: { cromada: 3 }, colores: [{ ...negro, id: '' }], estructuras: [cromada] },
      { id: 'silla-cuadros', foto: 'cuadros', tipo: 'Banqueta', nombre: 'Silla Cuadros', provisorio: true, altura: { ...asiento, min: 37, max: 58 }, fotos: { 'blanco-cromada': 4, 'suela-cromada': 3, 'negro-cromada': 4 }, colores: [blanco, { id: 'suela', nombre: 'Suela', hex: '#9c5a3a' }, negro], estructuras: [{ ...cromada, nombre: 'Cromada con ruedas' }] },
      { id: 'banqueta-ratan', foto: 'rattan', tipo: 'Banqueta', nombre: 'Banqueta Símil Rattan', altura: { ...asiento, min: 64, max: 83 }, fotos: { negra: 5, cromada: 5 }, colores: [{ id: '', nombre: 'Natural', hex: '#9a8468' }], estructuras: [negra, cromada] },
      { id: 'mesa-madera', foto: 'mesa-madera', tipo: 'Mesa', nombre: 'Mesa Madera', altura: tapa, fotos: { 'roble-negra': 3, 'roble-cromada': 3, 'natural-cromada': 3, 'natural-negra': 3, 'oscura-negra': 5, 'oscura-cromada': 5 }, colores: [{ id: 'roble', nombre: 'Roble claro', hex: '#cda873' }, { id: 'natural', nombre: 'Madera natural', hex: '#957a61' }, { id: 'oscura', nombre: 'Madera oscura', hex: '#5f3f2b' }], estructuras: [negra, cromada] },
      { id: 'banqueta-lisa', foto: 'banqueta-lisa', fotos: { negra: 3, cromada: 3 }, tipo: 'Banqueta', nombre: 'Banqueta Lisa', provisorio: true, altura: { ...asiento, min: 63, max: 81 }, colores: [{ ...negro, id: '' }], estructuras: [negra, cromada] },
      { id: 'banco-modena', foto: 'banco-dorado', tipo: 'Banco', nombre: 'Banco Dorado', fotos: { dorada: 4 }, altura: { ...asiento, min: 55, max: 66 }, colores: [{ ...blanco, id: '' }], estructuras: [dorada] },
      { id: 'banco-redondo', foto: 'banco-redondo', tipo: 'Banco', nombre: 'Banco Redondo', fotos: { 'blanco-cromada': 3, 'negro-cromada': 3 }, provisorio: true, altura: { ...asiento, min: 63, max: 81 }, colores: [blanco, negro], estructuras: [cromada] },
      { id: 'banco-respaldo', foto: 'banco-respaldo', tipo: 'Banco', nombre: 'Banco con Respaldo', fotos: { 'blanco-cromada': 3, 'negro-cromada': 3 }, provisorio: true, altura: { ...asiento, min: 40, max: 55 }, colores: [blanco, negro], estructuras: [{ ...cromada, nombre: 'Cromada con ruedas' }] },
      { id: 'sillon-tapizado', foto: 'sillon-tapizado', tipo: 'Sillón', nombre: 'Sillón Tapizado', fotos: { dorada: 5 }, provisorio: true, altura: { ...asiento, min: 45, max: 55 }, colores: [{ id: '', nombre: 'Beige', hex: '#c9bfb0' }], estructuras: [dorada] },
      { id: 'mesa-carrara', foto: 'mesa-marmol', tipo: 'Mesa', nombre: 'Mesa Símil Mármol', fotos: { negra: 4, cromada: 4 }, altura: tapa, colores: [{ id: '', nombre: 'Símil mármol', hex: '#ecebea' }], estructuras: [negra, cromada] },
      { id: 'mesa-cemento', foto: 'mesa-cemento', tipo: 'Mesa', nombre: 'Mesa Símil Cemento', fotos: { negra: 3, cromada: 3 }, altura: tapa, colores: [{ id: '', nombre: 'Símil cemento', hex: '#b9aea0' }], estructuras: [cromada, negra] },
      { id: 'mesa-curva', foto: 'mesa-bombe', tipo: 'Mesa', nombre: 'Mesa Bombé', fotos: { 'blanco-cromada': 3, 'blanco-negra': 3, 'negro-cromada': 3, 'negro-negra': 3 }, altura: tapa, colores: [negro, blanco], estructuras: [cromada, negra] },
      { id: 'mesa-recta', foto: 'mesa-mdf', tipo: 'Mesa', nombre: 'Mesa MDF', fotos: { 'blanco-negra': 2, 'blanco-cromada': 2, 'negro-negra': 2, 'negro-cromada': 2 }, altura: tapa, colores: [blanco, negro], estructuras: [negra, cromada] },
      { id: 'mesa-tapizada', foto: 'mesa-ecocuero', tipo: 'Mesa', nombre: 'Mesa Ecocuero', fotos: { 'blanco-cromada': 3, 'blanco-negra': 3, 'negro-cromada': 3, 'negro-negra': 3 }, altura: tapa, colores: [negro, blanco], estructuras: [cromada, negra] }
    ]
  };
}
