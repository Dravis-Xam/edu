

const moveHeroCards = () => {
    const heroCardsContainer = document.querySelector('.hero-cards-container');
    const heroCards = document.querySelectorAll('.hero-card');
    // sprout up animation for hero cards
    heroCards.forEach((card, index) => {
        card.style.animation = `sproutUp 0.5s ease forwards ${index * 0.2}s`;
    });
   
}

export default moveHeroCards;