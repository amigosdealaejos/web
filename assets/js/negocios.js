/* Anuncios de las fiestas, negocio a negocio: filtro de la lista de negocios. */
(function () {
  var d = document, caja = d.getElementById('neg-busca'), q = d.getElementById('nq'),
      estado = d.getElementById('neg-estado'), raiz = d.getElementById('negocios-lista');
  if (!caja || !raiz) return;
  caja.hidden = false;
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  var items = [];
  raiz.querySelectorAll('li').forEach(function (li) {
    items.push({ li: li, t: norm(li.textContent + ' ' + (li.getAttribute('data-t') || '')) });
  });
  var letras = raiz.querySelectorAll('section.letra'), total = items.length, temporizador;
  function filtrar() {
    var txt = norm(q.value.trim()), n = 0;
    items.forEach(function (e) { var ok = !txt || e.t.indexOf(txt) > -1; e.li.hidden = !ok; if (ok) n++; });
    letras.forEach(function (s) { s.hidden = !s.querySelector('li:not([hidden])'); });
    if (!txt) estado.textContent = '';
    else if (!n) estado.textContent = 'Ningún negocio coincide.';
    else estado.textContent = n + (n === 1 ? ' negocio' : ' negocios') + ' de ' + total + '.';
  }
  q.addEventListener('input', function () { clearTimeout(temporizador); temporizador = setTimeout(filtrar, 120); });
  var m = /[?&]q=([^&]+)/.exec(location.search);
  if (m) { q.value = decodeURIComponent(m[1].replace(/\+/g, ' ')); filtrar(); }
})();
