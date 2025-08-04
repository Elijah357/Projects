window.addEventListener('DOMContentLoaded', updateDimensions);
window.addEventListener('resize', updateDimensions);
const width = document.getElementById('width');
const height = document.getElementById('height');


function updateDimensions() {
    const getWidth = window.innerWidth;
    const getHeight = window.innerHeight;

    width.innerHTML = `Screen width: ${getWidth}px`;
    height.innerHTML = `Screen height: ${getHeight}px`;
}
