/* ==========================================================================
   CYBER HASHIRA ACADEMY — Accessible Modal System
   ========================================================================== */

class ModalSystem {
  constructor() {
    this.activeModal = null;
    this.initOverlay();
  }

  initOverlay() {
    let overlay = document.getElementById('global-modal-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'global-modal-overlay';
      overlay.className = 'modal-overlay';
      overlay.innerHTML = `
        <div class="modal-content" id="global-modal-box">
          <div class="modal-header">
            <h3 class="modal-title" id="global-modal-title">Modal</h3>
            <button class="btn-icon" id="global-modal-close" aria-label="Close">✕</button>
          </div>
          <div class="modal-body" id="global-modal-body"></div>
          <div class="modal-footer" id="global-modal-footer"></div>
        </div>
      `;
      document.body.appendChild(overlay);

      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) this.close();
      });

      overlay.querySelector('#global-modal-close').addEventListener('click', () => {
        this.close();
      });

      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('active')) {
          this.close();
        }
      });
    }
    this.overlay = overlay;
  }

  open({ title, bodyHtml, footerHtml = '', onOpen = null }) {
    this.initOverlay();
    document.getElementById('global-modal-title').innerHTML = title;
    document.getElementById('global-modal-body').innerHTML = bodyHtml;
    
    const footerEl = document.getElementById('global-modal-footer');
    if (footerHtml) {
      footerEl.innerHTML = footerHtml;
      footerEl.style.display = 'flex';
    } else {
      footerEl.style.display = 'none';
    }

    this.overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (typeof onOpen === 'function') {
      onOpen(this.overlay);
    }
  }

  close() {
    if (this.overlay) {
      this.overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
}

export const modal = new ModalSystem();
