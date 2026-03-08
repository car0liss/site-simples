'use strict'
const switcher = document.querySelector('.btn');
switcher.addEventListener('click', function () {
    document.body.classList.toggle('dark-theme')
    document.body.classList.toggle('light-theme')
if (document.body.classList.contains('dark-theme')) {
    this.textContent = "Light";
} else {
    this.textContent = "Dark";
}
var className = document.body.className;
if (className == "light-theme") {
    this.textContent = "Dark";
}
else {
    this.textContent = "Light";
}
console.log('current class name: ' + className);
});