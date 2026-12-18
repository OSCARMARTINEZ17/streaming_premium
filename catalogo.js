// =====================================================================
//  CATÁLOGO — dibuja las tarjetas a partir de precios.js
//  (no necesitas editar este archivo para cambiar precios)
// =====================================================================

(function () {
  if (typeof CATALOGO === "undefined") return;

  // Logos a todo color, guardados en multimedia/logos (vienen de Iconify).
  // Se elige por palabra clave del nombre; si una plataforma no tiene logo,
  // se muestra su inicial. Para agregar uno: pon el .svg en esa carpeta y
  // agrega aquí ["palabra", "carpeta/nombre-del-archivo"].
  const LOGOS = [
    ["netflix", "selfhst/netflix"],
    ["disney", "selfhst/disney-plus"],
    ["hbo", "selfhst/hbo-max"],
    ["amazon", "selfhst/amazon-prime-video"],
    ["paramount", "selfhst/paramount-plus"],
    ["crunchyroll", "selfhst/crunchyroll"],
    ["apple tv", "selfhst/apple-tv"],
    ["plex", "selfhst/plex"],
    ["jellyfin", "selfhst/jellyfin"],
    ["spotify", "selfhst/spotify"],
    ["youtube", "selfhst/youtube"],
    ["mubi", "thesvg-color/mubi"],
    ["office", "selfhst/microsoft-office"],
    ["canva", "thesvg-color/canva"],
    ["gemini", "selfhst/google-gemini"],
    ["chatgpt", "selfhst/chatgpt"],
    ["deezer", "selfhst/deezer"],
    ["capcut", "selfhst/capcut"],
  ];

  function urlLogo(nombre) {
    const texto = nombre.toLowerCase();
    const encontrado = LOGOS.find(([clave]) => texto.includes(clave));
    return encontrado ? "multimedia/logos/" + encontrado[1].split("/")[1] + ".svg" : null;
  }

  // Pone el logo dentro de "contenedor" y lo marca como "con-logo" de una vez.
  // (Esperar el evento "load" fallaba con imágenes ya guardadas en caché.)
  // Si el logo no carga, se quita y vuelve a verse la inicial o el nombre solo.
  function imagenLogo(nombre, contenedor) {
    const url = urlLogo(nombre);
    if (!url) return null;
    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    img.addEventListener("error", () => {
      img.remove();
      contenedor.classList.remove("con-logo");
    });
    img.src = url;
    contenedor.classList.add("con-logo");
    return img;
  }

  // Fila de logos redondos (sin repetir), para títulos, categorías y banner
  function filaLogos(nombres, clase, maximo) {
    const urls = [...new Set(nombres.map(urlLogo).filter(Boolean))].slice(0, maximo || 99);
    if (urls.length === 0) return null;
    const fila = crear("span", clase);
    fila.setAttribute("aria-hidden", "true");
    urls.forEach((url) => {
      const img = document.createElement("img");
      img.src = url;
      img.alt = "";
      img.decoding = "async";
      img.addEventListener("error", () => img.remove());
      fila.appendChild(img);
    });
    return fila;
  }

  // Nombres de todas las plataformas de una categoría (o de todo el catálogo)
  function plataformasDe(categoria) {
    const categorias = categoria === "todas" ? Object.keys(CATALOGO) : [categoria];
    return categorias.flatMap((c) =>
      (CATALOGO[c] || []).flatMap((grupo) =>
        grupo.productos.flatMap((p) =>
          p.apps ? p.apps.map((clave) => PLATAFORMAS[clave]?.nombre || clave) : [p.nombre]
        )
      )
    );
  }

  const formatoPesos = (valor) => "$" + valor.toLocaleString("es-CO");

  const precioDe = (producto) =>
    producto.precio !== undefined ? producto.precio : producto.costo + GANANCIA;

  // Precio de venta de cada plataforma suelta, para calcular el ahorro
  const individuales = {};
  (CATALOGO["pantalla-individual"] || []).forEach((grupo) =>
    grupo.productos.forEach((p) => (individuales[p.nombre] = precioDe(p)))
  );

  function crear(etiqueta, clase, texto) {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto !== undefined) el.textContent = texto;
    return el;
  }

  // Ficha de una plataforma dentro de un combo: logo grande (como en
  // Pantalla Individual) con el nombre debajo. Sin <span> a propósito:
  // el precio de la tarjeta se busca como el primer <span>.
  function fichaPlataforma(plataforma) {
    const chip = crear("b", "app");
    chip.style.setProperty("--app", plataforma.color || "#555");
    const ficha = crear("i", "ficha");
    ficha.dataset.inicial = plataforma.nombre.charAt(0);
    ficha.setAttribute("aria-hidden", "true");
    const img = imagenLogo(plataforma.nombre, ficha);
    if (img) ficha.appendChild(img);
    chip.append(ficha, crear("small", "nombre", plataforma.nombre));
    return chip;
  }

  function tarjeta(producto) {
    const card = crear("div", producto.destacado ? "card card-destacada" : "card");
    const precio = precioDe(producto);

    if (producto.destacado) card.appendChild(crear("span", "mas-vendido", "Más vendido"));

    // Datos para el pedido y el enlace directo (ej: combos-x2.html#combo-1)
    const id = producto.apps
      ? "combo-" + producto.n
      : producto.nombre
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/\+/g, " plus ")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
    card.id = id;
    card.dataset.id = id;
    card.dataset.titulo = producto.apps ? "Combo #" + producto.n : producto.nombre;
    card.dataset.detalle = producto.apps
      ? producto.apps.map((c) => PLATAFORMAS[c]?.nombre || c).join(" + ")
      : producto.nota || "";
    card.dataset.precio = precio;

    if (producto.apps) {
      // ---- Combo ----
      card.appendChild(crear("h3", "", "Combo #" + producto.n));

      const lista = crear("p", "apps");
      producto.apps.forEach((clave, i) => {
        const plataforma = PLATAFORMAS[clave] || { nombre: clave, color: "#555" };
        if (i > 0) lista.appendChild(crear("small", "sep", " + "));
        lista.appendChild(fichaPlataforma(plataforma));
      });
      card.appendChild(lista);

      card.appendChild(crear("span", "precio", formatoPesos(precio)));

      const sueltas = producto.apps.reduce(
        (total, clave) => total + (individuales[PLATAFORMAS[clave]?.pantalla] || 0),
        0
      );
      if (sueltas > precio) {
        card.appendChild(
          crear("small", "ahorro", "Ahorras " + formatoPesos(sueltas - precio))
        );
      }
    } else {
      // ---- Producto individual / cuenta completa ----
      const logo = crear("div", "app-logo", producto.nombre.charAt(0));
      logo.style.setProperty("--app", producto.color || "#ff2e88");
      logo.setAttribute("aria-hidden", "true");
      const img = imagenLogo(producto.nombre, logo);
      if (img) logo.appendChild(img);
      card.appendChild(logo);

      card.appendChild(crear("h3", "", producto.nombre));
      if (producto.nota) card.appendChild(crear("p", "", producto.nota));
      card.appendChild(crear("span", "precio", formatoPesos(precio)));
    }

    const boton = crear("button", "btn-comprar");
    boton.type = "button";
    boton.innerHTML = '<i aria-hidden="true" class="fab fa-whatsapp"></i> Comprar Ahora';
    card.appendChild(boton);

    return card;
  }

  // Lo usan otras páginas (ej: arma-tu-combo.html)
  window.CatalogoUtil = { precioDe, formatoPesos, individuales, imagenLogo, crear, filaLogos, fichaPlataforma };

  // ---- Páginas de precios: dibujar las tarjetas ----
  const contenedor = document.getElementById("productos");
  const grupos = contenedor && CATALOGO[contenedor.dataset.categoria];

  if (grupos) {
    // Para estilos por categoría (ej: 2 tarjetas por fila en celular)
    document.body.dataset.categoria = contenedor.dataset.categoria;
    const fragmento = document.createDocumentFragment();

    grupos.forEach((grupo) => {
      const seccion = crear("section", "planes");
      if (grupo.titulo) {
        const h2 = crear("h2", "", grupo.titulo);
        // Logos de las plataformas que nombra el título (ej: NETFLIX + HBO MAX)
        const nombrados = LOGOS.filter(([clave]) => grupo.titulo.toLowerCase().includes(clave))
          .map(([clave]) => clave);
        const logos = filaLogos(nombrados, "logos-titulo");
        if (logos) h2.prepend(logos);
        seccion.appendChild(h2);
      }

      const cards = crear("div", "cards");
      grupo.productos.forEach((producto) => cards.appendChild(tarjeta(producto)));
      seccion.appendChild(cards);

      fragmento.appendChild(seccion);
    });

    contenedor.replaceWith(fragmento);
  }

  // ---- Inicio: logos de cada categoría y del banner ----
  document.querySelectorAll("[data-logos]").forEach((destino) => {
    const categoria = destino.dataset.logos;
    const nombres =
      categoria === "plataformas"
        ? Object.values(PLATAFORMAS).map((p) => p.nombre)
        : plataformasDe(categoria);
    const fila = filaLogos(nombres, "logos-fila", Number(destino.dataset.maximo) || 5);
    if (fila) destino.replaceWith(fila);
  });

  // ---- Inicio: "Desde $X" en cada categoría ----
  document.querySelectorAll("[data-desde]").forEach((destino) => {
    const precios = (CATALOGO[destino.dataset.desde] || []).flatMap((grupo) =>
      grupo.productos.map(precioDe)
    );
    if (precios.length === 0) return;
    destino.textContent = "Desde " + formatoPesos(Math.min(...precios));
  });
})();
