// Inject worst-case data toggle
(function() {
  const originalConfig = window.CONFIG;
  const originalProducts = window.PRODUCTS;

  const worstCaseConfig = {
    ...originalConfig,
    address: 'Rua de Teste de Longuíssimo Comprimento para Ver se o Texto Quebra o Card de Endereço ou se o Layout vai dar Overflow Lateral no Mobile',
    phone: '(11) 99999-99999',
    social: [
      {name:'Instagram Muito Longo Para Testar O Layout', icon:'i-ig', url:'https://www.instagram.com/'},
      {name:'Facebook de Um Cara Com Nome Gigante Que Não Cabe Na Linha Do Social', icon:'i-fb', url:'https://www.facebook.com/'}
    ]
  };

  const worstCaseProducts = [
    {id:'long-name', name:'Hambúrguer Gourmet Ultra Mega Premium Especial Com Ingredientes Importados E Muito Queijo Derretido', desc:'Uma descrição extremamente longa para testar se o card do produto vai crescer demais e quebrar a harmonia do grid ou se o texto vai transbordar o container.', price:9990, cat:'especiais', img:'p1', alt:'Teste de nome longo'},
    {id:'long-desc', name:'Burger', desc:'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.', price:3990, cat:'classicos', img:'p2', alt:'Teste de descrição longa'},
    {id:'long-price', name:'Burger Caro', desc:'Burger', price:9999999, cat:'especiais', img:'p3', alt:'Teste de preço gigante'}
  ];

  const toggle = document.createElement('div');
  toggle.id = 'break-ui-toggle';
  toggle.innerHTML = `
    <button id="btn-demo" style="padding:8px 12px; border-radius:20px; border:1px solid #ccc; background:#fff; cursor:pointer; font-size:12px; font-weight:bold;">DEMO</button>
    <button id="btn-worst" style="padding:8px 12px; border-radius:20px; border:1px solid #ccc; background:#fff; cursor:pointer; font-size:12px; font-weight:bold;">WORST CASE</button>
  `;
  Object.assign(toggle.style, {
    position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)',
    zIndex: '9999', display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.8)',
    padding: '8px', borderRadius: '30px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    fontFamily: 'sans-serif'
  });
  document.body.appendChild(toggle);

  window.CONFIG = originalConfig;
  window.PRODUCTS = originalProducts;

  document.getElementById('btn-demo').onclick = () => {
    window.CONFIG = originalConfig;
    window.PRODUCTS = originalProducts;
    document.getElementById('btn-demo').style.background = '#EB6B28';
    document.getElementById('btn-demo').style.color = '#fff';
    document.getElementById('btn-worst').style.background = '#fff';
    document.getElementById('btn-worst').style.color = '#000';
    location.reload(); // Simplest way to reset all render states
  };

  document.getElementById('btn-worst').onclick = () => {
    window.CONFIG = worstCaseConfig;
    window.PRODUCTS = [...originalProducts, ...worstCaseProducts];
    document.getElementById('btn-worst').style.background = '#EB6B28';
    document.getElementById('btn-worst').style.color = '#fff';
    document.getElementById('btn-demo').style.background = '#fff';
    document.getElementById('btn-demo').style.color = '#000';
    // Re-render logic (must be called by the site code)
    if (typeof renderFilters === 'function') {
      renderFilters();
      renderGrid();
      renderCart();
      // Potentially more depending on site implementation
    } else {
      location.reload(); // Fallback
    }
  };

  // Initial state
  document.getElementById('btn-demo').style.background = '#EB6B28';
  document.getElementById('btn-demo').style.color = '#fff';
})();
