import startHeroAnimation from "../styles/animations/hero_text.js";
import moveHeroCards from "../styles/animations/hero_cards_move.js";

document.addEventListener("DOMContentLoaded", () => {
    // Start hero text animation
    startHeroAnimation({
        targetId: "hero-title",
        words: ["Learn.", "Grow.", "Succeed."],
        letterDelay: 100,
        displayDuration: 2000,
    });
    // Start hero cards movement
    moveHeroCards();
}
);