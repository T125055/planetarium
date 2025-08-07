document.addEventListener('DOMContentLoaded', function () {
  const modalButtons = document.querySelectorAll('.modal-btn');
  const closeButtons = document.querySelectorAll('#close-btn');
  const masks = document.querySelectorAll('#mask');

  modalButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-modal');
      const modal = document.getElementById(modalId);
      const mask = masks[index];

      modal.classList.add('appear');
      mask.classList.add('appear');
    });
  });

  closeButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      const mask = masks[index];

      modal.classList.remove('appear');
      mask.classList.remove('appear');
    });
  });
});