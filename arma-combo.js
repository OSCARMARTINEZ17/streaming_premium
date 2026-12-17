// =====================================================================
//  ARMA TU COMBO — el cliente marca plataformas y ve el mejor combo
//  (usa los combos y precios de precios.js; no hay que editar nada aquí)
// =====================================================================

(function () {
  const opciones = document.getElementById("armar-opciones");
  const resultado = document.getElementById("armar-resultado");
  if (!opciones || !resultado || !window.CatalogoUtil) return;

  const { precioDe, formatoPesos, individuales, imagenLogo, crear } = window.CatalogoUtil;
  const WHATSAPP = "573224717356";

  // Todos los combos de todas las páginas, con la página donde están
  const combos = Object.entries(CATALOGO)
    .filter(([categoria]) => categoria.startsWith("combos-"))
    .flatMap(([categoria, grupos]) =>
      grupos.flatMap((grupo) => grupo.productos.map((combo) => ({ ...combo, categoria })))
    );

  const precioSuelta = (clave) => individuales[PLATAFORMAS[clave]?.pantalla] || 0;
  const nombres = (apps) => apps.map((clave) => PLATAFORMAS[clave]?.nombre || clave);

  // ---- Botones de plataformas ----
  Object.entries(PLATAFORMAS).forEach(([clave, plataforma]) => {
    const etiqueta = crear("label", "armar-opcion");
    etiqueta.style.setProperty("--app", plataforma.color);

    const casilla = crear("input");
    casilla.type = "checkbox";
    casilla.value = clave;
    etiqueta.appendChild(casilla);

    const img = imagenLogo(plataforma.nombre, () => etiqueta.classList.add("con-logo"));
    if (img) etiqueta.appendChild(img);

    etiqueta.appendChild(crear("span", "", plataforma.nombre));
    opciones.appendChild(etiqueta);
  });

  opciones.addEventListener("change", mostrar);
  mostrar();

  // ---- Resultado ----
  function mostrar() {
    const elegidas = Array.from(opciones.querySelectorAll("input:checked")).map((c) => c.value);
    resultado.replaceChildren();

    if (elegidas.length === 0) {
      resultado.appendChild(crear("p", "armar-ayuda", "Marca al menos dos plataformas para ver tu combo."));
      return;
    }

    const sueltas = elegidas.reduce((total, clave) => total + precioSuelta(clave), 0);
    const contieneTodas = (combo) => elegidas.every((clave) => combo.apps.includes(clave));

    const exacto = combos.find(
      (combo) => combo.apps.length === elegidas.length && contieneTodas(combo)
    );

    if (exacto) {
      resultado.appendChild(crear("h3", "armar-titulo-resultado", "Tu combo"));
      const cards = crear("div", "cards armar-cards");
      cards.appendChild(tarjeta(exacto, sueltas, true));
      resultado.appendChild(cards);
    } else if (elegidas.length === 1) {
      resultado.appendChild(
        crear(
          "p",
          "armar-ayuda",
          nombres(elegidas)[0] + " sola cuesta " + formatoPesos(sueltas) +
            ". Agrega otra plataforma y ahorra con un combo:"
        )
      );
    } else {
      resultado.appendChild(
        crear(
          "p",
          "armar-ayuda",
          "Ese combo exacto no lo tenemos, pero estos incluyen todo lo que elegiste" +
            " (por separado te costaría " + formatoPesos(sueltas) + "):"
        )
      );
    }

    // Sugerencias: los combos más baratos que traen todo lo elegido (y algo más)
    if (!exacto) {
      const sugeridos = combos
        .filter((combo) => combo.apps.length > elegidas.length && contieneTodas(combo))
        .sort((a, b) => precioDe(a) - precioDe(b))
        .slice(0, 3);

      if (sugeridos.length === 0) {
        resultado.replaceChildren(
          crear(
            "p",
            "armar-ayuda",
            "Todavía no tenemos un combo con " + nombres(elegidas).join(" + ") +
              " (por separado te costaría " + formatoPesos(sueltas) +
              "). Escríbenos por WhatsApp y te armamos una opción a tu medida."
          )
        );
        resultado.appendChild(botonWhatsapp("Hola 👋 Quiero un combo con: " + nombres(elegidas).join(" + ")));
        return;
      }

      const cards = crear("div", "cards armar-cards");
      sugeridos.forEach((combo) => {
        const totalSueltas = combo.apps.reduce((t, clave) => t + precioSuelta(clave), 0);
        cards.appendChild(tarjeta(combo, totalSueltas, false));
      });
      resultado.appendChild(cards);
    }
  }

  function tarjeta(combo, sueltas, destacado) {
    const precio = precioDe(combo);
    const card = crear("div", destacado ? "card card-destacada" : "card");
    if (destacado) card.appendChild(crear("span", "mas-vendido", "Tu elección"));

    card.appendChild(crear("h3", "", "Combo #" + combo.n));

    const lista = crear("p", "apps");
    combo.apps.forEach((clave, i) => {
      const plataforma = PLATAFORMAS[clave];
      if (i > 0) lista.appendChild(document.createTextNode(" + "));
      const chip = crear("b", "app");
      chip.style.setProperty("--app", plataforma.color);
      const img = imagenLogo(plataforma.nombre, () => chip.classList.add("con-logo"));
      if (img) chip.appendChild(img);
      chip.appendChild(document.createTextNode(plataforma.nombre));
      lista.appendChild(chip);
    });
    card.appendChild(lista);

    card.appendChild(crear("span", "precio", formatoPesos(precio)));
    if (sueltas > precio) {
      card.appendChild(
        crear("small", "ahorro", "Ahorras " + formatoPesos(sueltas - precio) + " vs. comprarlas por separado")
      );
    }

    card.appendChild(
      botonWhatsapp(
        "Hola 👋\n\nEstoy interesado en:\n\n📺 Combo #" + combo.n +
          "\n📝 " + nombres(combo.apps).join(" + ") +
          "\n💰 " + formatoPesos(precio) +
          "\n\n¿Me puedes brindar más información?"
      )
    );
    return card;
  }

  function botonWhatsapp(mensaje) {
    const enlace = crear("a", "btn-comprar btn-armar");
    enlace.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensaje);
    enlace.target = "_blank";
    enlace.rel = "noopener";
    enlace.innerHTML = '<i aria-hidden="true" class="fab fa-whatsapp"></i> Comprar Ahora';
    return enlace;
  }
})();
