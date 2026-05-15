document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('themeSwitcher');
    const mainFrame = document.querySelector('.main-frame');
    const body = document.body;

    themeBtn.addEventListener('click', () => {
        // Перемикаємо класи
        mainFrame.classList.toggle('dark-mode-active');
        
        if (mainFrame.classList.contains('dark-mode-active')) {
            themeBtn.innerText = 'Сонячний день';
            themeBtn.style.background = '#f1c40f';
            themeBtn.style.color = '#000';
            body.style.background = '#0a0a12';
        } else {
            themeBtn.innerText = 'Нічні Гори';
            themeBtn.style.background = '#2d5a27';
            themeBtn.style.color = '#fff';
            body.style.background = 'radial-gradient(circle, #1e3d1a 0%, #0d1a0d 100%)';
        }
    });
});