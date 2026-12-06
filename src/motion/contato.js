// O formulário de contato: confere o nome, monta a mensagem e abre a conversa no WhatsApp da academia
// (src/config.js). A pessoa envia do próprio WhatsApp, então não pedimos o número dela.
import { CONFIG, linkZap } from '../config.js';

export function contato() {
  const form = document.querySelector('.pedido');
  if (!form) return;
  const nome = form.elements.nome;
  const feito = form.querySelector('.pedido__feito');
  const campos = form.querySelector('.pedido__campos');
  let plano = '';

  // o botão de um plano leva para cá e o plano entra na mensagem
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-plano]'); if (b) plano = b.dataset.plano; });

  const erro = (campo, texto) => {
    const caixa = campo.closest('.campo');
    caixa.classList.toggle('is-erro', !!texto);
    if (texto) caixa.querySelector('.campo__erro').textContent = texto;
    campo.setAttribute('aria-invalid', texto ? 'true' : 'false');
    return !texto;
  };
  const confereNome = () => erro(nome, nome.value.trim().length < 2 ? 'Escreva o seu nome.' : '');
  nome.addEventListener('input', () => { if (nome.closest('.is-erro')) confereNome(); });
  nome.addEventListener('blur', () => { if (nome.value) confereNome(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!confereNome()) { nome.focus(); return; }
    const d = new FormData(form);
    const mod = d.get('modalidade');
    const texto = `Oi! Meu nome é ${nome.value.trim()} e vim pelo site. Quero conhecer a Academia Flex`
      + `${mod === 'ainda não sei' ? '' : `, com interesse em ${mod}`}, de preferência no período da ${d.get('periodo')}.`
      + `${plano ? ` Queria saber também sobre ${plano === 'matrícula' ? 'os planos e valores da matrícula' : plano}.` : ''}`;
    if (CONFIG.whatsapp) window.open(linkZap(texto), '_blank', 'noopener');
    form.classList.add('is-feito');
    campos.inert = true;
    feito.setAttribute('aria-hidden', 'false');
  });
  form.querySelector('.pedido__de-novo').addEventListener('click', () => {
    form.classList.remove('is-feito');
    campos.inert = false;
    feito.setAttribute('aria-hidden', 'true');
    nome.focus({ preventScroll: true });
  });
}
