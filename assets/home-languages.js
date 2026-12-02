async function initHomeLanguages() {
  const response = await fetch("assets/home-locales.json");
  if (!response.ok) throw new Error("Homepage translations could not be loaded.");
  const locales = await response.json();
  const picker = document.querySelector("#site-language");

  function preferredLanguage() {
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
    const languageName = picker.selectedOptions[0].textContent;
    const subject = encodeURIComponent(strings.demo + " – LioTil Document Automation");
    demo.href = "mailto:info@liotil.com?subject=" + subject
      + "&body=" + encodeURIComponent(strings.language + ": " + languageName + "\n\n");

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

    document.title = document.querySelector("main h1")?.textContent
      ?? ("LioTil – " + strings.tagline + " | " + strings.official);
  }

  renderLanguage(preferredLanguage());
  picker.closest("label").hidden = false;
  picker.addEventListener("change", () => {
    renderLanguage(picker.value);
    try {
      localStorage.setItem("liotil-home-language", picker.value);
    } catch {
      // Keep the selected language for the current page.
    }
  });
}

initHomeLanguages().catch(console.error);
