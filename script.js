// ambil elemen
const slider = document.querySelector('.slider');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');

// tombol next
next.addEventListener('click', () => {
    slider.scrollBy({
        left: 250,
        behavior: 'smooth'
    });
});

// tombol prev
prev.addEventListener('click', () => {
    slider.scrollBy({
        left: -250,
        behavior: 'smooth'
    });
});