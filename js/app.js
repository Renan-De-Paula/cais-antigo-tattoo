/* ===================================================================
   VELHA GUARDA TATTOO • JAVASCRIPT PRINCIPAL
   Landing Page de Apresentação Direta & Alta Conversão
   Sem dependências externas pesadas • 100% Vanilla JS
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileDrawer();
  initCoverUpSlider();
  initGalleryFilterAndLightbox();
  initBudgetGenerator();
  initFaqAccordion();
});

/* ===================================================================
   1. MENU MOBILE (DRAWER FLUIDO)
   =================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const closeBtn = document.getElementById('mobile-close');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('mobile-overlay');
  const links = document.querySelectorAll('.mobile-drawer-link');

  if (!toggleBtn || !drawer || !overlay) return;

  function openDrawer() {
    drawer.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  links.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('active')) {
      closeDrawer();
    }
  });
}

/* ===================================================================
   2. SLIDER ANTES & DEPOIS (COVER-UP INTERATIVO)
   =================================================================== */
function initCoverUpSlider() {
  const sliderBox = document.querySelector('.ba-slider-box');
  const rangeInput = document.querySelector('.ba-range');

  if (!sliderBox || !rangeInput) return;

  function updateSlider() {
    const val = rangeInput.value;
    sliderBox.style.setProperty('--clip-pct', `${val}%`);
  }

  rangeInput.addEventListener('input', updateSlider);
  updateSlider();
}

/* ===================================================================
   3. FILTRO DA GALERIA & LIGHTBOX EM TELA CHEIA
   =================================================================== */
function initGalleryFilterAndLightbox() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('lightbox-close');

  // Filtro por categorias
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Lightbox
  if (modal && modalImg) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) {
          modalImg.src = img.src;
          modal.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    const flashPreviews = document.querySelectorAll('.flash-preview');
    flashPreviews.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) {
          modalImg.src = img.src;
          modal.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    function closeModal() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }
}

/* ===================================================================
   4. SIMULADOR & GERADOR DE ORÇAMENTO WHATSAPP
   =================================================================== */
function initBudgetGenerator() {
  const form = document.getElementById('budget-form');
  const styleBtns = document.querySelectorAll('.style-choice-btn');
  const placeBtns = document.querySelectorAll('.place-choice-btn');
  const sizeBtns = document.querySelectorAll('.size-choice-btn');
  const nameInput = document.getElementById('client-name');
  const descInput = document.getElementById('client-desc');

  let selectedStyle = 'Old School Clássico';
  let selectedPlace = 'Antebraço';
  let selectedSize = 'Médio (12 a 16cm)';

  function setupButtonChoices(buttons, onSelect) {
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        onSelect(btn.getAttribute('data-value') || btn.textContent.trim());
      });
    });
  }

  setupButtonChoices(styleBtns, val => { selectedStyle = val; });
  setupButtonChoices(placeBtns, val => { selectedPlace = val; });
  setupButtonChoices(sizeBtns, val => { selectedSize = val; });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = nameInput ? nameInput.value.trim() : '';
      const desc = descInput ? descInput.value.trim() : '';

      const phone = '5511937539358'; // Substituir pelo número real do WhatsApp do tatuador
      
      let message = `⚓ *PEDIDO DE ORÇAMENTO - CAIS ANTIGO TATTOO STUDIO*\n\n`;
      if (name) message += `👤 *Nome*: ${name}\n`;
      message += `🎨 *Ideia/Estilo*: ${selectedStyle}\n`;
      message += `📍 *Local do Corpo*: ${selectedPlace}\n`;
      message += `📏 *Tamanho Estimado*: ${selectedSize}\n`;
      if (desc) message += `📝 *Detalhes do Projeto*: ${desc}\n`;
      message += `\nVi sua apresentação no site e gostaria de saber disponibilidade e valores!`;

      const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
    });
  }
}

/* ===================================================================
   5. FAQ ACCORDION SUAVE
   =================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Fecha outros itens
      faqItems.forEach(i => {
        i.classList.remove('active');
        const ans = i.querySelector('.faq-answer');
        if (ans) ans.style.maxHeight = null;
      });

      // Abre/fecha o clicado
      if (!isOpen) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}
