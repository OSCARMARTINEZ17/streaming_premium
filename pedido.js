/* =====================================================
   PEDIDO, FILTROS RÁPIDOS, BARRA FIJA Y ENLACES DIRECTOS

   - Filtros rápidos: botones "Netflix", "Disney"... arriba del catálogo.
   - Pedido: el cliente agrega varias cosas (de cualquier página) y te
     llega todo en un solo mensaje de WhatsApp con el total.
   - Barra fija abajo: muestra lo elegido y el botón para pedir.
   - Enlace directo: cada tarjeta tiene su dirección, por ejemplo
     combos-x3-netflix.html#combo-38. Al abrirla, la página baja hasta
     ese combo y lo resalta. El botón "compartir" de cada tarjeta la copia.
===================================================== */

(function () {
  const WHATSAPP = "573224717356";
  const CLAVE = "streaming-premium-pedido";
  const pagina = location.pathname.split("/").pop() || "index.html";

  const pesos = (n) => "$" + Number(n).toLocaleString("es-CO");

  // ---------- Pedido guardado en el celular del cliente ----------

  function leerPedido() {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE) || "[]");
      return Array.isArray(datos) ? datos : [];
    } catch {
      return [];
    }
  }

  function guardarPedido(pedido) {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(pedido));
    } catch {
      /* modo privado sin almacenamiento: el pedido dura mientras esté abierta */
    }
    pedidoEnMemoria = pedido;
    dibujarBarra();
  }

  let pedidoEnMemoria = leerPedido();
  const pedido = () => pedidoEnMemoria;

  function datosDe(tarjeta) {
    return {
      clave: pagina + "#" + tarjeta.dataset.id,
      titulo: tarjeta.dataset.titulo,
      detalle: tarjeta.dataset.detalle || "",
      precio: Number(tarjeta.dataset.precio) || 0,
      enlace: pagina + "#" + tarjeta.dataset.id,
    };
  }

  const estaEnPedido = (clave) => pedido().some((item) => item.clave === clave);

  function agregar(item) {
    if (estaEnPedido(item.clave)) return;
    guardarPedido([...pedido(), item]);
    marcarTarjetas();
  }

  function quitar(clave) {
    guardarPedido(pedido().filter((item) => item.clave !== clave));
    marcarTarjetas();
  }

  function mensajeWhatsapp(items) {
    const total = items.reduce((t, item) => t + item.precio, 0);
    const lineas = items.map(
      (item) =>
        "• " + item.titulo + (item.detalle ? " (" + item.detalle + ")" : "") + " — " + pesos(item.precio)
    );
    return (
      "Hola 👋\n\n" +
      (items.length === 1 ? "Estoy interesado en:\n\n" : "Quiero hacer este pedido:\n\n") +
      lineas.join("\n") +
      (items.length > 1 ? "\n\n💰 Total: " + pesos(total) : "") +
      "\n\n¿Me confirmas disponibilidad?"
    );
  }

  function abrirWhatsapp(items) {
    if (!items.length) return;
    if (typeof contarClicWhatsapp === "function") {
      contarClicWhatsapp(items.length === 1 ? items[0].titulo : "Pedido de " + items.length);
    }
    window.open(
      "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensajeWhatsapp(items)),
      "_blank",
      "noopener"
    );
  }

  // ---------- Botones en cada tarjeta: agregar y compartir ----------

  const tarjetas = Array.from(document.querySelectorAll(".planes .card[data-id]"));

  tarjetas.forEach((tarjeta) => {
    const acciones = document.createElement("div");
    acciones.className = "card-acciones";

    const botonAgregar = document.createElement("button");
    botonAgregar.type = "button";
    botonAgregar.className = "btn-agregar";
    botonAgregar.addEventListener("click", (e) => {
      e.stopPropagation();
      const item = datosDe(tarjeta);
      if (estaEnPedido(item.clave)) {
        quitar(item.clave);
        avisar("Quitado de tu pedido");
      } else {
        agregar(item);
        avisar("Agregado a tu pedido");
      }
    });

    const botonCompartir = document.createElement("button");
    botonCompartir.type = "button";
    botonCompartir.className = "btn-compartir";
    botonCompartir.setAttribute("aria-label", "Compartir " + tarjeta.dataset.titulo);
    botonCompartir.innerHTML = '<i class="fa-solid fa-share-nodes" aria-hidden="true"></i>';
    botonCompartir.addEventListener("click", async (e) => {
      e.stopPropagation();
      const url = location.origin + location.pathname + "#" + tarjeta.dataset.id;
      const texto = tarjeta.dataset.titulo + " por " + pesos(tarjeta.dataset.precio);
      if (navigator.share) {
        try {
          await navigator.share({ title: texto, text: texto, url });
        } catch {
          /* el cliente cerró el menú de compartir */
        }
      } else {
        try {
          await navigator.clipboard.writeText(url);
          avisar("Enlace copiado");
        } catch {
          prompt("Copia este enlace:", url);
        }
      }
    });

    acciones.append(botonAgregar, botonCompartir);
    tarjeta.appendChild(acciones);

    // Tocar la tarjeta (fuera de los botones) la elige en la barra de abajo
    tarjeta.addEventListener("click", (e) => {
      if (e.target.closest("button, a")) return;
      elegida = datosDe(tarjeta);
      tarjetas.forEach((t) => t.classList.toggle("card-elegida", t === tarjeta));
      dibujarBarra();
    });
  });

  function marcarTarjetas() {
    tarjetas.forEach((tarjeta) => {
      const dentro = estaEnPedido(pagina + "#" + tarjeta.dataset.id);
      tarjeta.classList.toggle("en-pedido", dentro);
      const boton = tarjeta.querySelector(".btn-agregar");
      boton.setAttribute("aria-pressed", String(dentro));
      // El texto va en <em> (no <span>): el precio se busca como el primer <span>
      boton.innerHTML = dentro
        ? '<i class="fa-solid fa-check" aria-hidden="true"></i><em>Agregado</em>'
        : '<i class="fa-solid fa-cart-plus" aria-hidden="true"></i><em>Agregar</em>';
      boton.setAttribute("aria-label", (dentro ? "Quitar del pedido: " : "Agregar al pedido: ") + tarjeta.dataset.titulo);
    });
  }

  // ---------- Barra fija abajo ----------

  let elegida = null;

  const barra = document.createElement("div");
  barra.className = "barra-pedido";
  barra.setAttribute("role", "region");
  barra.setAttribute("aria-label", "Tu pedido");
  barra.hidden = true;
  document.body.appendChild(barra);

  const hoja = document.createElement("dialog");
  hoja.className = "hoja-pedido";
  hoja.setAttribute("aria-label", "Tu pedido");
  document.body.appendChild(hoja);
  hoja.addEventListener("click", (e) => {
    if (e.target === hoja) hoja.close(); // tocar fuera la cierra
  });

  function dibujarBarra() {
    const items = pedido();
    const total = items.reduce((t, item) => t + item.precio, 0);

    if (items.length) {
      barra.innerHTML = `
        <button type="button" class="barra-info" data-accion="ver">
          <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
          <span class="barra-texto">
            <strong>${items.length} ${items.length === 1 ? "producto" : "productos"}</strong>
            <small>Total ${pesos(total)} · Ver pedido</small>
          </span>
        </button>
        <button type="button" class="barra-pedir" data-accion="pedir-todo">
          <i class="fab fa-whatsapp" aria-hidden="true"></i> Pedir
        </button>`;
    } else if (elegida) {
      barra.innerHTML = `
        <div class="barra-info">
          <span class="barra-texto">
            <strong>${elegida.titulo}</strong>
            <small>${pesos(elegida.precio)}</small>
          </span>
        </div>
        <button type="button" class="barra-secundario" data-accion="agregar-elegida" aria-label="Agregar al pedido">
          <i class="fa-solid fa-cart-plus" aria-hidden="true"></i>
        </button>
        <button type="button" class="barra-pedir" data-accion="pedir-elegida">
          <i class="fab fa-whatsapp" aria-hidden="true"></i> Pedir
        </button>`;
    }

    const visible = items.length > 0 || !!elegida;
    barra.hidden = !visible;
    document.body.classList.toggle("con-barra-pedido", visible);
    if (hoja.open) dibujarHoja();
  }

  barra.addEventListener("click", (e) => {
    const accion = e.target.closest("[data-accion]")?.dataset.accion;
    if (accion === "ver") {
      dibujarHoja();
      hoja.showModal();
    } else if (accion === "pedir-todo") {
      abrirWhatsapp(pedido());
    } else if (accion === "pedir-elegida" && elegida) {
      abrirWhatsapp([elegida]);
    } else if (accion === "agregar-elegida" && elegida) {
      agregar(elegida);
      avisar("Agregado a tu pedido");
    }
  });

  function dibujarHoja() {
    const items = pedido();
    const total = items.reduce((t, item) => t + item.precio, 0);
    hoja.innerHTML = `
      <div class="hoja-cabecera">
        <h2>Tu pedido</h2>
        <button type="button" class="hoja-cerrar" data-accion="cerrar" aria-label="Cerrar">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </div>
      ${
        items.length
          ? `<ul class="hoja-lista">${items
              .map(
                (item) => `
            <li>
              <a href="${item.enlace}">
                <strong>${item.titulo}</strong>
                ${item.detalle ? `<small>${item.detalle}</small>` : ""}
              </a>
              <b>${pesos(item.precio)}</b>
              <button type="button" class="hoja-quitar" data-quitar="${item.clave}" aria-label="Quitar ${item.titulo}">
                <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
              </button>
            </li>`
              )
              .join("")}</ul>
            <p class="hoja-total">Total <b>${pesos(total)}</b></p>
            <button type="button" class="btn-comprar hoja-pedir" data-accion="pedir-todo">
              <i class="fab fa-whatsapp" aria-hidden="true"></i> Pedir todo por WhatsApp
            </button>
            <button type="button" class="hoja-vaciar" data-accion="vaciar">Vaciar pedido</button>`
          : `<p class="hoja-vacio">Tu pedido está vacío. Toca <b>Agregar</b> en lo que quieras.</p>`
      }`;
  }

  hoja.addEventListener("click", (e) => {
    const quitarClave = e.target.closest("[data-quitar]")?.dataset.quitar;
    const accion = e.target.closest("[data-accion]")?.dataset.accion;
    if (quitarClave) {
      quitar(quitarClave);
    } else if (accion === "cerrar") {
      hoja.close();
    } else if (accion === "pedir-todo") {
      abrirWhatsapp(pedido());
    } else if (accion === "vaciar") {
      guardarPedido([]);
      marcarTarjetas();
      hoja.close();
    }
  });

  // Si el cliente tiene la página abierta en otra pestaña, se mantiene igual
  window.addEventListener("storage", (e) => {
    if (e.key !== CLAVE) return;
    pedidoEnMemoria = leerPedido();
    marcarTarjetas();
    dibujarBarra();
  });

  function avisar(texto) {
    if (typeof mostrarToast === "function") mostrarToast(texto);
  }

  // ---------- Filtros rápidos ----------

  const buscador = document.getElementById("buscador-catalogo");
  const toolbar = buscador?.closest(".catalogo-toolbar");

  if (buscador && toolbar && tarjetas.length > 6) {
    const CANDIDATOS = [
      ["Netflix", "netflix"],
      ["Disney", "disney"],
      ["HBO", "hbo"],
      ["Prime Video", "prime"],
      ["Paramount", "paramount"],
      ["Crunchyroll", "crunchyroll"],
      ["Apple TV", "apple"],
      ["Vix", "vix"],
      ["Spotify", "spotify"],
      ["YouTube", "youtube"],
      ["IPTV", "iptv"],
      ["Canva", "canva"],
      ["ChatGPT", "chatgpt"],
    ];
    const normalizar = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const textos = tarjetas.map((t) => normalizar(t.dataset.titulo + " " + t.dataset.detalle));

    const filtros = CANDIDATOS.map(([nombre, termino]) => [
      nombre,
      termino,
      textos.filter((t) => t.includes(termino)).length,
    ])
      .filter(([, , cantidad]) => cantidad > 0 && cantidad < tarjetas.length)
      .sort((a, b) => b[2] - a[2])
      .slice(0, 8);

    const fila = document.createElement("div");
    fila.className = "filtros-rapidos";
    fila.setAttribute("role", "group");
    fila.setAttribute("aria-label", "Filtrar por plataforma");

    const chip = (texto, termino) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "filtro";
      b.textContent = texto;
      b.dataset.termino = termino;
      b.setAttribute("aria-pressed", "false");
      return b;
    };

    fila.appendChild(chip("Todos", ""));
    filtros.forEach(([nombre, termino]) => fila.appendChild(chip(nombre, termino)));
    if (document.querySelector(".btn-ordenar")) {
      const baratos = chip("Más baratos", "");
      baratos.dataset.especial = "baratos";
      fila.appendChild(baratos);
    }
    toolbar.appendChild(fila);

    const marcarFiltro = () => {
      const valor = normalizar(buscador.value.trim());
      fila.querySelectorAll(".filtro:not([data-especial])").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.termino === valor))
      );
    };

    fila.addEventListener("click", (e) => {
      const b = e.target.closest(".filtro");
      if (!b) return;
      if (b.dataset.especial === "baratos") {
        // Ordena cada grupo de menor a mayor precio
        document.querySelectorAll(".btn-ordenar").forEach((orden) => {
          if (orden.dataset.direccion === "asc") orden.click();
        });
        b.setAttribute("aria-pressed", "true");
        return;
      }
      buscador.value = b.dataset.termino;
      buscador.dispatchEvent(new Event("input"));
      marcarFiltro();
    });

    buscador.addEventListener("input", marcarFiltro);
    marcarFiltro();
  }

  // ---------- Enlace directo: bajar hasta la tarjeta y resaltarla ----------

  function irATarjeta() {
    const id = decodeURIComponent(location.hash.slice(1));
    const tarjeta = id && tarjetas.find((t) => t.dataset.id === id);
    if (!tarjeta) return;
    tarjeta.scrollIntoView({ block: "center" });
    tarjeta.classList.remove("card-resaltada");
    void tarjeta.offsetWidth;
    tarjeta.classList.add("card-resaltada");
    elegida = datosDe(tarjeta);
    dibujarBarra();
  }

  window.addEventListener("hashchange", irATarjeta);
  // Al recargar, que el navegador no devuelva la página a donde estaba
  if (location.hash && "scrollRestoration" in history) history.scrollRestoration = "manual";

  marcarTarjetas();
  dibujarBarra();
  // Espera a que terminen la animación de entrada y la carga de logos
  window.addEventListener("load", () => setTimeout(irATarjeta, 300));
})();
