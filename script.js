/**
 * Inkjetprint Chile - Interactividad & UX
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Elementos del DOM
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const header = document.getElementById('siteHeader');
  const quoteForm = document.getElementById('quoteForm');
  const serviceSelect = document.getElementById('servicioInteres');

  // 2. Menú Móvil (Hamburguesa)
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      navToggle.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Efecto Header en Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 4. ScrollSpy / Enlace Activo según Sección Visible
  const sections = document.querySelectorAll('section[id]');
  
  const highlightNavLink = () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navItem = document.querySelector(`.nav-link[href*="${sectionId}"]`);
      
      if (navItem) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navItem.classList.add('active');
        } else {
          navItem.classList.remove('active');
        }
      }
    });
  };

  window.addEventListener('scroll', highlightNavLink);

  // 5. Botones de Cotización Rápida en Tarjetas de Servicios
  const quoteButtons = document.querySelectorAll('.btn-quote-service');
  quoteButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceName = btn.getAttribute('data-service');
      
      if (serviceSelect && serviceName) {
        serviceSelect.value = serviceName;
      }
      
      const contactoSection = document.getElementById('contacto');
      if (contactoSection) {
        contactoSection.scrollIntoView({ behavior: 'smooth' });
        // Efecto foco en el formulario
        const firstInput = document.getElementById('nombre');
        if (firstInput) {
          setTimeout(() => firstInput.focus(), 600);
        }
      }
    });
  });

  // 6. Manejo del Formulario de Cotización con Envío a WhatsApp
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nombre = document.getElementById('nombre')?.value.trim();
      const empresa = document.getElementById('empresa')?.value.trim();
      const telefono = document.getElementById('telefono')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const servicio = document.getElementById('servicioInteres')?.value;
      const mensaje = document.getElementById('mensaje')?.value.trim();

      if (!nombre || !telefono) {
        alert('Por favor completa al menos tu nombre y teléfono para poder responderte.');
        return;
      }

      // Crear mensaje para WhatsApp
      let whatsappMessage = `*SOLICITUD DE COTIZACIÓN - INKJETPRINT CHILE*\n\n`;
      whatsappMessage += `👤 *Nombre:* ${nombre}\n`;
      if (empresa) whatsappMessage += `🏢 *Empresa:* ${empresa}\n`;
      whatsappMessage += `📱 *Teléfono:* ${telefono}\n`;
      if (email) whatsappMessage += `✉️ *Email:* ${email}\n`;
      whatsappMessage += `🔧 *Servicio de Interés:* ${servicio || 'Consulta General'}\n`;
      if (mensaje) whatsappMessage += `📝 *Detalle/Mensaje:* ${mensaje}\n`;
      whatsappMessage += `\n_Enviado desde el sitio web inkjetprintchile.cl_`;

      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappURL = `https://wa.me/56971355624?text=${encodedMessage}`;

      // Abrir WhatsApp en nueva pestaña
      window.open(whatsappURL, '_blank');
      
      // Feedback visual al usuario
      alert('¡Gracias por tu mensaje! Se abrirá WhatsApp para enviarnos los datos de tu cotización al instante.');
    });
  }
});
