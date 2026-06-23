document.addEventListener('DOMContentLoaded', function () {
    console.log('Page loaded');

    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', function () {
            alert('Card clicked!');
        });
    });
});
