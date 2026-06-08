document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.cards__item');
  const searchInput = document.getElementById('search');
  const filterBtns = document.querySelectorAll('.filter-button');
  
  let activeCategory = 'all';
  let searchTerm = '';
  
  function filterCards() {
    let visible = 0;
    
    cards.forEach(card => {
      const category = card.dataset.category;
      const title = card.dataset.title.toLowerCase();
      const content = card.innerText.toLowerCase();
      
      const matchCategory = activeCategory === 'all' || category === activeCategory;
      const matchSearch = searchTerm === '' || title.includes(searchTerm) || content.includes(searchTerm);
      
      if (matchCategory && matchSearch) {
        card.classList.remove('hidden');
        visible++;
      } else {
        card.classList.add('hidden');
      }
    });
  }
  
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.toLowerCase();
      
      filterCards();
    });
  }
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('filter-button--active'));
      btn.classList.add('filter-button--active');
      
      activeCategory = btn.dataset.category;
      filterCards();
    });
  });
  
  filterCards();
});