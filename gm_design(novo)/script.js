 const cards = document.querySelectorAll('.service-card');
  let activeIndex = 1; // card do meio

  function updateCards() {
    cards.forEach((card, index) => {
      card.classList.remove('left', 'active', 'right');

      if (index === activeIndex) {
        card.classList.add('active');
      } else if (index === (activeIndex - 1 + cards.length) % cards.length) {
        card.classList.add('left');
      } else if (index === (activeIndex + 1) % cards.length) {
        card.classList.add('right');
      }
    });
  }

  function nextCard() {
    activeIndex = (activeIndex + 1) % cards.length;
    updateCards();
  }

  function prevCard() {
    activeIndex = (activeIndex - 1 + cards.length) % cards.length;
    updateCards();
  }

  updateCards();