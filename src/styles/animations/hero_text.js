const words = ["Learn", "Grow", "Succeed"];

// Configuration (durations in ms)
const LETTER_DELAY = 100;
const WRITE_ANIM_DURATION = 600;
const DISPLAY_DURATION = 2000;
const ERASE_ANIM_DURATION = 500;

const wait = (ms) => new Promise((res) => setTimeout(res, ms));

const startHeroAnimation = (opts = {}) => {
    const targetId = opts.targetId || "hero-title";
    const list = opts.words || words;
    const letterDelay = typeof opts.letterDelay === "number" ? opts.letterDelay : LETTER_DELAY;
    const displayDuration = typeof opts.displayDuration === "number" ? opts.displayDuration : DISPLAY_DURATION;

    const heroTitle = document.getElementById(targetId);
    if (!heroTitle) {
        console.warn(`[hero_text] element with id "${targetId}" not found.`);
        return { stop: () => {} };
    }

    let stopped = false;

    const write = (word) => {
        // Clear existing content and reset
        heroTitle.innerHTML = '';
        
        // Create spans with initial hidden state
        const html = word
            .split("")
            .map((ch, i) => 
                `<span class="typing-char" style="
                    animation: write ${WRITE_ANIM_DURATION}ms ease ${i * letterDelay}ms forwards;
                    opacity: 0;
                ">${ch}</span>`
            )
            .join("");
        heroTitle.innerHTML = html;
    };

    const erase = (word) => {
        const spans = heroTitle.querySelectorAll("span");
        spans.forEach((el, i) => {
            // Apply erase animation
            el.style.animation = `erase ${ERASE_ANIM_DURATION}ms ease ${i * letterDelay}ms forwards`;
        });
        
        return wait(ERASE_ANIM_DURATION + ((word.length - 1) * letterDelay));
    };

    const cycle = async () => {
        let idx = 0;
        while (!stopped) {
            const word = list[idx % list.length];
            
            // Write animation
            write(word);
            await wait(WRITE_ANIM_DURATION + ((word.length - 1) * letterDelay));

            // Display full word
            await wait(displayDuration);

            // Erase animation
            await erase(word);

            idx++;
        }
    };

    cycle().catch((err) => console.error("[hero_text] animation error:", err));

    return {
        stop() {
            stopped = true;
            heroTitle.innerHTML = '';
        },
    };
};

export default startHeroAnimation;