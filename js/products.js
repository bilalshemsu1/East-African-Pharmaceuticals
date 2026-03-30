/* ============================================
   EAP — Products JS (Category Filter)
   ============================================ */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initProductFilter();
  initFilterSticky();
});

function initProductFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  if (!filterBtns.length || !productCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        if (filter === 'all') {
          card.classList.remove('hidden');
          card.style.animation = 'none';
          requestAnimationFrame(() => {
            card.style.animation = '';
          });
        } else {
          const cat = card.getAttribute('data-cat');
          if (cat === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        }
      });

      // Update count display
      updateVisibleCount(filter, productCards);
    });
  });
}

function updateVisibleCount(filter, cards) {
  const countEl = document.getElementById('products-count');
  if (!countEl) return;
  const visible = filter === 'all'
    ? cards.length
    : [...cards].filter(c => c.getAttribute('data-cat') === filter).length;
  countEl.textContent = `Showing ${visible} product${visible !== 1 ? 's' : ''}`;
}

function initFilterSticky() {
  const filterSection = document.querySelector('.filter-section');
  if (!filterSection) return;

  const sticky = filterSection.offsetTop;

  window.addEventListener('scroll', () => {
    if (window.scrollY > sticky - 80) {
      filterSection.classList.add('stuck');
    } else {
      filterSection.classList.remove('stuck');
    }
  }, { passive: true });
}
