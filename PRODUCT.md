# Product Truth: Burger House (Demonstração Hamburguerias)

## Overview & Value Proposition
- **Produto:** Site demonstrativo de alta conversão para hamburguerias artesanais e gourmet ("Burger House").
- **Objetivo Principal:** Apresentar uma experiência de cardápio digital e pedidos fluida, visualmente apetitosa e persuasiva, demonstrando a clientes do segmento de alimentação o potencial de um site sob medida (para atrair pedidos diretos via WhatsApp sem taxas abusivas de marketplaces).
- **Proposta de Valor:** Cardápio interativo e direto ao ponto, com fotos de produtos em destaque, cálculo instantâneo de pedido no carrinho e envio direto via WhatsApp, proporcionando uma experiência de compra ágil tanto no celular quanto no desktop.

## Users & Audience
- **Público-alvo Final (Consumidores):** Clientes famintos buscando uma experiência gastronômica rápida, confiável e prazerosa pelo celular; valorizam clareza nos ingredientes, preços transparentes e facilidade para fechar o pedido.
- **Público Comercial (Prospects/Donos de Hamburgueria):** Proprietários e gestores de hamburguerias artesanais que buscam profissionalizar sua presença digital e aumentar a margem de lucro com pedidos diretos.

## Core Workflows & Features
1. **Navegação & Descoberta:**
   - Hero com proposta de valor, chamada direta para ação ("Peça agora", "Ver cardápio") e apelo visual imediato.
   - Categorias de produtos com filtros instantâneos (Todos, Burgers, Combos, Acompanhamentos, Bebidas).
   - Destaque para "Hot Deals" (combos e ofertas imperdíveis) em carrossel acessível com navegação touch e teclado.
2. **Seleção & Carrinho:**
   - Adição de itens ao carrinho com feedback tátil/visual (bump de badge e notificações toast).
   - Carrinho lateral (drawer) persistido em `localStorage`, com ajuste de quantidade, limite por item, exclusão e cálculo dinâmico de subtotal e taxa de entrega.
3. **Checkout & Fechamento via WhatsApp:**
   - Modal de finalização de pedido sem fricção (sem login/cadastro obrigatório).
   - Coleta de dados essenciais: Nome, Tipo de Entrega (Retirada ou Delivery com endereço), Forma de Pagamento e Observações.
   - Formatação estruturada da mensagem pronta e codificada para abertura direta no WhatsApp comercial (`https://wa.me/55...`).
4. **Informações Institucionais & Contato:**
   - Seção "Sobre" com diferenciais artesanais (pão na chapa, blend artesanal, molhos da casa).
   - Seção de Contato e Localização com horário de funcionamento, endereço, telefone e redes sociais.

## Platform & Constraints
- **Plataforma:** Web (HTML5, CSS3, JavaScript puro moderno, sem frameworks ou dependências pesadas).
- **Abordagem:** Mobile-first, totalmente responsivo (320px a 1440px+).
- **Desempenho & Acessibilidade:**
  - Código limpo, carregamento veloz, imagens otimizadas (WebP/JPEG inline).
  - Acessibilidade semântica (ARIA, labels para botões de ícone, foco visível `:focus-visible`, respeito a `prefers-reduced-motion`, `skip-link`).
  - Meta tags de controle: indexação bloqueada para demonstração (`noindex, nofollow`).

## Brand Commitments & Voice
- **Voz & Tom:** Acolhedora, artesanal, direta e apetitosa. Sem superlativos exagerados ou promessas infundadas.
- **Identidade Visual:**
  - Cor primária calorosa e gastronômica: Laranja vibrante (`#EB6B28`) com contrastes em creme/pêssego (`#FFF4E9`, `#F8E0D0`) e fundo limpo.
  - Tipografia: `Poppins` com pesos fortes (600, 700, 800) para títulos de impacto e leitura nítida de cardápio.
  - Estilo: Cardápio de balcão moderno, com bordas arredondadas e sombras suaves, colocando a fotografia do produto como centro das atenções.

## Non-negotiables & Anti-goals
- **Sem Backend Complexo:** Sem autenticação de usuário, painel administrativo, banco de dados ou gateway de pagamento direto — a conversão e fechamento ocorrem exclusivamente no WhatsApp.
- **Sem Dados Falsificados:** Preços, taxas e endereços devem ser tratados como demonstrativos ou reais do cliente.
- **Sem Bloqueio de Navegação:** Nada de SPAs artificiais que quebram o histórico do navegador ou a rolagem padrão.
