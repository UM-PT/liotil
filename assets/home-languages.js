function initHomeLanguages() {
  const locales = liotilHomeLocales;
  const picker = document.querySelector("#site-language");
  const languageLinks = document.querySelectorAll("[data-keep-language]");

  function withLanguage(url, code) {
    if (url.protocol === "file:") {
      url.hash = new URLSearchParams({ lang: code });
    } else {
      url.searchParams.set("lang", code);
    }
    return url.href;
  }

  function preferredLanguage() {
    const parameters = location.protocol === "file:" ? location.hash.slice(1) : location.search;
    const requested = new URLSearchParams(parameters).get("lang");
    if (Object.hasOwn(locales, requested)) return requested;

    let saved;
    try {
      saved = localStorage.getItem("liotil-home-language");
    } catch {
      // The selector still works when browser storage is unavailable.
    }
    if (Object.hasOwn(locales, saved)) return saved;

    for (const tag of navigator.languages) {
      const language = tag.split("-")[0].toLowerCase();
      if (language === "zh") return "zh-TW";
      if (Object.hasOwn(locales, language)) return language;
    }
    return "en";
  }

  function renderLanguage(code) {
    const strings = locales[code];
    document.documentElement.lang = code;
    document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
    picker.value = code;
    const preview = document.querySelector("#automation-workspace");
    if (preview) {
      const suffix = code === "en" ? "" : "-" + code;
      const source = "assets/document-automation-workspace" + suffix + ".html";
      if (preview.getAttribute("src") !== source) preview.setAttribute("src", source);
      preview.title = strings.workspaceLook;
    }
    const demo = document.querySelector("[data-text=demo]");
    if (demo) {
      const languageName = picker.selectedOptions[0].textContent;
      const subject = encodeURIComponent(strings.demo + " – LioTil Document Automation");
      demo.href = "mailto:info@liotil.com?subject=" + subject
        + "&body=" + encodeURIComponent(strings.language + ": " + languageName + "\n\n");
    }

    for (const element of document.querySelectorAll("[data-text], [data-en], [data-de]")) {
      let label = strings[element.dataset.text] ?? element.dataset.originalLabel ?? element.textContent.trim();
      element.dataset.originalLabel ??= label;
      if (element.dataset.en || element.dataset.de) {
        const destination = element.dataset[code] ? code : element.dataset.en ? "en" : "de";
        element.href = element.dataset[destination];
        element.hreflang = destination;
        if (destination !== code) {
          const note = destination === "en" ? strings.inEnglish : strings.inGerman;
          label += " (" + note + ")";
        }
      }
      element.textContent = label;
    }

    for (const link of languageLinks) {
      link.href = withLanguage(new URL(link.href), code);
    }

    document.title = document.querySelector("main h1")?.textContent
      ?? ("LioTil – " + strings.tagline + " | " + strings.official);
    document.dispatchEvent(new CustomEvent("liotil-language-change", { detail: { code, strings } }));
  }

  renderLanguage(preferredLanguage());
  picker.addEventListener("change", () => {
    renderLanguage(picker.value);
    try {
      localStorage.setItem("liotil-home-language", picker.value);
    } catch {
      // Keep the selected language for the current page.
    }
    if (location.protocol === "file:" || new URLSearchParams(location.search).has("lang")) {
      history.replaceState(history.state, "", withLanguage(new URL(location.href), picker.value));
    }
  });
}

initHomeLanguages();
