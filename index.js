var swiper = new Swiper(".mySwiper", {
  slidesPerView: 8,
  spaceBetween: 30,
  navigation: {
    nextEl: ".arrow_right",
    prevEl: ".arrow_left",
  },
});

var swiper = new Swiper(".mySwiper", {
  slidesPerView: 4,
  spaceBetween: 30,
  navigation: {
    nextEl: ".arrow.right",  
    prevEl: ".arrow.left",  
  },
});

document.addEventListener('DOMContentLoaded', function() {
  const loginBtn = document.getElementById('loginBtn');
  const modal = document.getElementById('loginModal');
  const loginForm = document.getElementById('loginForm');
  loginBtn.addEventListener('click', function(e) {
      e.preventDefault();
      modal.style.display = 'block';
  });
  window.addEventListener('click', function(e) {
      if (e.target === modal) {
          modal.style.display = 'none';
          emailError.style.display = 'none';
      }
  });
  loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const username = document.getElementById('username').value.trim();
      if (!username.endsWith('@gmail.com')) {
          usernameInput.classList.add('input-error');
          emailError.style.display = 'block';
          return;
      } else {
          emailError.style.display = 'none';
      }
      const name = username.split('@')[0];
      loginBtn.innerHTML = `<img src="person.png" alt=""> ${name}`;
      modal.style.display = 'none';
  });
});
document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.querySelector('.menu-btn');
    const modMenu = document.getElementById('mod');
    
    menuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        modMenu.style.display = modMenu.style.display === 'block' ? 'none' : 'block';
    });
    document.addEventListener('click', function(e) {
        if (!modMenu.contains(e.target) && e.target !== menuBtn) {
            modMenu.style.display = 'none';
        }
    });
});
document.addEventListener('DOMContentLoaded', function() {
  const menuButton = document.querySelector('.buttonimg');
  const menu = document.getElementById('mod');
  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  document.body.appendChild(overlay);
  const closeBtn = document.createElement('span');
  closeBtn.className = 'close-btn';
  closeBtn.innerHTML = '&times;';
  menu.appendChild(closeBtn); 
  menuButton.addEventListener('click', function(e) {
      e.preventDefault();
      menu.classList.toggle('active');
      overlay.classList.toggle('active'); 
      const img = menuButton.querySelector('img');
      if (menu.classList.contains('active')) {
          img.src = 'Button-close.png'; 
      } else {
          img.src = 'Button.png'; 
      }
  });
  closeBtn.addEventListener('click', function() {
      menu.classList.remove('active');
      overlay.classList.remove('active');
      const img = menuButton.querySelector('img');
      img.src = 'Button.png';
  });
  overlay.addEventListener('click', function() {
      menu.classList.remove('active');
      overlay.classList.remove('active');
      const img = menuButton.querySelector('img');
      img.src = 'Button.png';
  });
});