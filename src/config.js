// Os dados da Academia Flex que o JavaScript usa, num lugar só. Os textos das seções estão em src/sections/*.html.
//
// ATENÇÃO, antes de publicar (dossiê de 06/12/2026):
// - whatsapp: (94) 98403-7234 é o telefone divulgado nos cadastros públicos. Não foi confirmado que recebe WhatsApp.
// - endereço: as fontes divergem (Av. Paraíso, 37 × Av. Maria Adelina, 216). O site mostra só o bairro e leva
//   ao Google Maps pela ficha da academia; quando confirmar, escreva a rua em rodape.html e contato.html.
// - horários: as fontes divergem; o site mostra só o que todas confirmam (horarios.html).
export const CONFIG = {
  // WhatsApp que recebe as mensagens do formulário: só números, com 55 e o DDD.
  whatsapp: '5594984037234',
};

// link de WhatsApp com uma mensagem pronta
export const linkZap = (texto) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
