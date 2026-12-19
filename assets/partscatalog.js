"use strict";
const parts = [
  ["pcAxle", "PC-01", "Ø 12 × 110 mm"],
  ["pcRoller", "PC-02", "Ø 80 × 50 mm"],
  ["pcCap", "PC-03", "Ø 26 × 10 mm"]
];

function illustration(view, selected, labels) {
  const shape = (x, length, radius, metal) => {
    const rx = radius * .43;
    return `<path fill="url(#${metal})" d="M${x} ${-radius} h${length} a${rx} ${radius} 0 0 1 0 ${2*radius} h${-length} a${rx} ${radius} 0 0 1 0 ${-2*radius}"/>
      <ellipse cx="${x+length}" rx="${rx}" ry="${radius}" fill="url(#face)"/>`;
  };
  const geometry = [
    shape(0,198,11,"steel")+shape(-8,8,24,"steel"),
    shape(0,90,72,"blue")+'<ellipse cx="90" rx="26" ry="61" fill="#204766"/>'+shape(90,4,30,"steel")+'<ellipse cx="94" rx="5" ry="11" fill="#112639"/>',
    shape(0,18,24,"steel")
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 200">
    <defs>${[["steel","#70869c","#f6fcff","#415872"],["blue","#204761","#629bbb","#102841"],["face","#f4faff","#b6cadd","#708ba4"]].map(([id,a,b,c]) =>
      `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".24" stop-color="${b}"/><stop offset=".88" stop-color="${c}"/><stop offset="1" stop-color="${a}"/></linearGradient>`).join("")}</defs>
    <path d="M20 115H460" stroke="#7193ac" stroke-dasharray="6 4"/>
    ${[0,1,2].map(i => {
      if (view === 2 && i !== selected) return "";
      const x = [[138,223,321],[30,276,425],[141,195,231]][view][i];
      const pin = x + [24,42,10][i];
      return `<g ${labels ? `role="button" tabindex="0" aria-label="${labels[i]}" data-part="${i}"` : ""} stroke="#244562">
        <g transform="translate(${x} 115)">${geometry[i]}</g>
        <path d="M${pin} 33V${110-[11,72,24][i]}"/>
        <circle cx="${pin}" cy="20" r="14" fill="${selected===i ? "#b55209" : "#23475f"}"/>
        <text x="${pin}" y="26" font-family="sans-serif" text-anchor="middle" fill="white" stroke="none" font-size="17">${i+1}</text></g>`;
    }).join("")}</svg>`;
}

function catalog() {
  const get = id => document.getElementById(id);
  const inquiry = new Set();
  let selected = 1, view = 1;
  const strings = () => liotilHomeLocales[document.documentElement.lang];
  function render() {
    const t = strings();
    const names = parts.map(([key,id],i) => (i+1)+" · "+t[key]+" · "+id);
    [...get("views").children].forEach((button,i) => {
      button.setAttribute("aria-pressed", i === view);
      button.style.background = i === view ? "#142b3e" : "#496c87";
      button.onclick = () => { view = i; render(); };
    });
    get("drawing").innerHTML = illustration(view,selected,names);
    get("drawing").querySelectorAll("[data-part]").forEach(node => {
      node.onclick = () => { selected = Number(node.dataset.part); render(); };
      node.onkeydown = e => {
        if (["Enter"," "].includes(e.key)) {
          e.preventDefault();
          node.onclick();
          get("drawing").querySelector('[data-part="'+selected+'"]').focus();
        }
      };
    });
    const list = get("records");
    list.replaceChildren();
    names.forEach((name,i) => {
      if (!name.toLowerCase().includes(get("query").value.trim().toLowerCase())) return;
      const button = document.createElement("button");
      button.textContent = name;
      button.setAttribute("aria-pressed",selected === i);
      button.onclick = () => { selected = i; render(); list.querySelector('[aria-pressed=true]').focus(); };
      list.append(button);
    });
    if (!list.childElementCount) list.textContent = t.pcEmpty;
    get("info").textContent = names[selected]+" · "+parts[selected][2];
    get("toggle").textContent = inquiry.has(selected) ? t.pcRemove : t.pcAdd;
    get("request").replaceChildren(...Array.from(inquiry,i => {
      const row = document.createElement("li");
      row.textContent = names[i];
      return row;
    }));
    get("csv").disabled = !inquiry.size;
  }
  get("query").oninput = render;
  get("toggle").onclick = () => {
    if (inquiry.has(selected)) inquiry.delete(selected);
    else inquiry.add(selected);
    render();
  };
  get("csv").onclick = () => {
    const rows = Array.from(inquiry,i => [i+1,parts[i][1],strings()[parts[i][0]],parts[i][2]].join(","));
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(["\uFEFFPos,ID,Part,Size\r\n"+rows.join("\r\n")],{type:"text/csv;charset=utf-8"}));
    link.download = "LioTil-PartsCatalog.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href),10000);
  };
  document.addEventListener("liotil-language-change",render);
  render();
}
if (typeof document !== "undefined") catalog();
