/* =====================================================
   MENÚ Y PIE DE PÁGINA (un solo lugar para todas las páginas)

   Para agregar, quitar o renombrar un enlace del menú o del pie,
   cambia solo las listas de abajo: se actualiza en todas las páginas.
   Cada página solo tiene <div data-parte="cabecera"></div> y
   <div data-parte="pie"></div> donde van.
===================================================== */

(function () {
  const WHATSAPP = "https://wa.me/573224717356";

  // HORARIO DE ATENCIÓN: escríbelo entre las comillas y aparecerá en el
  // pie de página de todas las páginas. Mientras esté vacío, no se muestra.
  // Ejemplo: "Lunes a domingo, 8:00 a. m. a 10:00 p. m."
  const HORARIO = "";

  const CATEGORIAS = [
    ["pantalla-individual.html", "Pantalla Individual"],
    ["cuenta-completa.html", "Cuenta Completa"],
    ["combos-x2.html", "Combos x2"],
    ["combos-x3-netflix.html", "Combos x3 con Netflix"],
    ["combos-x3.html", "Combos x3 sin Netflix"],
    ["combos-x4-netflix.html", "Combos x4 con Netflix"],
    ["combos-x4.html", "Combos x4 sin Netflix"],
    ["combos-x5.html", "Combos x5"],
    ["combos-x6.html", "Combos x6"],
    ["arma-tu-combo.html", "Arma tu combo"],
  ];

  const AYUDA = [
    ["index.html#como-funciona", "Cómo comprar"],
    ["arma-tu-combo.html", "Arma tu combo"],
    ["garantia.html", "Garantía y condiciones"],
    ["index.html#faq", "Preguntas frecuentes"],
  ];

  const enlaces = (lista) =>
    lista.map(([url, texto]) => `<li><a href="${url}">${texto}</a></li>`).join("");

  const CABECERA = `
    <header>
      <div class="logo"><a href="index.html">STREAMING PREMIUM</a></div>

      <button type="button" class="menu-toggle" id="menu-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-menu">
        <i class="fa-solid fa-bars" aria-hidden="true"></i>
      </button>

      <nav id="nav-menu">
        <ul>
          <li><a href="index.html">Inicio</a></li>
          <li class="dropdown">
            <div class="dropdown-header">
              <span>Categorías</span>
              <i class="fa-solid fa-chevron-down dropdown-toggle" aria-hidden="true"></i>
            </div>
            <ul class="submenu">${enlaces(CATEGORIAS)}</ul>
          </li>
          <li><a href="garantia.html">Garantía</a></li>
          <li><a href="index.html#faq">Preguntas</a></li>
        </ul>
      </nav>

      <a href="${WHATSAPP}" class="header-whatsapp" target="_blank" rel="noopener">
        <i class="fab fa-whatsapp" aria-hidden="true"></i> Comprar
      </a>
    </header>`;

  const PIE = `
    <footer class="pie">
      <div class="pie-columnas">
        <div class="pie-marca">
          <a href="index.html" class="pie-logo">STREAMING PREMIUM</a>
          <p>Netflix, Disney+, HBO Max, Prime Video y más de 20 plataformas al mejor precio, con soporte por WhatsApp.</p>
          ${HORARIO ? `<p class="pie-horario"><i class="fa-regular fa-clock" aria-hidden="true"></i> ${HORARIO}</p>` : ""}
          <a href="${WHATSAPP}" class="pie-whatsapp" target="_blank" rel="noopener">
            <i class="fab fa-whatsapp" aria-hidden="true"></i> Escríbenos por WhatsApp
          </a>
          <button type="button" class="pie-instalar" hidden>
            <i class="fa-solid fa-mobile-screen-button" aria-hidden="true"></i> Instalar como app
          </button>
        </div>
        <div>
          <h3>Categorías</h3>
          <ul>${enlaces(CATEGORIAS.slice(0, 9))}</ul>
        </div>
        <div>
          <h3>Ayuda</h3>
          <ul>${enlaces(AYUDA)}</ul>
        </div>
      </div>
      <p class="pie-copy">© ${new Date().getFullYear()} Streaming Premium · Todos los derechos reservados</p>
    </footer>`;

  // Marca en el menú la página en la que está el cliente
  const actual = location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll('[data-parte="cabecera"]').forEach((el) => {
    el.outerHTML = CABECERA;
  });
  document.querySelectorAll('[data-parte="pie"]').forEach((el) => {
    el.outerHTML = PIE;
  });

  document.querySelectorAll("#nav-menu a, .pie a").forEach((a) => {
    if (a.getAttribute("href") === actual) a.setAttribute("aria-current", "page");
  });

  // ---- Instalar la página como app (Android/Chrome) ----
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  let avisoInstalar = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    avisoInstalar = e;
    document.querySelectorAll(".pie-instalar").forEach((b) => (b.hidden = false));
  });

  document.addEventListener("click", async (e) => {
    const boton = e.target.closest(".pie-instalar");
    if (!boton || !avisoInstalar) return;
    avisoInstalar.prompt();
    await avisoInstalar.userChoice;
    avisoInstalar = null;
    boton.hidden = true;
  });
})();
