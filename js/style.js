/* License ID: DEVOMATE-SRC-20260728-CWMA654KJF | aswinjr84@gmail.com | 2026-07-28 12:50:07 */
// ===== Countdown Timer =====
function startTimer(durationInSeconds) {
    const timerElement = document.getElementById("timer");

    function updateTimer() {
        const days = Math.floor(durationInSeconds / (3600 * 24));
        const hours = Math.floor((durationInSeconds % (3600 * 24)) / 3600);
        const minutes = Math.floor((durationInSeconds % 3600) / 60);
        const seconds = durationInSeconds % 60;

        timerElement.innerHTML = `
      <span>${String(days).padStart(2, '0')}d</span>
      <span>${String(hours).padStart(2, '0')}h</span>
      <span>${String(minutes).padStart(2, '0')}m</span>
      <span>${String(seconds).padStart(2, '0')}s</span>
    `;

        if (durationInSeconds > 0) {
            durationInSeconds--;
            setTimeout(updateTimer, 1000);
        }
    }

    updateTimer();
}

// Start timer for 2 days example
startTimer(2 * 24 * 3600);

// ===== Scroll Buttons =====
const scrollContainer = document.querySelector('.product-scroll');
const scrollLeft = document.querySelector('.scroll-left');
const scrollRight = document.querySelector('.scroll-right');

scrollLeft.addEventListener('click', () => {
    scrollContainer.scrollBy({ left: -250, behavior: 'smooth' });
});

scrollRight.addEventListener('click', () => {
    scrollContainer.scrollBy({ left: 250, behavior: 'smooth' });
});



// Scroll Buttons for Category
const categoryRow = document.querySelector('.category-row');
document.querySelector('.scroll-left-cat').addEventListener('click', () => {
    categoryRow.scrollBy({ left: -200, behavior: 'smooth' });
});
document.querySelector('.scroll-right-cat').addEventListener('click', () => {
    categoryRow.scrollBy({ left: 200, behavior: 'smooth' });
});