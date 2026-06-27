
let letrasDescubiertas = 0;
 
function voltear(card) {
  const yaEstabaVolteada = card.classList.contains('volteada');
  card.classList.toggle('volteada');
 
  if (!yaEstabaVolteada && !card.dataset.descubierta) {
    letrasDescubiertas++;
    card.dataset.descubierta = 'true';
 
    const contador = document.getElementById('contador');
    contador.textContent = letrasDescubiertas;
    contador.classList.add('bump');
    setTimeout(() => contador.classList.remove('bump'), 350);
  }
}
 
function filtrar(tipo) {
  const todasLasCards = document.querySelectorAll('.card');
 
  todasLasCards.forEach(card => {
    if (tipo === 'todas') {
      card.style.display = '';
    } else {
      card.style.display = card.dataset.tipo === tipo ? '' : 'none';
    }
  });
 
  document.querySelectorAll('.btn-filtro').forEach(btn => {
    btn.classList.remove('activo');
    if (
      (tipo === 'todas' && btn.textContent === 'Todas') ||
      (tipo === 'vocal' && btn.textContent === 'Vocales')
    ) {
      btn.classList.add('activo');
    }
  });
}