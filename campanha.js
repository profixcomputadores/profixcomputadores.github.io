// Campanha temporária da página inicial. Configuração em config.js.
(function () {
  'use strict';
  var site = window.PROFIX_SITE || {}, cfg = site.CAMPANHA || {};
  function dataNoFuso(data, fuso) {
    var partes = new Intl.DateTimeFormat('en-CA', { timeZone: fuso || 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(data || new Date());
    var valor = {};
    partes.forEach(function (p) { if (p.type !== 'literal') valor[p.type] = p.value; });
    return valor.year + '-' + valor.month + '-' + valor.day;
  }
  function ativaEm(data) {
    if (!cfg.inicio || !cfg.fim) return false;
    var hoje = dataNoFuso(data || new Date(), cfg.fuso);
    return hoje >= cfg.inicio && hoje <= cfg.fim;
  }
  function linkWhatsApp(mensagem) {
    return 'https://wa.me/' + (site.WHATSAPP_NUMERO || '5515976047306') + '?text=' + encodeURIComponent(mensagem || cfg.mensagemWhatsApp || 'Olá! Gostaria de pedir um orçamento.');
  }
  function preencher(id, valor) { var el = document.getElementById(id); if (el && valor) el.textContent = valor; }
  function aplicar() {
    var bloco = document.getElementById('campanha-fim-ano');
    var principal = document.querySelector('.hero-home .acoes a[href^="https://wa.me/"]');
    var kicker = document.querySelector('.hero-home .kicker'), lead = document.querySelector('.hero-home .lead');
    if (kicker) kicker.textContent = 'Sorocaba · atendimento com agendamento';
    if (lead) lead.textContent = 'Diagnóstico, limpeza interna com troca de pasta térmica e otimização de computadores e notebooks em Sorocaba, com orçamento antes do serviço.';
    if (principal) { principal.textContent = 'Pedir orçamento pelo WhatsApp'; principal.classList.add('cta-principal'); principal.href = linkWhatsApp('Olá! Gostaria de pedir um orçamento para meu computador ou notebook.'); }
    if (!bloco || !ativaEm(new Date())) return;
    document.body.classList.add('campanha-ativa');
    bloco.hidden = false;
    preencher('campanha-faixa', cfg.faixa); preencher('campanha-titulo', cfg.titulo); preencher('campanha-texto', cfg.texto); preencher('campanha-apoio', cfg.apoio);
    var cta = document.getElementById('cta-campanha');
    if (cta) { cta.textContent = cfg.botao; cta.href = linkWhatsApp(); }
    if (principal) { principal.textContent = cfg.botao; principal.href = linkWhatsApp(); principal.setAttribute('data-campanha', cfg.id); }
  }
  window.ProFixCampanha = { ativaEm: ativaEm, dataNoFuso: dataNoFuso, linkWhatsApp: linkWhatsApp, aplicar: aplicar };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', aplicar); else aplicar();
}());
