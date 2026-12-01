/* static/js/modal_confirmacao.js
 * Modal de confirmação (ativar/desativar/excluir) sem nenhum JS inline.
 * Os botões usam atributos data-*:
 *   toggle : data-confirm-toggle="/rota/toggle-ativo" data-nome="..." data-acao="ativar|desativar"
 *   excluir: data-confirm-delete="/rota/excluir"      data-nome="..."
 *
 * Usa setProperty(..., 'important') porque o CSS extraído do modal
 * define display com !important, o que ignora style.display comum.
 */
(function () {
  'use strict';

  var modal = document.getElementById('modalConfirmacao');
  if (!modal) return;

  var formDesativar = document.getElementById('formDesativar');
  var formDeletar = document.getElementById('formDeletar');
  var titulo = document.getElementById('modalTitulo');
  var mensagem = document.getElementById('modalMensagem');
  var btnPrincipal = document.getElementById('btnConfirmarPrincipal');

  function setDisplay(el, valor) {
    el.style.setProperty('display', valor, 'important');
  }

  function abrirModalConfirmacao(urlAcao, urlDeletar, nomeItem, tipoAcao) {
    tipoAcao = tipoAcao || 'desativar';
    var nome = nomeItem || 'este item';
    var acaoLabel = tipoAcao === 'ativar' ? 'Ativar' : 'Desativar';

    if (urlAcao) {
      titulo.textContent = acaoLabel + ' "' + nome + '"';
      mensagem.textContent = 'Tem certeza que deseja ' + tipoAcao + ' este item?';
      formDesativar.action = urlAcao;
      setDisplay(formDesativar, 'block');
      setDisplay(formDeletar, 'none');
      btnPrincipal.textContent = acaoLabel;
      btnPrincipal.className = tipoAcao === 'ativar' ? 'btn-ativar' : 'btn-desativar';
    } else if (urlDeletar) {
      titulo.textContent = 'Excluir item';
      mensagem.textContent = 'Tem certeza que deseja excluir "' + nome + '"? Esta ação não pode ser desfeita.';
      formDeletar.action = urlDeletar;
      setDisplay(formDeletar, 'block');
      setDisplay(formDesativar, 'none');
    } else {
      return;
    }

    setDisplay(modal, 'flex');
  }

  function fecharModal() {
    setDisplay(modal, 'none');
  }

  // Mantém compatibilidade com chamadas antigas
  window.abrirModalConfirmacao = abrirModalConfirmacao;
  window.fecharModal = fecharModal;

  // Clique nos botões com data-confirm-* (fase de captura: vem antes do onclick da <tr> em produtos)
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-confirm-toggle], [data-confirm-delete]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    abrirModalConfirmacao(
      btn.dataset.confirmToggle || null,
      btn.dataset.confirmDelete || null,
      btn.dataset.nome,
      btn.dataset.acao
    );
  }, true);

  // Botão Cancelar
  var cancelar = modal.querySelector('.btn-cancelar');
  if (cancelar) cancelar.addEventListener('click', fecharModal);

  // Fecha clicando fora do modal
  modal.addEventListener('click', function (e) {
    if (e.target === modal) fecharModal();
  });

  // Fecha com Esc
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fecharModal();
  });
})();