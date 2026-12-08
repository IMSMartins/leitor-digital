// Rastreamento de cliques em links de afiliado (sem cookies).
// Envia um evento ao GoatCounter quando ele está configurado; caso contrário, não faz nada.
(function () {
  function track(name) {
    try {
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: 'clique/' + name, title: name, event: true });
      }
    } catch (e) { /* rastreamento nunca deve impedir a navegação */ }
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[data-aff]');
    if (a) track(a.getAttribute('data-aff') + '@' + location.pathname);
  });

  // Quiz "Qual Kindle comprar"
  var form = document.getElementById('quiz');
  if (!form) return;
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var d = new FormData(form);
    var uso = d.get('uso'), local = d.get('local'), orc = d.get('orcamento'), luz = d.get('noite');
    var pick;
    if (!uso || !local || !orc || !luz) {
      document.getElementById('quiz-result').innerHTML = '<p class="card">Responda às 4 perguntas para ver a recomendação.</p>';
      return;
    }
    if (uso === 'pdf') pick = 'scribe';
    else if (uso === 'quadrinhos') pick = orc === 'baixo' ? 'paperwhite' : 'colorsoft';
    else if (orc === 'baixo' && local === 'casa' && luz === 'nao') pick = 'basico';
    else if (orc === 'alto') pick = 'signature';
    else pick = 'paperwhite';
    var tpl = document.getElementById('r-' + pick);
    var out = document.getElementById('quiz-result');
    out.innerHTML = tpl.innerHTML;
    out.scrollIntoView({ behavior: 'smooth' });
    track('quiz-resultado-' + pick);
  });
})();
