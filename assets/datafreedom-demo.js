// The website demo works only with these invented records.
const sampleCustomers = [
  { id: "DF-01", name: "Fjord-17" },
  { id: "DF-02", name: "Komet-42" },
  { id: "DF-03", name: "Mosaik-08" },
];
const sampleEvents = [
  { customer: "DF-01", date: "2026-11-02", type: "datafreedomNote", message: "datafreedomExampleOne" },
  { customer: "DF-01", date: "2026-11-08", type: "datafreedomDocuments", message: "datafreedomExampleTwo", document: true },
  { customer: "DF-02", date: "2026-11-16", type: "datafreedomNote", message: "datafreedomExampleThree" },
  { customer: "DF-03", date: "2026-11-18", type: "datafreedomNote", message: "datafreedomExampleOne" },
  { customer: "DF-99", date: "2026-11-19", type: "datafreedomNote", message: "datafreedomExampleMissing" },
];

const search = document.querySelector("#demo-search");
const customers = document.querySelector("#demo-customers");
const customerName = document.querySelector("#demo-customer-name");
const eventList = document.querySelector("#demo-events");
const checkResult = document.querySelector("#demo-result");
let locale;
let strings;
let selected = sampleCustomers[0];
let checked = false;

function node(doc, tag, text) {
  const element = doc.createElement(tag);
  element.textContent = text;
  return element;
}

function eventsFor(customer) {
  return sampleEvents.filter(event => event.customer === customer.id);
}

function dateLabel(date) {
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" })
    .format(new Date(date + "T00:00:00Z"));
}

function eventLabel(event) {
  return dateLabel(event.date) + " · " + strings[event.type];
}

function documentText() {
  return strings.datafreedomDemo + " · LioTil DataFreedom\n"
    + "Fjord-17 · DF-01\n\n" + strings.datafreedomExampleTwo + "\n";
}

function download(content, type, filename) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function showHistory() {
  customerName.textContent = selected ? selected.name + " · " + selected.id : "";
  eventList.replaceChildren();
  if (!selected) return;
  for (const event of eventsFor(selected)) {
    const item = node(document, "li", "");
    item.append(node(document, "strong", eventLabel(event)), node(document, "p", strings[event.message]));
    if (event.document) {
      const action = node(document, "button", strings.datafreedomDownload);
      action.type = "button";
      action.className = "primary";
      action.addEventListener("click", () => download(documentText(), "text/plain;charset=utf-8", "datafreedom-sample.txt"));
      item.append(action);
    }
    eventList.append(item);
  }
}

function showCustomers() {
  const query = search.value.trim().toLocaleLowerCase(locale);
  const matching = sampleCustomers.filter(customer => {
    const descriptions = eventsFor(customer).map(event => eventLabel(event) + " " + strings[event.message]);
    return [customer.name, customer.id, ...descriptions].join(" ").toLocaleLowerCase(locale).includes(query);
  });
  if (!matching.includes(selected)) selected = matching[0];
  customers.replaceChildren();
  for (const customer of matching) {
    const button = node(document, "button", customer.name + " · " + customer.id);
    button.type = "button";
    button.setAttribute("aria-pressed", customer === selected);
    button.addEventListener("click", () => {
      selected = customer;
      for (const other of customers.querySelectorAll("button")) {
        other.setAttribute("aria-pressed", other === button);
      }
      showHistory();
    });
    customers.append(button);
  }
  if (!selected) customers.append(node(document, "p", strings.datafreedomNoResults));
  showHistory();
}

function audit() {
  const ids = new Set(sampleCustomers.map(customer => customer.id));
  return sampleEvents.filter(event => !ids.has(event.customer))
    .map(event => strings.datafreedomExampleMissing + " (" + event.customer + ")");
}

function exportArchive() {
  const archive = document.implementation.createHTMLDocument("LioTil DataFreedom · " + strings.datafreedomOffline);
  archive.documentElement.lang = locale;
  archive.documentElement.dir = document.documentElement.dir;
  const charset = archive.createElement("meta");
  charset.setAttribute("charset", "utf-8");
  const viewport = archive.createElement("meta");
  viewport.name = "viewport";
  viewport.content = "width=device-width, initial-scale=1";
  const policy = archive.createElement("meta");
  policy.httpEquiv = "Content-Security-Policy";
  policy.content = "default-src 'none'; style-src 'unsafe-inline'";
  archive.head.prepend(charset, viewport, policy);
  archive.head.append(node(archive, "style", "body{font:1rem/1.6 system-ui;color:#17283a;background:#edf3f9;max-width:48rem;margin:auto;padding:1.2rem}section{border-top:1px solid #aebfce;padding:1rem 0}pre{white-space:pre-wrap}"));
  const main = archive.createElement("main");
  archive.body.append(main);
  main.append(node(archive, "h1", "LioTil DataFreedom"), node(archive, "p", strings.datafreedomDemoText));
  for (const customer of sampleCustomers) {
    const section = archive.createElement("section");
    section.append(node(archive, "h2", customer.name + " · " + customer.id));
    for (const event of eventsFor(customer)) {
      section.append(node(archive, "h3", eventLabel(event)), node(archive, "p", strings[event.message]));
      if (event.document) section.append(node(archive, "pre", documentText()));
    }
    main.append(section);
  }
  main.append(node(archive, "h2", strings.datafreedomIntegrity), node(archive, "p", audit().join(" · ")));
  download("<!doctype html>\n" + archive.documentElement.outerHTML, "text/html;charset=utf-8", "datafreedom-sample-archive.html");
}

document.addEventListener("liotil-language-change", ({ detail }) => {
  ({ code: locale, strings } = detail);
  showCustomers();
  if (checked) checkResult.textContent = audit().join(" · ");
});
search.addEventListener("input", () => { if (strings) showCustomers(); });
document.querySelector("#demo-check").addEventListener("click", () => {
  if (!strings) return;
  checked = true;
  checkResult.textContent = audit().join(" · ");
});
document.querySelector("#demo-export").addEventListener("click", () => { if (strings) exportArchive(); });
