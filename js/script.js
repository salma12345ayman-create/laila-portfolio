// ===== CONTACT FORM VALIDATION =====

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (!name || !email || !subject || !message) {
            formMessage.textContent = "Please fill in all fields.";
            formMessage.style.color = "red";
            formMessage.hidden = false;
            return;
        }

        formMessage.textContent =
            "Thank you! Your message has been submitted successfully!";
        formMessage.style.color = "green";
        formMessage.hidden = false;

        contactForm.reset();
    });
}
// ===== Mobile nav toggle =====
  const burger = document.getElementById('burgerBtn');
  const navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  }));

  // ===== Scroll reveal for section headers =====
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  revealEls.forEach(el => io.observe(el));

  // ===== Work gallery: category filtering =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const tiles = document.querySelectorAll('.tile');
  const galleryEl = document.getElementById('gallery');
  function applyFilter(filter){
    tiles.forEach(tile => {
      tile.style.display = tile.dataset.filter === filter ? '' : 'none';
    });
    // Full Projects show two large covers per row; every other
    // category shows three per row.
    galleryEl.classList.toggle('layout-full-project', filter === 'full-project');
  }
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
    });
  });
  // Apply whichever tab is marked active on load, so the gallery
  // starts filtered instead of showing every category at once.
  const initialBtn = document.querySelector('.filter-btn.active') || filterBtns[0];
  if (initialBtn) applyFilter(initialBtn.dataset.filter);

 // ===== Project viewer =====

const overlay = document.getElementById('modalOverlay');
const modalStack = document.getElementById('modalStack');
const modalTitle = document.getElementById('modalTitle');
const modalCat = document.getElementById('modalCat');
const modalClose = document.getElementById('modalClose');

if (overlay && modalStack && modalTitle && modalCat && modalClose) {

    document.querySelectorAll('.tile:not(.tile-video)').forEach(tile => {

        tile.addEventListener('click', () => {

            const coverImg = tile.querySelector('img');

            if (!coverImg) return;

            const isFullProject = tile.dataset.filter === 'full-project';

            let rows;

            if (isFullProject) {
                try {
                    rows = JSON.parse(tile.dataset.rows || '[]');
                } catch (err) {
                    rows = [];
                }

                if (!Array.isArray(rows) || rows.length === 0) {
                    rows = [[coverImg.getAttribute('src')]];
                }

            } else {
                rows = [[coverImg.getAttribute('src')]];
            }

            modalStack.innerHTML = '';
            modalTitle.textContent = tile.dataset.title || '';
            modalCat.textContent = tile.dataset.cat || '';

            rows.forEach((row, i) => {

                const rowEl = document.createElement('div');
                rowEl.className = 'modal-row';

                row.forEach((src, j) => {

                    const img = document.createElement('img');

                    img.src = src.startsWith('./image/')
                        ? src
                        : './image/' + src;

                    img.alt = (tile.dataset.title || '') + ' — ' + (i + 1);

                    rowEl.appendChild(img);
                });

                modalStack.appendChild(rowEl);

                if (isFullProject) {

                    const delay = 60 + Math.min(i, 16) * 130;

                    setTimeout(() => {
                        rowEl.classList.add('show');
                    }, delay);

                } else {
                    rowEl.classList.add('show');
                }

            });

            overlay.classList.add('open');

        });

    });

    function closeModal() {
        overlay.classList.remove('open');

        setTimeout(() => {
            modalStack.innerHTML = '';
        }, 250);
    }

    modalClose.addEventListener('click', closeModal);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

}


// ===== Footer year =====

const yearElement = document.getElementById('year');

if (yearElement) {
    yearElement.textContent = '© ' + new Date().getFullYear() + ' Laila Ahmed';
}