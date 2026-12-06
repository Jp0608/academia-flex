// Abertura: a animação é toda do CSS (sections/abertura.css). Aqui só se trava a rolagem enquanto ela roda, se marca a
// saída (a cortina sobe) e se deixa pular com toque, clique, tecla ou roda. Devolve a promessa da saída: o hero
// começa a entrar quando a cortina começa a subir.
const DURACAO = 4100; // ms até a cortina subir, casado com a linha do tempo do CSS

export function abertura({ lenis }) {
  const el = document.querySelector('.abertura');
  const html = document.documentElement;
  if (!el || html.classList.contains('sem-abertura') || getComputedStyle(el).display === 'none') {
    el?.remove();
    return { saida: Promise.resolve() };
  }

  html.style.overflow = 'hidden';
  lenis?.stop();

  let avisar;
  const saida = new Promise((ok) => { avisar = ok; });
  const pulos = ['pointerdown', 'keydown', 'wheel', 'touchstart'];
  let feita = false;

  const sair = (pulando) => {
    if (feita) return;
    feita = true;
    clearTimeout(relogio);
    for (const t of pulos) removeEventListener(t, pular);
    el.classList.toggle('is-pulando', pulando);
    el.classList.add('is-saindo');
    html.style.overflow = '';
    lenis?.start();
    avisar();
    const fim = () => el.remove();
    el.addEventListener('transitionend', (e) => { if (e.target === el) fim(); });
    setTimeout(fim, 1400); // garantia, se o transitionend não vier
  };
  const pular = () => sair(true);
  const relogio = setTimeout(() => sair(false), DURACAO);
  for (const t of pulos) addEventListener(t, pular, { passive: true });

  return { saida };
}
