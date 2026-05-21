const images = [
    'images/banner1.jpg',
    'images/banner2.jpg',
    'images/banner3.jpg'
];

let index = 0;

setInterval(() => {
    index = (index + 1) % images.length;
    document.getElementById('slider').src = images[index];
}, 3000);

function showMessage() {
    alert('Welcome to Demo School! Admissions are now open.');
}
