/* Comercios en los anuncios de las fiestas: filtro por texto, año y procedencia. */
(function () {
  var d = document, caja = d.getElementById('dir-busca'), q = d.getElementById('dq'),
      a = d.getElementById('da'), f = d.getElementById('df'), estado = d.getElementById('dir-estado'),
      raiz = d.getElementById('directorio-lista');
  if (!caja || !raiz) return;
  caja.hidden = false;
  function norm(s) {
    return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  var filas = [];
  raiz.querySelectorAll('section.dir-sec').forEach(function (sec) {
    var oficio = sec.querySelector('h2').textContent;
    sec.querySelectorAll('tbody tr').forEach(function (tr) {
      filas.push({ tr: tr, anio: tr.getAttribute('data-a'), fuera: tr.hasAttribute('data-fuera'),
                   texto: norm(oficio + ' ' + tr.textContent) });
    });
  });
  var secciones = raiz.querySelectorAll('section.dir-sec'), total = filas.length, temporizador;
  function filtrar() {
    var txt = norm(q.value.trim()), anio = a.value, solo = !!f && f.value === 'no', n = 0;
    filas.forEach(function (e) {
      var ok = (!anio || e.anio === anio) && (!solo || !e.fuera) && (!txt || e.texto.indexOf(txt) > -1);
      e.tr.hidden = !ok; if (ok) n++;
    });
    secciones.forEach(function (s) { s.hidden = !s.querySelector('tbody tr:not([hidden])'); });
    if (!txt && !anio && !solo) estado.textContent = '';
    else if (!n) estado.textContent = 'Ningún anuncio coincide.';
    else estado.textContent = n + (n === 1 ? ' anuncio' : ' anuncios') + ' de ' + total + '.';
  }
  q.addEventListener('input', function () { clearTimeout(temporizador); temporizador = setTimeout(filtrar, 120); });
  a.addEventListener('change', filtrar);
  if (f) f.addEventListener('change', filtrar);
  var m = /[?&]q=([^&]+)/.exec(location.search);
  if (m) { q.value = decodeURIComponent(m[1].replace(/\+/g, ' ')); filtrar(); }
})();
