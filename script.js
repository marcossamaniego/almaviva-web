// Escribe el pedido de WhatsApp según lo marcado en la etiqueta.
(function () {
  var TELEFONO = '528186885078';
  // Para publicar otro precio, agrégalo aquí. Ejemplo: '1 kg': '$000'
  var PRECIOS = { '500 g': '$250' };
  var f = document.getElementById('etiqueta');
  function actualizar() {
    var t = f.elements.tamano.value, m = f.elements.molienda.value;
    var p = PRECIOS[t];
    document.getElementById('precio').textContent = p ? p + ' la bolsa de ' + t : 'Precio de ' + t + ' por WhatsApp';
    document.getElementById('pedir').href = 'https://wa.me/' + TELEFONO + '?text=' +
      encodeURIComponent('Hola, quiero pedir una bolsa de ' + t + ' de café AlmaViva, ' + m + '.');
  }
  f.addEventListener('change', actualizar);
  actualizar();
})();
