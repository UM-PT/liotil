(() => {
  'use strict';
  const normal = 'https://liotil.gumroad.com/l/multi-project-book';
  const discounted = normal + '/CHRISTMAS2026';
  const start = Date.parse('2026-12-17T13:32:00+01:00');
  const end = Date.parse('2026-12-31T23:59:00+01:00');
  const copy = {
    en: ['Christmas offer – 50% off', 'Until 31 December 2026, 23:59 CET'],
    de: ['Weihnachtsangebot – 50 % Rabatt', 'Bis 31.12.2026, 23:59 MEZ'],
    nl: ['Kerstaanbieding – 50% korting', 'Tot 31 december 2026, 23:59 CET'],
    fr: ['Offre de Noël – 50 % de réduction', 'Jusqu’au 31 décembre 2026 à 23 h 59 (HEC)'],
    ja: ['クリスマス特別価格 – 50%オフ', '2026年12月31日23:59（中央ヨーロッパ時間）まで'],
    ar: ['عرض عيد الميلاد – خصم 50٪', 'حتى 31 ديسمبر 2026، الساعة 23:59 بتوقيت وسط أوروبا'],
    es: ['Oferta de Navidad – 50 % de descuento', 'Hasta el 31 de diciembre de 2026, 23:59 CET'],
    ko: ['크리스마스 특별 할인 – 50% 할인', '2026년 12월 31일 23:59 (중앙유럽 표준시)까지'],
    'zh-TW': ['聖誕特惠 – 50% 折扣', '至 2026 年 12 月 31 日 23:59（中歐時間）']
  };
  const taxCopy = {
  "de": [
    "zzgl. MwSt.",
    "Gesamtpreis Deutschland: {price} inkl. 7 % MwSt.",
    "In anderen Ländern können die Steuern und der Gesamtpreis abweichen."
  ],
  "en": [
    "excl. VAT",
    "Total price in Germany: {price} incl. 7% VAT.",
    "Taxes and total prices may vary in other countries."
  ],
  "nl": [
    "excl. btw",
    "Totaalprijs in Duitsland: {price} incl. 7% btw.",
    "Belastingen en totaalprijzen kunnen in andere landen afwijken."
  ],
  "fr": [
    "hors TVA",
    "Prix total en Allemagne : {price} TTC (TVA de 7 %).",
    "Les taxes et le prix total peuvent varier dans les autres pays."
  ],
  "ja": [
    "税別",
    "ドイツでの合計金額：{price}（付加価値税7%込み）",
    "その他の国では税額と合計金額が異なる場合があります。"
  ],
  "ar": [
    "لا يشمل ضريبة القيمة المضافة",
    "السعر الإجمالي في ألمانيا: {price} شامل ضريبة القيمة المضافة بنسبة 7٪.",
    "قد تختلف الضرائب والسعر الإجمالي في البلدان الأخرى."
  ],
  "es": [
    "sin IVA",
    "Precio total en Alemania: {price} con IVA del 7 % incluido.",
    "Los impuestos y el precio total pueden variar en otros países."
  ],
  "ko": [
    "부가세 별도",
    "독일 총가격: {price} (부가가치세 7% 포함).",
    "다른 국가에서는 세금과 총가격이 달라질 수 있습니다."
  ],
  "zh-TW": [
    "未稅",
    "德國含稅總價：{price}（含 7% 加值稅）。",
    "其他國家的稅額與總價可能不同。"
  ]
};
  const panels = [...document.querySelectorAll('[data-liotil-christmas]')];
  const links = [...document.querySelectorAll('a[href="' + normal + '"]')];
  function update() {
    const now = Date.now();
    const active = now >= start && now < end;
    const lang = document.documentElement.lang;
    const labels = Object.hasOwn(copy, lang) ? copy[lang] : copy.en;
    const tax = Object.hasOwn(taxCopy, lang) ? taxCopy[lang] : taxCopy.en;
    const price = new Intl.NumberFormat(Object.hasOwn(copy, lang) ? lang : 'en', {style:'currency',currency:'EUR'});
    for (const panel of panels) {
      panel.querySelector('[data-christmas-title]').textContent = labels[0];
      panel.querySelector('[data-christmas-old]').textContent = price.format(19.90);
      panel.querySelector('[data-christmas-new]').textContent = price.format(9.95);
      panel.querySelector('[data-christmas-net-label]').textContent = tax[0];
      panel.querySelector('[data-christmas-total]').textContent = tax[1].replace('{price}', price.format(10.65));
      panel.querySelector('[data-christmas-tax-note]').textContent = tax[2];
      panel.querySelector('[data-christmas-until]').textContent = labels[1];
      panel.hidden = !active;
    }
    for (const link of links) link.href = active ? discounted : normal;
  }
  const customCopy = {
  "en": [
    "Your digital notebook, tailored to you.",
    "Custom linked PDF notebooks, planners and professional workbooks: your page layouts, navigation and workflows, designed for your E-Ink device or PDF app.",
    "Individual quote on request · no obligation",
    "Request a custom notebook",
    "Custom notebook inquiry"
  ],
  "de": [
    "Dein digitales Notizbuch. Nach Deinen Vorstellungen.",
    "Individuelle verlinkte PDF-Notizbücher, Planer und berufliche Arbeitsbücher: Deine Seitenvorlagen, Navigation und Arbeitsabläufe, abgestimmt auf Dein E-Ink-Gerät oder Deine PDF-App.",
    "Individuelles Angebot auf Anfrage · unverbindlich",
    "Unverbindlich anfragen",
    "Anfrage individuelles Notizbuch"
  ],
  "nl": [
    "Jouw digitale notitieboek, op maat.",
    "Digitale notitieboeken, planners en professionele werkboeken als PDF met links: jouw pagina-indeling, navigatie en werkprocessen, afgestemd op je E-Ink-apparaat of PDF-app.",
    "Offerte op aanvraag · vrijblijvend",
    "Vraag een notitieboek op maat aan",
    "Aanvraag notitieboek op maat"
  ],
  "fr": [
    "Votre carnet numérique, sur mesure.",
    "Carnets, agendas et cahiers professionnels en PDF avec liens : vos mises en page, votre navigation et vos méthodes de travail, adaptés à votre appareil E-Ink ou application PDF.",
    "Devis personnalisé sur demande · sans engagement",
    "Demander un carnet sur mesure",
    "Demande de carnet sur mesure"
  ],
  "ja": [
    "あなたに合わせたデジタルノート。",
    "リンク付きPDFのノート、手帳、業務用ワークブックを、ページ構成、ナビゲーション、作業手順に合わせて作成。E-Ink端末やPDFアプリに対応します。",
    "個別見積もり・購入義務なし",
    "オーダーメイドノートについて問い合わせる",
    "オーダーメイドノートのご相談"
  ],
  "ar": [
    "دفتر ملاحظات رقمي مصمم خصيصًا لك.",
    "دفاتر ومخططات ودفاتر عمل مهنية بصيغة PDF مترابطة، مع تصميم الصفحات والتنقل وسير العمل وفق احتياجاتك وجهاز الحبر الإلكتروني أو تطبيق PDF الخاص بك.",
    "عرض سعر مخصص عند الطلب دون التزام",
    "اطلب دفترًا مخصصًا",
    "استفسار عن دفتر مخصص"
  ],
  "es": [
    "Tu cuaderno digital, a tu medida.",
    "Cuadernos, agendas y libros de trabajo profesionales en PDF con enlaces: diseños de página, navegación y flujos de trabajo adaptados a tu dispositivo E-Ink o aplicación PDF.",
    "Presupuesto personalizado bajo petición · sin compromiso",
    "Solicitar un cuaderno a medida",
    "Consulta sobre cuaderno personalizado"
  ],
  "ko": [
    "나에게 맞춘 디지털 노트.",
    "링크가 있는 PDF 노트, 플래너 및 업무용 워크북을 원하는 페이지 구성, 탐색 방식, 작업 흐름에 맞춰 제작합니다. E-Ink 기기 또는 PDF 앱에 맞게 설계합니다.",
    "맞춤 견적 문의 · 구매 의무 없음",
    "맞춤 노트 문의하기",
    "맞춤 노트 문의"
  ],
  "zh-TW": [
    "專為你打造的數位筆記本。",
    "客製化含連結的 PDF 筆記本、規劃手冊與專業工作簿：依照你的頁面配置、導覽與工作流程設計，配合電子紙裝置或 PDF 應用程式。",
    "可索取個別報價 · 無購買義務",
    "洽詢客製化筆記本",
    "客製化筆記本詢問"
  ]
};
  const customPanels = [...document.querySelectorAll('[data-liotil-custom]')];
  function updateCustom() {
    const lang = document.documentElement.lang;
    const labels = Object.hasOwn(customCopy, lang) ? customCopy[lang] : customCopy.en;
    for (const panel of customPanels) {
      panel.querySelector('[data-custom-title]').textContent = labels[0];
      panel.querySelector('[data-custom-description]').textContent = labels[1];
      panel.querySelector('[data-custom-note]').textContent = labels[2];
      const link = panel.querySelector('[data-custom-link]');
      link.textContent = labels[3];
      link.href = 'mailto:info@liotil.com?subject=' + encodeURIComponent('LioTil Custom Editions – ' + labels[4]);
    }
  }
  document.addEventListener('liotil-language-change', updateCustom);
  updateCustom();
  document.addEventListener('liotil-language-change', update);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', update);
  window.addEventListener('focus', update);
  for (const link of links) link.addEventListener('click', update, {capture:true});
  update();
  window.setInterval(update, 1000);
})();
