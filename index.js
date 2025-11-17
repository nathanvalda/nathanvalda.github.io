
  const menuBtn = document.getElementById('menu-btn');
  const menuLateral = document.getElementById('menu-lateral');
  menuBtn && menuBtn.addEventListener('click', () => {
    menuLateral.classList.toggle('open');
    menuLateral.setAttribute('aria-hidden', menuLateral.classList.contains('open') ? 'false' : 'true');
  });


  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') body.classList.add('dark');
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.innerText = isDark ? 'Modo claro' : 'Modo oscuro';
  });

  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  
  function initAllCarousels(interval = 2000) {
    const carousels = document.querySelectorAll('.carousel');
    carousels.forEach(container => initCarouselForElement(container, interval));
  }

  function initCarouselForElement(container, interval = 2000) {
    if (!container) return;
    const imgs = Array.from(container.querySelectorAll('img'));
    if (imgs.length === 0) return;

    
    imgs.forEach((img, idx) => {
      img.classList.toggle('active', idx === 0);
    });

    
    let dotsWrap = container.querySelector('.dots');
    if (!dotsWrap) {
      dotsWrap = document.createElement('div');
      dotsWrap.className = 'dots';
      container.appendChild(dotsWrap);
    } else {
      dotsWrap.innerHTML = '';
    }

    
    imgs.forEach((img, idx) => {
      const dot = document.createElement('div');
      dot.className = 'dot' + (idx === 0 ? ' active' : '');
      dot.addEventListener('click', () => {
        show(idx);
        resetTimer();
      });
      dotsWrap.appendChild(dot);
    });

    let current = 0;
    let timer = setInterval(next, interval);

    function show(idx) {
      imgs.forEach((im, j) => im.classList.toggle('active', j === idx));
      Array.from(dotsWrap.children).forEach((d, k) => d.classList.toggle('active', k === idx));
      current = idx;
    }
    function next() {
      show((current + 1) % imgs.length);
    }
    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(next, interval);
    }

    
    return { show, next, resetTimer };
  }

  // ----- Form: enviar y limpiar -----
  function enviarRegistro(e) {
    e.preventDefault();
    const f = document.getElementById('formCasa');
    const datos = new FormData(f);
    const propietario = datos.get('propietario');
    const direccion = datos.get('direccion');
    const descripcion = datos.get('descripcion');
    if (!propietario || !direccion || !descripcion) {
      document.getElementById('formMsg').innerText = 'Por favor completa los campos obligatorios.';
      document.getElementById('formMsg').style.color = 'tomato';
      return false;
    }
    document.getElementById('formMsg').innerText = 'Registro enviado. Gracias, ' + propietario + '!';
    document.getElementById('formMsg').style.color = 'lightgreen';
    f.reset();
    return false;
  }
  function limpiarFormulario() {
    document.getElementById('formCasa').reset();
    document.getElementById('formMsg').innerText = '';
  }

  
  document.querySelectorAll('#menu-lateral a, nav.main a').forEach(a => a.addEventListener('click', () => {
    if (menuLateral && menuLateral.classList.contains('open')) menuLateral.classList.remove('open');
  }));

  
  window.addEventListener('load', () => {
    
    initAllCarousels(2000);
    
    themeToggle.innerText = document.body.classList.contains('dark') ? 'Modo claro' : 'Modo oscuro';
  });