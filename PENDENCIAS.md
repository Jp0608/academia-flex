# Academia Flex: o que confirmar antes de publicar

Dados do dossiê de 06/12/2026. Tudo o que não foi confirmado ficou fora do site ou aparece de forma genérica.

| Item | Situação | Onde trocar |
|---|---|---|
| Endereço | Fontes divergem: Av. Paraíso, 37 (Google/RadarUp) × Av. Maria Adelina, 216 (Wellhub/GuiaFácil). O site mostra só "Bairro Independência, Marabá – PA, 68501-110" e o link "Como chegar" abre a ficha da Flex no Google Maps. | `src/sections/rodape.html`, `src/sections/contato.html` |
| WhatsApp | (94) 98403-7234 é o telefone dos cadastros; não se confirmou que recebe WhatsApp. Todos os botões usam esse número. | `src/config.js` e os links `data-zap` (barra, hero, horários, rodapé) |
| Instagram | Usado @academia_flexx (o mesmo marcado nos stories da própria academia). Diretórios citam @academia.flexx. | `contato.html`, `rodape.html` |
| Horários | Fontes divergem. O site mostra só o que todas confirmam: seg a sex abre às 6h com intervalo no almoço; sábado abre pela manhã; domingo fechada. | `src/sections/horarios.html`, `rodape.html`, `hero.html` |
| Planos e preços | Não publicados. O site pede os valores pelo WhatsApp; nenhum preço inventado. As promoções antigas do Instagram (R$ 79,90 e R$ 150,00) não foram usadas. | `src/sections/planos.html` |
| Notas | Google 4,2 (mais de 40 avaliações) e Wellhub 4,78 (37), separadas por plataforma, com data. Atualizar de tempos em tempos. | `depoimentos.html`, `estrutura.html`, `hero.html` |
| Fotos | A foto do topo e da abertura (`hero*.webp`) e as três da seção Estrutura (`salao.webp`, `aulas.webp`, `boxe.webp`) foram **geradas por IA no ChatGPT**, a partir das fotos reais do Instagram: mesmo piso, espelhos, ventiladores, faixa amarela e preta, tatame vermelho. Não são fotos da academia. Recomendo trocar por fotos profissionais do espaço real assim que possível, e não usá-las em anúncio como se fossem reais. Originais em `_material/gerada/`. | `public/fotos/` |
