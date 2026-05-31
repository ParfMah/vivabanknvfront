/* ============================================================
   VIVABANK — Composant Navbar partagé (pages publiques)
   Injecte la barre de navigation avant la balise <script>
   qui l'appelle dans chaque page publique
   ============================================================ */
(function () {
  /* ── Déterminer la page active ──────────────────────────── */
  const page = location.pathname.split('/').pop() || 'index.html';

  const links = [
    { href: 'index.html',          label: 'Inicio' },
    { href: 'funcionalidades.html', label: 'Funcionalidades' },
    { href: 'seguridad.html',       label: 'Seguridad' },
    { href: 'como-funciona.html',   label: 'Cómo funciona' },
    { href: 'testimonios.html',     label: 'Clientes' },
    { href: 'tarifas.html',         label: 'Tarifas' },
    { href: 'nosotros.html',        label: 'Nosotros' },
  ];

  /* ── Générer les liens avec état actif ──────────────────── */
  const navLinks = links.map(l => {
    const isActive = page === l.href;
    return `<a href="${l.href}" class="pub-nav-link${isActive ? ' active' : ''}">${l.label}</a>`;
  }).join('');

  /* ── HTML de la navbar ──────────────────────────────────── */
  const html = `
<nav class="pub-navbar" id="pubNavbar" role="navigation" aria-label="Navegación principal">
  <div class="pub-navbar-inner">

    <!-- Logo -->
    <a href="index.html" class="pub-nav-brand" aria-label="VivaBank — Inicio">
      <img src="assets/logo.svg" alt="VivaBank" height="36" style="display:block;"/>
    </a>

    <!-- Liens desktop -->
    <div class="pub-nav-links" id="pubNavLinks">
      ${navLinks}
    </div>

    <!-- Actions -->
    <div class="pub-nav-actions">
      <a href="login.html"    class="btn btn-ghost   btn-sm">Iniciar sesión</a>
      <a href="register.html" class="btn btn-primary btn-sm">Abrir cuenta</a>
    </div>

    <!-- Bouton hamburger mobile -->
    <button class="pub-nav-burger" id="pubNavBurger"
            aria-expanded="false" aria-controls="pubNavLinks"
            aria-label="Abrir menú">
      <span></span><span></span><span></span>
    </button>

  </div>

  <!-- Menu mobile déroulant -->
  <div class="pub-nav-mobile" id="pubNavMobile" aria-hidden="true">
    ${navLinks}
    <div class="pub-nav-mobile-actions">
      <a href="login.html"    class="btn btn-ghost   btn-block">Iniciar sesión</a>
      <a href="register.html" class="btn btn-primary btn-block">Abrir cuenta</a>
    </div>
  </div>
</nav>`;

  /* ── Styles inline de la navbar ─────────────────────────── */
  const css = `
<style>
.pub-navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
  background: rgba(5,6,14,0.85);
  backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  transition: background 0.25s ease;
}
.pub-navbar.scrolled {
  background: rgba(5,6,14,0.98);
  box-shadow: 0 1px 0 rgba(255,255,255,0.06);
}
.pub-navbar-inner {
  max-width: 1280px; margin: 0 auto;
  padding: 0 32px; height: 72px;
  display: flex; align-items: center; gap: 32px;
}
.pub-nav-brand { flex-shrink: 0; text-decoration: none; }
.pub-nav-links {
  flex: 1; display: flex; align-items: center; gap: 4px;
}
.pub-nav-link {
  padding: 7px 13px; border-radius: 8px;
  font-size: 0.86rem; font-weight: 500;
  color: rgba(240,244,255,0.65);
  text-decoration: none;
  transition: color 0.18s, background 0.18s;
  white-space: nowrap;
}
.pub-nav-link:hover  { color: #F0F4FF; background: rgba(255,255,255,0.05); }
.pub-nav-link.active { color: #FF7A5C; font-weight: 700; background: rgba(255,81,47,0.08); }
.pub-nav-actions {
  display: flex; align-items: center; gap: 10px; flex-shrink: 0;
}
/* Hamburger */
.pub-nav-burger {
  display: none; flex-direction: column; gap: 5px;
  background: none; border: none; cursor: pointer; padding: 6px;
}
.pub-nav-burger span {
  display: block; width: 22px; height: 2px;
  background: rgba(240,244,255,0.8); border-radius: 2px;
  transition: all 0.25s ease;
}
.pub-nav-burger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.pub-nav-burger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
.pub-nav-burger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
/* Mobile menu */
.pub-nav-mobile {
  display: none; flex-direction: column; gap: 4px;
  padding: 16px 24px 20px; border-top: 1px solid rgba(255,255,255,0.06);
  background: rgba(5,6,14,0.98);
}
.pub-nav-mobile.open { display: flex; }
.pub-nav-mobile .pub-nav-link { padding: 11px 14px; font-size: 0.92rem; }
.pub-nav-mobile-actions { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }
/* Responsive */
@media (max-width: 960px) {
  .pub-nav-links  { display: none; }
  .pub-nav-actions { display: none; }
  .pub-nav-burger  { display: flex; }
  .pub-navbar-inner { padding: 0 20px; }
}
@media (max-width: 480px) {
  .pub-navbar-inner { height: 62px; }
}
/* Offset du contenu sous la navbar fixe */
.pub-page-offset { padding-top: 72px; }
</style>`;

  /* ── Injection dans la page ──────────────────────────────── */
  const target = document.currentScript || document.scripts[document.scripts.length - 1];
  target.insertAdjacentHTML('beforebegin', css + html);

  /* ── Scroll → classe .scrolled ──────────────────────────── */
  window.addEventListener('scroll', () => {
    document.getElementById('pubNavbar')?.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  /* ── Toggle menu mobile ──────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('pubNavBurger');
    const mobile = document.getElementById('pubNavMobile');
    burger?.addEventListener('click', () => {
      const isOpen = mobile.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
      burger.setAttribute('aria-expanded', isOpen);
      mobile.setAttribute('aria-hidden', !isOpen);
    });

    /* Fermer menu si clic lien */
    mobile?.querySelectorAll('.pub-nav-link').forEach(l => {
      l.addEventListener('click', () => {
        mobile.classList.remove('open');
        burger.classList.remove('open');
      });
    });
  });
})();
