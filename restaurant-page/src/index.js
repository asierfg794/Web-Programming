import './styles.css';
import createHomePage from './home.js';
import createMenuPage from './menu.js';
import createContactPage from './contact.js';

console.log('Restaurant page loaded!');

// Función para limpiar el contenido
function clearContent() {
    const content = document.getElementById('content');
    content.innerHTML = '';
}

// Función para actualizar el botón activo
function setActiveButton(buttonId) {
    // Remover clase active de todos los botones
    document.querySelectorAll('nav button').forEach(btn => {
        btn.classList.remove('active');
    });
    // Agregar clase active al botón seleccionado
    document.getElementById(buttonId).classList.add('active');
}

// Función para cargar la página de inicio
function loadHome() {
    clearContent();
    const content = document.getElementById('content');
    content.appendChild(createHomePage());
    setActiveButton('home-btn');
}

// Función para cargar el menú
function loadMenu() {
    clearContent();
    const content = document.getElementById('content');
    content.appendChild(createMenuPage());
    setActiveButton('menu-btn');
}

// Función para cargar la página de contacto
function loadContact() {
    clearContent();
    const content = document.getElementById('content');
    content.appendChild(createContactPage());
    setActiveButton('contact-btn');
}

// Event listeners para los botones
document.getElementById('home-btn').addEventListener('click', loadHome);
document.getElementById('menu-btn').addEventListener('click', loadMenu);
document.getElementById('contact-btn').addEventListener('click', loadContact);

// Cargar la página de inicio por defecto
loadHome();
