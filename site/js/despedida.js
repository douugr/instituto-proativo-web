// Landing da Despedida 2026: botão "Copiar chave PIX". Sem JavaScript, a chave continua visível e selecionável.
document.addEventListener("DOMContentLoaded", function () {
  var botao = document.querySelector("[data-copiar-pix]");
  if (!botao) return;
  var rotulo = botao.querySelector("[data-rotulo]");
  var original = rotulo.textContent;
  botao.hidden = false;

  function avisar(texto) {
    rotulo.textContent = texto;
    setTimeout(function () {
      rotulo.textContent = original;
    }, 2500);
  }

  botao.addEventListener("click", function () {
    var chave = botao.getAttribute("data-copiar-pix");
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(chave).then(
        function () { avisar(botao.getAttribute("data-texto-copiado")); },
        function () { avisar(botao.getAttribute("data-texto-falha")); }
      );
    } else {
      avisar(botao.getAttribute("data-texto-falha"));
    }
  });
});
