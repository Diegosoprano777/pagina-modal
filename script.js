const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const openBtn = document.querySelector('.open-modal-btn');
const closeBtn = document.querySelector('.btn-close');

// Función para cerrar modal
function closeModal() {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
}

// Abrir modal
openBtn.addEventListener('click', (e) => {
  e.preventDefault(); // evita que el enlace se navegue
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
});

// Cerrar con botón X
closeBtn.addEventListener('click', closeModal);

// Cerrar haciendo click fuera del modal
overlay.addEventListener('click', closeModal);

// Cerrar con tecla ESC
document.addEventListener('keydown', (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});
