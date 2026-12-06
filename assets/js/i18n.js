// English source HTML is the fallback. Preserve text nodes, links and event handlers.
(() => {
  "use strict";
  const messages = {
  "hero.headline": "Profesional Strategi, Pengurusan Projek & Pasaran Modal",
  "hero.intro": "Eksekutif Kanan, Pejabat Pengurusan Projek di Suruhanjaya Sekuriti Malaysia. Latar belakang saya merangkumi strategi, dasar, perbankan dan kewangan, dengan tumpuan pada pasaran modal.",
  "location": "Puchong, Selangor, Malaysia",
  "hero.explore": "Terokai Pengalaman Saya",
  "hero.contact": "Hubungi",
  "focus.title": "Tumpuan profesional",
  "focus.0": "PMO",
  "focus.1": "Strategi",
  "focus.2": "Tadbir Urus",
  "focus.3": "Dasar",
  "focus.4": "Kewangan",
  "focus.5": "Pasaran Modal",
  "about.panel": "Daripada perkhidmatan kewangan kepada pelaksanaan strategik",
  "about.body": "Saya ialah graduan kewangan Multimedia University dan graduan InvestED Leadership Programme. Pengalaman saya merangkumi pengurusan kekayaan, perbankan pelaburan dan peranan dengan tanggungjawab yang semakin meningkat di Suruhanjaya Sekuriti Malaysia.",
  "about.current": "Di Pejabat Pengurusan Projek, saya mengusahakan inisiatif strategik, tadbir urus projek, penyelidikan dasar, belanjawan dan penyelarasan pihak berkepentingan.",
  "about.title": "Tentang Saya",
  "about.intro": "Asas kewangan. Kerjaya dalam strategi, dasar dan penyelarasan projek.",
  "employer.0": "Suruhanjaya Sekuriti Malaysia",
  "experience.senior.period": "Mac 2026 – Kini",
  "experience.senior.title": "Eksekutif Kanan, Pejabat Pengurusan Projek",
  "experience.senior.0": "Menerajui inisiatif strategik dan pelaksanaan dasar berkaitan Pelan Induk Pasaran Modal, dasar AI dan projek berkaitan teknologi.",
  "experience.senior.1": "Mengurus belanjawan projek, tadbir urus, libat urus pihak berkepentingan dan penyelarasan rentas fungsi.",
  "experience.senior.2": "Menyediakan kertas strategik, cadangan dasar, ringkasan eksekutif dan laporan pengurusan.",
  "experience.senior.3": "Menjalankan penyelidikan dan penandaarasan rangka kerja dasar global, teknologi baharu dan perkembangan pasaran modal.",
  "experience.executive.period": "Mac 2025 – Februari 2026",
  "experience.executive.title": "Eksekutif, Pejabat Pengarah Eksekutif, Strategi & Dasar",
  "experience.executive.0": "Menyelaras program strategik mengikut garis masa, keperluan tadbir urus dan objektif organisasi.",
  "experience.executive.1": "Memudah cara penandatanganan MoU antara Suruhanjaya Sekuriti Malaysia dengan Kraftangan Malaysia bagi Batik Lestari.",
  "experience.executive.2": "Mengurus belanjawan program bagi dua inisiatif strategik dengan kebertanggungjawaban perbelanjaan.",
  "experience.executive.3": "Menyediakan kertas pengurusan, pembentangan, dokumentasi projek dan laporan kemajuan; menjalankan penyelidikan dan analisis sokongan.",
  "experience.trainee.period": "Ogos 2024 – Februari 2025",
  "experience.trainee.title": "Pelatih InvestED, Pejabat Pengarah Eksekutif, Pasaran Modal Islam",
  "experience.trainee.0": "Menyokong perancangan awal projek Social Exchange.",
  "experience.trainee.1": "Membantu pembangunan rangka kerja tadbir urus dan penyelarasan pihak berkepentingan.",
  "experience.trainee.2": "Menjalankan penyelidikan dan analisis dasar.",
  "experience.trainee.3": "Menyediakan dokumentasi projek dan bahan libat urus pihak berkepentingan.",
  "employer.1": "RHB Banking Group",
  "experience.rhb.period": "Januari 2024 – Julai 2024",
  "experience.rhb.title": "Associate Pengurusan Kekayaan",
  "experience.rhb.0": "Melaksanakan aktiviti KYC, CDD dan EDD mengikut prosedur pematuhan perbankan.",
  "experience.rhb.1": "Menjalankan analisis portfolio dan penyelidikan pelaburan; menyokong libat urus pelanggan dan perbincangan kepelbagaian portfolio.",
  "experience.rhb.2": "Membantu proses pentadbiran unit amanah dan Skim Persaraan Swasta.",
  "employer.2": "Maybank Investment Banking Group",
  "experience.maybank.period": "Julai 2023 – Oktober 2023",
  "experience.maybank.title": "Pelatih Perbankan Pelaburan",
  "experience.maybank.0": "Menyediakan analisis pesaing dan bahan jualan untuk penerimaan pelanggan baharu.",
  "experience.maybank.1": "Menyokong pengemaskinian bahan pemasaran dan penyelarasan acara cawangan.",
  "employer.3": "Brunsfield International Group",
  "experience.brunsfield.period": "Mac 2020 – Jun 2020",
  "experience.brunsfield.title": "Pelatih Pembangunan",
  "experience.brunsfield.0": "Menyokong aktiviti perancangan dan pembangunan bagi projek yang sedang berjalan.",
  "experience.title": "Pengalaman Profesional",
  "experience.intro": "Perkembangan kerjaya dalam pasaran modal, dasar dan perkhidmatan kewangan.",
  "expertise.0.title": "PMO & Tadbir Urus Projek",
  "expertise.0.body": "Penyelarasan projek, keperluan tadbir urus, pelaporan kemajuan dan dokumentasi eksekutif.",
  "expertise.1.title": "Strategi & Dasar",
  "expertise.1.body": "Perancangan dan pelaksanaan strategik, penyelidikan dasar, cadangan dan penandaarasan global.",
  "expertise.2.title": "Pengurusan Pihak Berkepentingan",
  "expertise.2.body": "Libat urus pihak berkepentingan, penyelarasan program dan kerjasama rentas fungsi.",
  "expertise.3.title": "Belanjawan & Analisis Kewangan",
  "expertise.3.body": "Perancangan dan pengurusan belanjawan, kebertanggungjawaban perbelanjaan, analisis portfolio dan penyelidikan pelaburan.",
  "expertise.4.title": "Perbankan & Pasaran Modal",
  "expertise.4.body": "Pengalaman dalam pengurusan kekayaan, perbankan pelaburan dan kerja dasar pasaran modal.",
  "expertise.5.title": "Dasar AI & Teknologi Baharu",
  "expertise.5.body": "Penyelidikan teknologi baharu, rangka kerja dasar global dan penyelarasan projek strategik.",
  "skills.title": "Kepakaran Utama",
  "skills.intro": "Keupayaan berasaskan pengalaman profesional.",
  "social-exchange.category": "Perancangan & Tadbir Urus",
  "social-exchange.title": "Social Exchange",
  "social-exchange.summary": "Menyokong perancangan awal projek Social Exchange melalui pembangunan rangka kerja tadbir urus, penyelidikan dan penyelarasan pihak berkepentingan.",
  "social-exchange.skill.0": "Perancangan projek",
  "social-exchange.skill.1": "Sokongan tadbir urus",
  "social-exchange.skill.2": "Penyelidikan dasar",
  "social-exchange.skill.3": "Penyelarasan pihak berkepentingan",
  "project.view": "Lihat inisiatif",
  "batik-lestari.category": "Penyelarasan Program & Pihak Berkepentingan",
  "batik-lestari.title": "Batik Lestari",
  "batik-lestari.summary": "Menyelaras program strategik dan memudah cara penandatanganan MoU antara Suruhanjaya Sekuriti Malaysia dengan Kraftangan Malaysia bagi Batik Lestari.",
  "batik-lestari.skill.0": "Penyelarasan program",
  "batik-lestari.skill.1": "Libat urus pihak berkepentingan",
  "batik-lestari.skill.2": "Tadbir urus",
  "batik-lestari.skill.3": "Pemudahcaraan MoU",
  "capital-market-masterplan.category": "Strategi & Pelaksanaan Dasar",
  "capital-market-masterplan.title": "Pelan Induk Pasaran Modal",
  "capital-market-masterplan.summary": "Menyumbang kepada inisiatif strategik dan pelaksanaan dasar berkaitan Pelan Induk Pasaran Modal melalui tadbir urus projek dan penyelarasan rentas fungsi.",
  "capital-market-masterplan.skill.0": "Pelaksanaan strategik",
  "capital-market-masterplan.skill.1": "Tadbir urus projek",
  "capital-market-masterplan.skill.2": "Pelaksanaan dasar",
  "capital-market-masterplan.skill.3": "Penyelarasan rentas fungsi",
  "ai-policy-technology.category": "Penyelidikan & Teknologi Baharu",
  "ai-policy-technology.title": "Inisiatif Dasar AI & Teknologi",
  "ai-policy-technology.summary": "Menyokong inisiatif dasar AI dan teknologi melalui penyelidikan teknologi baharu, penandaarasan dasar global, penyelarasan strategik dan pelaksanaan dasar.",
  "ai-policy-technology.skill.0": "Penyelidikan dasar",
  "ai-policy-technology.skill.1": "Penandaarasan global",
  "ai-policy-technology.skill.2": "Analisis teknologi baharu",
  "ai-policy-technology.skill.3": "Penyelarasan strategik",
  "portfolio.title": "Projek & Inisiatif Terpilih",
  "portfolio.intro": "Sumbangan terpilih dalam perancangan, tadbir urus, dasar dan penyelarasan strategik.",
  "achievement.0.title": "Pemudahcaraan MoU",
  "achievement.0.body": "Memudah cara penandatanganan MoU Suruhanjaya Sekuriti Malaysia–Kraftangan Malaysia bagi Batik Lestari.",
  "achievement.1.title": "Kebertanggungjawaban Belanjawan",
  "achievement.1.body": "Mengurus belanjawan program bagi dua inisiatif strategik semasa memegang jawatan eksekutif Strategi & Dasar.",
  "achievement.2.title": "Perkembangan Kerjaya",
  "achievement.2.body": "Berkembang daripada Pelatih InvestED kepada jawatan Eksekutif dan Eksekutif Kanan di Suruhanjaya Sekuriti Malaysia.",
  "achievements.title": "Pencapaian Profesional",
  "achievements.intro": "Sumbangan peribadi dan pencapaian kerjaya.",
  "education.0.title": "Multimedia University",
  "education.0.body": "Graduan kewangan.",
  "education.1.title": "InvestED Leadership Programme",
  "education.1.body": "Graduan program.",
  "education.2.title": "Asia School of Business",
  "education.2.body": "Menyertai latihan pasaran modal dan kepimpinan.",
  "education.title": "Pendidikan & Pembangunan Profesional",
  "education.intro": "Asas akademik dan pembelajaran profesional berterusan.",
  "contact.linkedin": "Berhubung dengan Izzat",
  "contact.linkedin.action": "Izzat Azman di LinkedIn",
  "contact.direct.note": "Hubungi Izzat secara langsung mengenai peluang profesional.",
  "contact.whatsapp": "WhatsApp: +60 13-678 2211",
  "contact.email": "E-mel: izatazman@gmail.com",
  "contact.title": "Hubungi",
  "contact.intro": "Untuk peluang profesional berkaitan latar belakang Izzat dalam strategi, pengurusan projek, dasar, kewangan dan pasaran modal.",
  "nav.home": "Utama",
  "nav.about": "Tentang",
  "nav.experience": "Pengalaman",
  "nav.expertise": "Kepakaran",
  "nav.initiatives": "Inisiatif",
  "nav.contact": "Hubungi",
  "language.label": "Bahasa",
  "nav.label": "Navigasi utama",
  "nav.open": "Buka navigasi",
  "nav.close": "Tutup navigasi",
  "brand.home": "Laman utama Izzat Azman",
  "skip": "Langkau ke kandungan",
  "brand.role": "Strategi & Pengurusan Projek",
  "footer.focus": "Strategi · Pengurusan Projek · Pasaran Modal",
  "disclaimer": "Portfolio peribadi. Bukan laman web rasmi Suruhanjaya Sekuriti Malaysia.",
  "projects.heading": "Projek & Inisiatif Terpilih",
  "projects.intro": "Terokai sumbangan saya kepada program strategik, tadbir urus, penyelidikan dasar dan penyelarasan pihak berkepentingan.",
  "project.contact.prompt": "Bincangkan peluang profesional",
  "social-exchange.link": "Social Exchange",
  "project.contents": "Pada halaman ini",
  "project.section.overview": "Gambaran Keseluruhan",
  "project.section.role": "Peranan & Tanggungjawab",
  "project.section.contributions": "Sumbangan Utama",
  "project.section.skills": "Kemahiran yang Ditunjukkan",
  "social-exchange.role": "Pelatih InvestED, Pejabat Pengarah Eksekutif, Pasaran Modal Islam",
  "social-exchange.period": "Ogos 2024 – Februari 2025",
  "social-exchange.contribution.0": "Menyokong perancangan awal projek Social Exchange.",
  "social-exchange.contribution.1": "Membantu pembangunan rangka kerja tadbir urus dan penyelarasan pihak berkepentingan.",
  "social-exchange.contribution.2": "Menjalankan penyelidikan dan analisis dasar.",
  "social-exchange.contribution.3": "Menyediakan dokumentasi projek dan bahan libat urus pihak berkepentingan.",
  "project.more": "Terokai inisiatif lain",
  "project.all": "Semua inisiatif",
  "batik-lestari.link": "Batik Lestari",
  "batik-lestari.role": "Eksekutif, Pejabat Pengarah Eksekutif, Strategi & Dasar",
  "batik-lestari.period": "Mac 2025 – Februari 2026",
  "batik-lestari.contribution.0": "Menyelaras aktiviti program strategik mengikut garis masa, keperluan tadbir urus dan objektif organisasi.",
  "batik-lestari.contribution.1": "Menyokong libat urus pihak berkepentingan dan penyelarasan program.",
  "batik-lestari.contribution.2": "Memudah cara penandatanganan MoU antara Suruhanjaya Sekuriti Malaysia dengan Kraftangan Malaysia bagi projek Batik Lestari.",
  "capital-market-masterplan.link": "Pelan Induk Pasaran Modal",
  "capital-market-masterplan.role": "Eksekutif Kanan, Pejabat Pengurusan Projek",
  "capital-market-masterplan.period": "Mac 2026 – Kini",
  "capital-market-masterplan.contribution.0": "Menyelaras inisiatif strategik dan pelaksanaan dasar berkaitan Pelan Induk Pasaran Modal.",
  "capital-market-masterplan.contribution.1": "Menyumbang kepada tadbir urus projek, libat urus pihak berkepentingan dan penyelarasan rentas fungsi.",
  "ai-policy-technology.link": "Inisiatif Dasar AI & Teknologi",
  "ai-policy-technology.role": "Eksekutif Kanan, Pejabat Pengurusan Projek",
  "ai-policy-technology.period": "Mac 2026 – Kini",
  "ai-policy-technology.contribution.0": "Menjalankan penyelidikan tentang teknologi baharu dan perkembangan pasaran modal yang berkaitan.",
  "ai-policy-technology.contribution.1": "Menanda aras rangka kerja dasar global bagi menyokong kerja strategik.",
  "ai-policy-technology.contribution.2": "Menyelaras aktiviti projek strategik dan menyumbang kepada pelaksanaan dasar.",
  "contact.heading": "Hubungan Profesional",
  "contact.drafts": "E-mel dan WhatsApp membuka mesej yang boleh disunting kepada Izzat. Semak mesej anda sebelum menghantar.",
  "recovery.heading": "Terokai Portfolio Profesional Izzat",
  "recovery.body": "Lawati laman utama atau terokai inisiatif terpilih Izzat dalam strategi, dasar dan pengurusan projek.",
  "recovery.home": "Ke laman utama",
  "recovery.missing": "Halaman tidak ditemukan"
};

  const storageKey = "portfolio.language";
  let language = "en";
  try {
    if (localStorage.getItem(storageKey) === "ms") language = "ms";
  } catch (_) { /* Language switching still works without browser storage. */ }

  // Retain real text nodes and exact original values: never replace innerHTML.
  const textRecords = [];
  document.querySelectorAll("[data-i18n-text]").forEach(element => {
    const keys = element.dataset.i18nText.split(" ");
    Array.from(element.childNodes).filter(node => node.nodeType === 3 && node.nodeValue.trim()).forEach((node, index) => {
      textRecords.push({ node, key: keys[index], original: node.nodeValue });
    });
  });
  const attributeRecords = [];
  ["aria-label", "alt"].forEach(attribute => {
    document.querySelectorAll(`[data-i18n-${attribute}]`).forEach(element => {
      attributeRecords.push({ element, attribute, key: element.getAttribute(`data-i18n-${attribute}`), original: element.getAttribute(attribute) });
    });
  });
  const contactRecords = Array.from(document.querySelectorAll('a[href^="https://wa.me/"], a[href^="mailto:"]')).map(element => ({ element, original: element.getAttribute("href") }));
  const buttons = document.querySelectorAll("[data-language]");
  const status = document.querySelector("[data-language-status]");
  const translate = (key, fallback) => language === "ms" ? (messages[key] || fallback) : fallback;

  const updateNavigationLabel = () => {
    const toggle = document.querySelector(".nav-toggle");
    if (!toggle) return;
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-label", translate(open ? "nav.close" : "nav.open", open ? "Close navigation" : "Open navigation"));
  };

  const inquiryBody = "Salam Izzat, saya telah melawat portfolio profesional anda dan ingin membincangkan peluang atau pertanyaan profesional berkaitan latar belakang anda dalam strategi, pengurusan projek dan pasaran modal. Terima kasih.";
  const applyLanguage = (next, announce = true) => {
    language = next === "ms" ? "ms" : "en";
    textRecords.forEach(({ node, key, original }) => {
      const copy = translate(key, null);
      node.nodeValue = copy ? original.replace(/\S[\s\S]*\S|\S/, copy) : original;
    });
    attributeRecords.forEach(({ element, attribute, key, original }) => {
      element.setAttribute(attribute, translate(key, original));
    });
    contactRecords.forEach(({ element, original }) => {
      if (language === "en") {
        element.setAttribute("href", original);
        return;
      }
      const url = new URL(original);
      if (url.hostname === "wa.me" && url.searchParams.has("text")) {
        url.searchParams.set("text", inquiryBody);
      } else if (url.protocol === "mailto:") {
        if (url.searchParams.has("subject")) url.searchParams.set("subject", "Pertanyaan Profesional - Portfolio Izzat Azman");
        if (url.searchParams.has("body")) url.searchParams.set("body", inquiryBody);
      }
      element.setAttribute("href", url.href);
    });
    document.documentElement.lang = language;
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
    updateNavigationLabel();
    if (announce && status) status.textContent = language === "ms" ? "Bahasa ditukar kepada Bahasa Melayu." : "Language changed to English.";
    if (document.dispatchEvent && window.Event) document.dispatchEvent(new window.Event("portfolio:languagechange"));
  };

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      applyLanguage(button.dataset.language);
      try { localStorage.setItem(storageKey, language); } catch (_) { /* Keep the in-page choice. */ }
    });
  });
  window.PortfolioI18n = { get language() { return language; }, updateNavigationLabel };
  applyLanguage(language, false);
  document.querySelectorAll(".language-switch").forEach(group => { group.hidden = false; });
})();
