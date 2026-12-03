/* USTOZATION landing — vanilla JS, no build step. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- content data ---------- */
  const MODULES = [
    {
      color: "blue", title: "Miyani bo'shatish va ishonchli tizim", meta: "GTD · 4 dars · ~1 soat 20 daq",
      lessons: ["Nega miya ro'yxat saqlashga yaramaydi", "«Hamma narsani yig'ish» sessiyasi", "Qaysi ish — keyingi qadam?", "Ishonchli tizimni tanlash (qog'oz yoki ilova)"],
      tools: ["Miya-dump varag'i (100 ta savol)", "Keyingi qadam shabloni", "Inbox sozlash qo'llanmasi"],
      out: "Boshingizdagi barcha ochiq ishlar bir joyga yozilgan, har biri uchun aniq keyingi qadam bor."
    },
    {
      color: "green", title: "Hozirgi daqiqaga fokus", meta: "Feel-Good · 4 dars · ~1 soat 10 daq",
      lessons: ["Qarshilik qayerdan keladi", "Ishni «yengil va qiziqarli» qilish", "2 daqiqalik boshlash qoidasi", "Chalg'ituvchilarsiz chuqur ish bloki"],
      tools: ["Fokus bloki rejalashtiruvchisi", "Qarshilikni aniqlash savollari", "Telefon-fokus sozlamalari"],
      out: "Kuniga kamida bitta 60–90 daqiqalik chuqur ish bloki — o'zingizni majburlamasdan."
    },
    {
      color: "amber", title: "Haftani aqlli rejalashtirish", meta: "Reja · 4 dars · ~1 soat 30 daq",
      lessons: ["Haftalik ko'rib chiqish (30 daqiqa)", "Haftaning 3 ta g'alabasini tanlash", "Haqiqiy vaqtga mos reja: bufer va oila vaqti", "Dushanba ertalabki 10 daqiqalik start"],
      tools: ["Haftalik reja shabloni", "Ko'rib chiqish nazorat ro'yxati", "Vaqt-bloklash jadvali"],
      out: "Har yakshanba 30 daqiqada keyingi haftangiz aniq, realistik va yuklanishsiz tayyor."
    },
    {
      color: "orange", title: "Atom odatlar va izchillik", meta: "Atomic Habits · 4 dars · ~1 soat 15 daq",
      lessons: ["Natija emas, shaxsiyat (identity) odatlari", "Odatni kichraytirish va bog'lash", "Muhitni odatga moslab tuzish", "Uzilib qolsa — qanday qaytish"],
      tools: ["Odat kuzatuvchisi (haftalik)", "«Agar–unda» rejalar kartasi", "Qaytish protokoli"],
      out: "3 ta kichik odat kundalik rejangizga o'rnashgan, uzilishdan keyin ham qaytishni bilasiz."
    },
    {
      color: "green", title: "Charchamasdan natija qilish", meta: "Barqarorlik · 4 dars · ~1 soat",
      lessons: ["Energiya: uyqu, harakat, tanaffus", "Mukammallik tuzog'idan chiqish", "Oila va shaxsiy ustuvorliklarni himoyalash", "«Yo'q» deyishni o'rganish"],
      tools: ["Energiya xaritasi", "Chegaralar skripti", "Haftalik «yetarli» mezoni"],
      out: "Natija beradigan, lekin sizni qurib qo'ymaydigan ish ritmi — oila va sog'liq hisobiga emas."
    },
    {
      color: "blue", title: "Yagona tizimga jamlash va 30 kunlik reja", meta: "Integratsiya · 4 dars · ~1 soat 10 daq",
      lessons: ["Uchala kitobni kundalik jadvalga qo'shish", "Kunlik 5 daqiqalik yopish marosimi", "Muammolarni bartaraf etish", "Keyingi 30 kunlik yo'l xaritasi"],
      tools: ["Kundalik + haftalik yagona panel", "30 kunlik sinov rejasi", "Yakuniy o'z-o'zini baholash"],
      out: "Sizga mos, to'liq ishlaydigan shaxsiy tizim va kelgusi 30 kunga aniq yo'l xaritasi."
    }
  ];

  const FAQ = [
    ["Kursga haftasiga qancha vaqt kerak bo'ladi?", "O'rtacha haftasiga 3–4 soat: 1,5–2 soat video darslar va 1–2 soat amaliy mashqlar. Darslar qisqa (10–20 daqiqa), shuning uchun ularni ish kuningiz orasida ham ko'rishingiz mumkin."],
    ["Kitoblarni oldin o'qimagan bo'lsam ham bo'ladimi?", "Ha, albatta. Kurs hech qaysi kitobni o'qishni talab qilmaydi. Har bir kitobning eng amaliy g'oyalarini noldan, oddiy tilda va misollar bilan tushuntiramiz. Agar o'qigan bo'lsangiz, ularni amalda qo'llashni o'rganasiz."],
    ["Bandligim juda yuqori. Haftalik rejalashtirish menga to'g'ri keladimi?", "Aynan band odamlar uchun yaratilgan. Haftalik ko'rib chiqish atigi 30 daqiqa, rejada esa bufer vaqt, oila va dam olish uchun joy qoldiriladi. Reja «ideal hafta» emas, sizning haqiqiy haftangizga mos tuziladi."],
    ["Kurs formati qanday?", "Qisqa video darslar, yuklab olinadigan shablonlar (qog'oz va Notion uchun) va har modul oxirida amaliy topshiriq. Darslarni o'zingizga qulay vaqtda ko'rasiz, savollar uchun yopiq chat mavjud."],
    ["Pulni qaytarish yoki sinab ko'rish imkoni bormi?", "Ha. 7 kunlik kafolat: kurs mos kelmasa, savol bermasdan pulni qaytaramiz. Bundan tashqari, ro'yxatdan o'tganingizda 1-modulning kirish darsi bepul ochiladi. (Namuna shartlar — yakuniy shartlar e'lon qilinganda aniqlanadi.)"],
    ["Bu kurs kimlar uchun?", "Talabalar, mutaxassislar, frilanserlar, tadbirkorlar va ota-onalar uchun — boshida ishlar ko'p, lekin muhimi doim kechikayotgan har bir inson uchun. Tartibli tizim va barqaror odat xohlaydiganlar uchun."],
    ["Kurs kimlar uchun emas?", "«Bir kechada boy bo'lish» yoki sehrli tezkor natija kutayotganlar uchun emas. Shuningdek, kunduz-kechasi ishlashni targ'ib qiluvchi «hustle» yondashuvini izlayotganlar uchun ham emas. Biz barqaror, halol va muvozanatli intizomga ishonamiz."],
    ["Joy band qilsam, darhol to'lashim kerakmi?", "Yo'q. Hozir faqat kutish ro'yxatiga yozilasiz — to'lov talab qilinmaydi. Kurs ochilganda birinchilardan bo'lib xabar olasiz va qaror qilish uchun vaqtingiz bo'ladi."]
  ];

  const CHEVRON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  const COLORS = { blue: "#2563EB", green: "#10B981", amber: "#F59E0B", orange: "#F97316" };

  /* ---------- render modules & FAQ ---------- */
  const modsEl = $("#mods");
  modsEl.innerHTML = MODULES.map((m, i) => `
    <article class="mod mod--${m.color} reveal ${i === 0 ? "is-open" : ""}" style="--c:${COLORS[m.color]}">
      <button class="mod__btn" aria-expanded="${i === 0}" aria-controls="mod-${i}">
        <span class="mod__n">${i + 1}</span>
        <span class="mod__t"><small>${m.meta}</small><h3>${i + 1}-Modul: ${m.title}</h3></span>
        <span class="mod__chev">${CHEVRON}</span>
      </button>
      <div class="mod__body" id="mod-${i}"><div class="mod__inner">
        <div class="mod__grid">
          <div class="mod__col"><h4>Darslar</h4><ul>${m.lessons.map(l => `<li>${l}</li>`).join("")}</ul></div>
          <div class="mod__col"><h4>Shablon va mashqlar</h4><ul>${m.tools.map(l => `<li>${l}</li>`).join("")}</ul></div>
          <div class="mod__col"><h4>Kutilgan natija</h4><p class="mod__out">${m.out}</p></div>
        </div>
      </div></div>
    </article>`).join("");

  modsEl.addEventListener("click", e => {
    const btn = e.target.closest(".mod__btn");
    if (!btn) return;
    const mod = btn.parentElement;
    const open = !mod.classList.contains("is-open");
    $$(".mod", modsEl).forEach(x => { x.classList.remove("is-open"); $(".mod__btn", x).setAttribute("aria-expanded", "false"); });
    if (open) { mod.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); }
  });

  const faqEl = $("#faqList");
  faqEl.innerHTML = FAQ.map(([q, a], i) => `
    <div class="qa reveal ${i === 0 ? "is-open" : ""}">
      <button class="qa__q" aria-expanded="${i === 0}" aria-controls="qa-${i}"><span>${q}</span><span class="qa__ico" aria-hidden="true">+</span></button>
      <div class="qa__a" id="qa-${i}"><div><p>${a}</p></div></div>
    </div>`).join("");
  faqEl.addEventListener("click", e => {
    const btn = e.target.closest(".qa__q");
    if (!btn) return;
    const item = btn.parentElement;
    const open = !item.classList.contains("is-open");
    $$(".qa", faqEl).forEach(x => { x.classList.remove("is-open"); $(".qa__q", x).setAttribute("aria-expanded", "false"); });
    if (open) { item.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); }
  });

  /* ---------- nav ---------- */
  const nav = $("#nav"), links = $("#navLinks"), burger = $("#burger");
  const onScroll = () => nav.classList.toggle("is-stuck", scrollY > 12);
  onScroll(); addEventListener("scroll", onScroll, { passive: true });
  const setMenu = open => { links.classList.toggle("is-open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
  links.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });

  /* ---------- hero dashboard ---------- */
  const DAYS = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
  $("#dashDate").textContent = `${DAYS[new Date().getDay()]} · 09:00`;
  const LOOPS = [25, 19, 12, 6, 0];
  const CIRC = 207.3;
  const chips = $$("[data-clear]"), checks = $$("#tasks input");
  const refreshDash = () => {
    const cleared = chips.filter(c => c.classList.contains("is-gone")).length;
    const done = checks.filter(c => c.checked).length;
    const pct = Math.round(((cleared + done) / (chips.length + checks.length)) * 100);
    $("#meterFg").style.strokeDashoffset = CIRC * (1 - pct / 100);
    $("#meterPct").textContent = pct + "%";
    $("#clutterText").textContent = LOOPS[cleared] === 0 ? "Miya tiniq ✓" : `${LOOPS[cleared]} ta ochiq g'ilof`;
    $("#priCount").textContent = `${done}/3`;
    const st = $("#dashStatus");
    st.textContent = pct === 100 ? "Ajoyib kun!" : "Jarayonda";
  };
  chips.forEach(c => c.addEventListener("click", () => { c.classList.toggle("is-gone"); refreshDash(); }));
  checks.forEach(c => c.addEventListener("change", refreshDash));
  const dayBtns = $$("[data-day]");
  const refreshStreak = () => { $("#streak").textContent = dayBtns.filter(d => d.classList.contains("is-done")).length; };
  dayBtns.forEach(d => d.addEventListener("click", () => { d.classList.toggle("is-done"); refreshStreak(); }));
  refreshStreak();
  setTimeout(() => { chips[0].classList.add("is-gone"); refreshDash(); }, 900); // small intro hint

  /* ---------- pricing ---------- */
  const fmt = n => n.toLocaleString("en-US").replace(/,/g, " ");
  let mode = "once";
  const tiers = $$(".tier");
  const renderPrices = () => {
    tiers.forEach(t => {
      const p = +t.dataset.price;
      if (mode === "once") {
        $("[data-price-out]", t).textContent = fmt(p);
        $("[data-price-unit]", t).textContent = "so'm";
        $("[data-price-note]", t).textContent = "bir martalik to'lov";
      } else {
        const part = Math.ceil((p * 1.1) / 3 / 1000) * 1000;
        $("[data-price-out]", t).textContent = fmt(part);
        $("[data-price-unit]", t).textContent = "so'm / oy";
        $("[data-price-note]", t).textContent = `3 oy · jami ${fmt(part * 3)} so'm`;
      }
    });
  };
  $$(".toggle button").forEach(b => b.addEventListener("click", () => {
    mode = b.dataset.plan;
    $$(".toggle button").forEach(x => { const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-selected", on); });
    renderPrices();
  }));
  const select = t => tiers.forEach(x => x.classList.toggle("is-selected", x === t));
  tiers.forEach(t => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target === t) { e.preventDefault(); select(t); } });
  });

  /* ---------- modal ---------- */
  const modal = $("#modal"), form = $("#enrollForm"), done = $("#done");
  let lastFocus = null;
  const openModal = plan => {
    lastFocus = document.activeElement;
    form.hidden = false; done.hidden = true; form.reset();
    $$(".field", form).forEach(f => f.classList.remove("has-err"));
    const sel = form.elements.plan;
    const names = { basic: "Asosiy", pro: "Faol", vip: "VIP" };
    const picked = tiers.find(t => t.classList.contains("is-selected"));
    sel.value = plan || (picked ? names[picked.dataset.tier] : "Faol");
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => form.elements.name.focus(), 120);
  };
  const closeModal = () => {
    modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocus && lastFocus.focus && lastFocus.focus();
  };
  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open-modal]");
    if (o) { e.preventDefault(); setMenu(false); openModal(o.dataset.choose); return; }
    if (e.target.closest("[data-close-modal]")) closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    if (e.key === "Tab" && modal.classList.contains("is-open")) { // focus trap
      const f = $$("button,input,select,[href]", modal.querySelector(".modal__box")).filter(x => !x.closest("[hidden]") && !x.disabled);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.replace(/\D/g, "");
    const okName = name.length >= 2;
    const okPhone = /^998\d{9}$/.test(phone) || /^\d{9}$/.test(phone);
    form.elements.name.closest(".field").classList.toggle("has-err", !okName);
    form.elements.phone.closest(".field").classList.toggle("has-err", !okPhone);
    if (!okName || !okPhone) { (!okName ? form.elements.name : form.elements.phone).focus(); return; }
    $("#doneName").textContent = name.split(" ")[0];
    $("#doneText").textContent = `«${form.elements.plan.value}» tarifi bo'yicha joyingiz band qilindi. Kurs ochilishi bilan sizga xabar beramiz.`;
    form.hidden = true; done.hidden = false;
  });

  /* ---------- reveal on scroll + counters ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
  }), { threshold: .12 }) : null;
  $$(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("is-in"));

  const countIO = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
    const tick = t => { const p = Math.min((t - t0) / 1100, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); countIO.unobserve(el);
  }), { threshold: .5 }) : null;
  $$("[data-count]").forEach(el => countIO ? countIO.observe(el) : (el.textContent = el.dataset.count + (el.dataset.suffix || "")));

  $("#year").textContent = new Date().getFullYear();
})();
