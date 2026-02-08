(function () {
  const LANG_KEY = "mg-lang";
  const defaultLang = "es";
  let currentLang = (typeof localStorage !== "undefined" && localStorage.getItem(LANG_KEY)) || defaultLang;
  if (!I18N[currentLang]) currentLang = defaultLang;

  if (typeof MED_MG_TRANS !== "undefined" && typeof MEDICAMENTOS_MG !== "undefined") {
    MEDICAMENTOS_MG.forEach(function (med) {
      var tr = MED_MG_TRANS[med.id];
      if (tr && tr.nombre) {
        med.nombre = { es: med.nombre, ca: tr.nombre.ca, en: tr.nombre.en };
        med.categoria = { es: med.categoria, ca: tr.categoria.ca, en: tr.categoria.en };
        med.usoNormal = { es: med.usoNormal, ca: tr.usoNormal.ca, en: tr.usoNormal.en };
        med.descripcion = { es: med.descripcion, ca: tr.descripcion.ca, en: tr.descripcion.en };
        med.sustitutos = { es: med.sustitutos, ca: tr.sustitutos.ca, en: tr.sustitutos.en };
      }
    });
  }
  if (typeof MED_SEGUROS_TRANS !== "undefined" && typeof MEDICAMENTOS_SEGUROS !== "undefined") {
    MEDICAMENTOS_SEGUROS.forEach(function (grupo, i) {
      var tr = MED_SEGUROS_TRANS[i];
      if (tr && tr.categoria) {
        grupo.categoria = { es: grupo.categoria, ca: tr.categoria.ca, en: tr.categoria.en };
        grupo.notas = { es: grupo.notas, ca: tr.notas.ca, en: tr.notas.en };
      }
    });
  }

  function t(key, params) {
    const lang = I18N[currentLang] || I18N.es;
    let str = lang[key] != null ? lang[key] : (I18N.es[key] != null ? I18N.es[key] : key);
    if (params && typeof str === "string") {
      Object.keys(params).forEach(function (k) {
        str = str.replace(new RegExp("\\{" + k + "\\}", "g"), params[k]);
      });
    }
    return str;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    if (document.title !== undefined) document.title = t("doc_title");

    var byId = document.getElementById.bind(document);
    var el;
    if ((el = byId("i18n-header-title"))) el.textContent = t("header_title");
    if ((el = byId("i18n-header-subtitle"))) el.textContent = t("header_subtitle");
    if ((el = byId("i18n-aviso-legal"))) el.innerHTML = t("aviso_legal");
    if ((el = byId("i18n-disclaimer-medical-device"))) el.textContent = t("disclaimer_medical_device");
    if ((el = byId("i18n-memoria-title"))) el.textContent = t("memoria_title");
    if ((el = byId("i18n-memoria-p1"))) el.innerHTML = t("memoria_p1");
    if ((el = byId("i18n-memoria-p2"))) el.innerHTML = t("memoria_p2");
    if ((el = byId("i18n-memoria-p3"))) el.innerHTML = t("memoria_p3");
    if ((el = byId("i18n-autor"))) el.innerHTML = t("autor");
    if ((el = byId("i18n-consejos-title"))) el.textContent = t("consejos_title");
    [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (i) {
      var node = document.querySelector(".consejos-lista li[data-i18n=\"consejos_li" + i + "\"]");
      if (node) node.textContent = t("consejos_li" + i);
    });
    if ((el = byId("busqueda"))) el.placeholder = t("search_placeholder");
    if ((el = byId("i18n-filter-riesgo"))) el.textContent = t("filter_riesgo");
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (key && node.id !== "busqueda") node.textContent = t(key);
    });
    if ((el = byId("i18n-disclaimer-meds"))) el.innerHTML = t("disclaimer_meds");
    if ((el = byId("sin-resultados"))) el.textContent = t("sin_resultados");
    if ((el = byId("i18n-seguros-title"))) el.textContent = t("seguros_title");
    if ((el = byId("i18n-seguros-intro"))) el.innerHTML = t("seguros_intro");
    if ((el = byId("i18n-footer-p1"))) el.innerHTML = t("footer_p1");
    if ((el = byId("i18n-footer-p2"))) el.textContent = t("footer_p2");
    if ((el = byId("i18n-privacy-link"))) {
      el.href = (typeof PRIVACY_POLICY_URL !== "undefined" ? PRIVACY_POLICY_URL : "#");
      el.textContent = t("privacy_policy_link");
    }

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
    });
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = this.getAttribute("data-lang");
      if (I18N[lang]) {
        currentLang = lang;
        if (typeof localStorage !== "undefined") localStorage.setItem(LANG_KEY, lang);
        applyTranslations();
        actualizarLista();
        renderListaSeguros();
      }
    });
  });

  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  const inputBusqueda = document.getElementById("busqueda");
  const filtros = document.querySelectorAll(".filter-btn");
  const lista = document.getElementById("lista-medicamentos");
  const contador = document.getElementById("contador");
  const sinResultados = document.getElementById("sin-resultados");

  let nivelActivo = "";

  function mostrarPanel(id) {
    tabPanels.forEach(function (panel) {
      var isActive = panel.id === "panel-" + id;
      panel.classList.toggle("active", isActive);
      panel.hidden = !isActive;
    });
    tabBtns.forEach(function (btn) {
      var isActive = btn.getAttribute("data-tab") === id;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive);
    });
  }

  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      mostrarPanel(this.getAttribute("data-tab"));
    });
  });

  function nivelLabel(nivel) {
    if (nivel === "evitar") return t("nivel_evitar");
    if (nivel === "precaucion") return t("nivel_precaucion");
    if (nivel === "vigilar") return t("nivel_vigilar");
    return nivel;
  }

  function getMedLang(med, field) {
    var v = med[field];
    if (typeof v === "string") return v;
    if (v && typeof v === "object" && !Array.isArray(v)) return v[currentLang] || v.es || "";
    return "";
  }

  function getMedSustitutos(med) {
    var v = med.sustitutos;
    if (!v) return [];
    if (Array.isArray(v)) return v;
    if (v && typeof v === "object") return v[currentLang] || v.es || [];
    return [];
  }

  function getSeguroLang(grupo, field) {
    var v = grupo[field];
    if (typeof v === "string") return v;
    if (v && typeof v === "object") return v[currentLang] || v.es || "";
    return "";
  }

  function normalizar(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function textoIncluye(texto, busqueda) {
    return normalizar(texto).includes(normalizar(busqueda));
  }

  function medicamentoCoincide(med, texto, nivel) {
    var cumpleNivel = !nivel || med.nivelRiesgo === nivel;
    if (!cumpleNivel) return false;
    if (!texto || texto.trim() === "") return true;
    var q = texto.trim();
    var nombre = getMedLang(med, "nombre");
    var categoria = getMedLang(med, "categoria");
    var descripcion = getMedLang(med, "descripcion");
    var usoNormal = getMedLang(med, "usoNormal");
    var sustitutosArr = getMedSustitutos(med);
    if (textoIncluye(nombre, q)) return true;
    if (med.nombresAlternativos && med.nombresAlternativos.some(function (n) { return textoIncluye(n, q); })) return true;
    if (textoIncluye(categoria, q)) return true;
    if (textoIncluye(descripcion, q)) return true;
    if (textoIncluye(usoNormal, q)) return true;
    if (sustitutosArr.some(function (s) { return textoIncluye(s, q); })) return true;
    return false;
  }

  function escapeHtml(text) {
    var div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function renderMedicamento(med) {
    var li = document.createElement("li");
    li.className = "medicamento-card";
    var nivelLabelText = nivelLabel(med.nivelRiesgo);
    var nombre = getMedLang(med, "nombre");
    var categoria = getMedLang(med, "categoria");
    var usoNormalStr = getMedLang(med, "usoNormal");
    var descripcionStr = getMedLang(med, "descripcion");
    var sustitutosArr = getMedSustitutos(med);
    var alternativos = med.nombresAlternativos && med.nombresAlternativos.length
      ? med.nombresAlternativos.join(", ")
      : "";
    var usoNormal = usoNormalStr
      ? "<p class=\"medicamento-uso\"><strong>" + t("medicamento_uso_habitual") + "</strong> " + escapeHtml(usoNormalStr) + "</p>"
      : "";
    var sustitutos = sustitutosArr.length
      ? "<p class=\"medicamento-sustitutos\"><strong>" + t("medicamento_sustitutos") + "</strong> " + escapeHtml(sustitutosArr.join("; ")) + "</p>"
      : "";
    var altLabel = alternativos
      ? "<p class=\"medicamento-alternativos\"><strong>" + t("medicamento_nombres_comerciales") + ":</strong> " + escapeHtml(alternativos) + "</p>"
      : "";
    li.innerHTML =
      "<div class=\"medicamento-header\">" +
        "<h2 class=\"medicamento-nombre\">" + escapeHtml(nombre) + "</h2>" +
        "<span class=\"badge " + med.nivelRiesgo + "\">" + nivelLabelText + "</span>" +
        "<span class=\"medicamento-categoria\">" + escapeHtml(categoria) + "</span>" +
      "</div>" +
      altLabel +
      usoNormal +
      sustitutos +
      "<p class=\"medicamento-descripcion\">" + escapeHtml(descripcionStr) + "</p>";
    return li;
  }

  function actualizarLista() {
    var texto = inputBusqueda.value;
    var filtrados = MEDICAMENTOS_MG.filter(function (m) { return medicamentoCoincide(m, texto, nivelActivo); });

    lista.innerHTML = "";
    sinResultados.classList.add("hidden");

    if (filtrados.length === 0) {
      sinResultados.classList.remove("hidden");
      sinResultados.textContent = t("sin_resultados");
      contador.textContent = "";
      return;
    }

    contador.textContent = filtrados.length === 1
      ? t("contador_1")
      : t("contador_n", { n: filtrados.length });

    filtrados.forEach(function (med) { lista.appendChild(renderMedicamento(med)); });
  }

  inputBusqueda.addEventListener("input", actualizarLista);
  inputBusqueda.addEventListener("search", actualizarLista);

  filtros.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filtros.forEach(function (b) { b.classList.remove("active"); });
      this.classList.add("active");
      nivelActivo = this.getAttribute("data-nivel") || "";
      actualizarLista();
    });
  });

  function renderListaSeguros() {
    var container = document.getElementById("lista-seguros");
    if (!container || typeof MEDICAMENTOS_SEGUROS === "undefined") return;
    container.innerHTML = "";
    MEDICAMENTOS_SEGUROS.forEach(function (grupo) {
      var card = document.createElement("div");
      card.className = "seguro-card";
      var categoriaStr = getSeguroLang(grupo, "categoria");
      var notasStr = getSeguroLang(grupo, "notas");
      var nombresStr = Array.isArray(grupo.nombres) ? grupo.nombres.join(", ") : (grupo.nombres || "");
      card.innerHTML =
        "<p class=\"seguro-categoria\">" + escapeHtml(categoriaStr) + "</p>" +
        "<p class=\"seguro-nombres\">" + escapeHtml(nombresStr) + "</p>" +
        "<p class=\"seguro-notas\">" + escapeHtml(notasStr) + "</p>";
      container.appendChild(card);
    });
  }

  applyTranslations();
  actualizarLista();
  renderListaSeguros();
})();
