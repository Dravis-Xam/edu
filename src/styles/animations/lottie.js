import { DotLottie } from '@lottiefiles/dotlottie-web';

/* 
    Lottie Animations
    __________________
    
    -> urls for the lottie animation files ill use
    -> function that takes url and returns a dotLottie instance
    -> function that will be exported that uses key to return a particular animation
*/
const lottie_urls = {
    success:  "https://lottie.host/e8766362-923f-4b7f-af25-430ea60fd6f2/3I6m75I15G.lottie",
    error: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    searching: "https://lottie.host/c0d36061-bdbe-4d89-97cc-1624aad67c7a/mVVE18UU7x.lottie",
    loading: "https://lottie.host/a1f0fb6c-9170-4b99-8ca7-ec84e2fae2cd/UgcxUGJbWr.lottie",
    no_data: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    empty: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    not_found: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    offline: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    no_internet: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    no_results: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    no_connection: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    processing: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    uploading: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    downloading: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    saving: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    submitting: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    key: this.success,
    education: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    learning: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    coding: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    programming: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    reading: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    writing: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    math: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    science: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    art: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    music: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    sports: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    fitness: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    health: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    wellness: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    meditation: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    mindfulness: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    yoga: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    travel: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    adventure: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    exploration: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    nature: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    environment: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    sustainability: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    community: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    social: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
    networking: "https://lottie.host/1e3f3f7e-2f0e-4a5b-8e2c-1f3d3f7e2f0e/3I6m75I15G.lottie",
}

const particularAnimation = (key) => {
  const url = lottie_urls[`${key}`]?.url;
    if (url) {
        return new DotLottie({
            canvas: document.querySelector(`#${key}-canvas`),
            autoplay: true,
            loop: true,
            src: url,
            renderConfig: {
                autoResize: true,
                devicePixelRatio: 1,
            },
            backgroundColor: "transparent",
            speed: 1.5,
            segment: [10, 50],
            layout: {
                fit: 'contain',
                align: [0.5, 0.5]
            }
        });
    } else {
        console.error('Animation not found for the given key:', key);
        return null;
    }
};

export default particularAnimation;