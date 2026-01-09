// Scroll animation
const sections = document.querySelectorAll('.topic');

window.addEventListener('scroll', () => {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        const screen = window.innerHeight;

        if (top < screen - 150) {
            section.classList.add('show');
        }
    });
});

// Toggle ideas
function toggleIdeas(btn) {
    const ideas = btn.previousElementSibling;
    ideas.classList.toggle('hidden');
}
