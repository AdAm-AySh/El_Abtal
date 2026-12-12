function toggleMenu() {
  const mobileLinks = document.getElementById("mobileLinks");
  if (mobileLinks) {
    mobileLinks.classList.toggle("open");
  }
}

function switchModals(subject) {
  const modalSelectors = {
    files: ".files",
    sources: ".sources",
    final: ".final_files",
    modals_files: ".modals_files",
  };

  const modalSelector = modalSelectors[subject];
  const modal = modalSelector ? document.querySelector(modalSelector) : null;
  if (!modal) {
    return;
  }

  modal.style.display = "block";
  document.body.style.overflow = "hidden";
  if (subject === "modals_files") {
    showModalSubjects();
  }
}

const filesData = [
  {
    subject: "لغة عربية",
    name: "كتاب التقييمات اللغة العربية",
    link: "https://drive.google.com/file/d/1W25shsvLBuXGtPRaUI-urt5VagjdV008/view?usp=drivesdk",
    term: "الترم الأول",
  },
  {
    subject: "دراسات",
    name: "كتاب التقييمات دراسات",
    link: "https://drive.google.com/file/d/1zZSE7Vb9qoevpL8ct78Qi1ykj-Pk_ALA/view?usp=drivesdk",
    term: "الترم الأول",
  },
  {
    subject: "لغة إنجليزية",
    name: "كتاب التقييمات إنجليزي",
    link: "https://drive.google.com/file/d/1VzwcKZvwKQjAvOoDoovdhiiMtqUYrnB2/view?usp=drivesdk",
    term: "الترم الأول",
  },
  {
    subject: "تربة دينية إسلامية",
    name: "كتاب التقييمات دين إسلامي",
    link: "https://drive.google.com/file/d/1wbTd5q3R_clFVcL8JRHhE4y0LianGPvz/view?usp=drivesdk",
    term: "الترم الأول",
  },
  {
    subject: "رياضيات",
    name: "كتاب التقييمات Math",
    link: "https://drive.google.com/file/d/1VzwcKZvwKQjAvOoDoovdhiiMtqUYrnB2/view?usp=drivesdk",
    term: "الترم الأول | لغات",
  },
  {
    subject: "علوم",
    name: "كتاب التقييمات علوم",
    link: "https://drive.google.com/file/d/1op7CPEJzB9laU5UfsKK_Y68_gGr2IN2F/view?usp=drivesdk",
    term: "الترم الأول",
  },
  {
    subject: "تكنولوجيا",
    name: "كتاب التقييمات ICT",
    link: "https://drive.google.com/file/d/1abpoYZj3Yu3nUhscS4zhL2b7cm9YupdX/view?usp=drivesdk",
    term: "الترم الأول | لغات",
  },
  {
    subject: "رياضيات",
    name: "كتاب التقييمات رياضيات",
    link: "https://drive.google.com/file/d/1QIR2TE__phiBVhLZ2BN7bGxO9-6GHzw5/view?usp=drivesdk",
    term: "الترم الأول",
  },
  {
    subject: "رياضيات",
    name: "5 نماذج استرشادية",
    link: "https://drive.google.com/file/d/1QIR2TE__phiBVhLZ2BN7bGxO9-6GHzw5/view?usp=drivesdk",
    term: "الترم الأول",
  },
  {
    subject: "علوم",
    name: "كتاب التقييمات science",
    link: "https://drive.google.com/file/d/1E6_hm80AHryiXv502vWP6NKYaJYRKo4K/view?usp=drivesdk",
    term: "الترم الأول",
  },
];

function createFile() {
  const files = document.querySelector(".files .cards-wrapper");

  for (let i = 0; i < filesData.length; i++) {
    const card = document.createElement("div");
    card.classList.add("card");

    const title = document.createElement("span");
    title.classList.add("title");
    title.textContent = filesData[i].subject;

    const h4 = document.createElement("h4");
    h4.textContent = filesData[i].name;

    const btn = document.createElement("a");
    btn.href = filesData[i].link;
    btn.target = "_blank";
    btn.classList.add("btn-show");
    btn.textContent = "فتح";

    const span = document.createElement("span");
    span.textContent = filesData[i].term;

    card.appendChild(title);
    card.appendChild(h4);
    card.appendChild(btn);
    card.appendChild(span);

    if (filesData[i].important) {
      files.prepend(card);
    } else {
      files.append(card);
    }
  }
}

createFile();

const sourcesData = [
  {
    subject: "موقع خارجي",
    name: "موقع قناة مدرستنا (إعدادي)",
    link: "https://madrasetnaplus.eg/",
  },
  {
    subject: "موقع خارجي",
    name: "موقع وزارة التربية والتعليم",
    link: "https://moe.gov.eg/",
  },
];

function createSource() {
  const sources = document.querySelector(".sources .cards-wrapper");
  for (let i = 0; i < sourcesData.length; i++) {
    const card = document.createElement("div");
    card.classList.add("card");

    const title = document.createElement("span");
    title.classList.add("title");
    title.textContent = sourcesData[i].subject;

    const h4 = document.createElement("h4");
    h4.textContent = sourcesData[i].name;

    const btn = document.createElement("a");
    btn.href = sourcesData[i].link;
    btn.target = "_blank";
    btn.classList.add("btn-show");
    btn.textContent = "فتح";

    const span = document.createElement("span");
    span.textContent = "وبالتوفيق";

    card.appendChild(title);
    card.appendChild(h4);
    card.appendChild(btn);
    card.appendChild(span);

    sources.appendChild(card);
  }
}

createSource();

const modals_filesData = [
  {
    subject: "لغة عربية",
    name: "النموذج الأول",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-arabi-1.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة عربية",
    name: "النموذج الثاني",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-arabi-2.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة عربية",
    name: "النموذج الثالث",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-arabi-3.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة عربية",
    name: "النموذج الرابع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-arabi-4.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة عربية",
    name: "النموذج الخامس",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-arabi-5.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة عربية",
    name: "النموذج السادس",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-arabi-6.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة عربية",
    name: "النموذج السابع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-arabi-7-2.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة عربية",
    name: "النموذج الثامن",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-arabi-8-2.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة عربية",
    name: "النموذج التاسع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-arabi-9-2.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة عربية",
    name: "النموذج العاشر",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-arabi-10-2.pdf",
    term: "الترم الأول",
  },

  {
    subject: "علوم",
    name: "النموذج الأول",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-science-1.pdf",
    term: "الترم الأول",
  },
  {
    subject: "علوم",
    name: "النموذج الثاني",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-science-2.pdf",
    term: "الترم الأول",
  },
  {
    subject: "علوم",
    name: "النموذج الثالث",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-science-3.pdf",
    term: "الترم الأول",
  },
  {
    subject: "علوم",
    name: "النموذج الرابع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-science-4.pdf",
    term: "الترم الأول",
  },
  {
    subject: "علوم",
    name: "النموذج الخامس",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-science-5.pdf",
    term: "الترم الأول",
  },
  {
    subject: "علوم",
    name: "النموذج السادس",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-science-6.pdf",
    term: "الترم الأول",
  },
  {
    subject: "علوم",
    name: "النموذج السابع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-science-7.pdf",
    term: "الترم الأول",
  },
  {
    subject: "علوم",
    name: "النموذج الثامن",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-science-8.pdf",
    term: "الترم الأول",
  },
  {
    subject: "علوم",
    name: "النموذج التاسع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-science-9.pdf",
    term: "الترم الأول",
  },

  {
    subject: "دراسات",
    name: "النموذج الأول",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-social-1.pdf",
    term: "الترم الأول",
  },
  {
    subject: "دراسات",
    name: "النموذج الثاني",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-social-2.pdf",
    term: "الترم الأول",
  },
  {
    subject: "دراسات",
    name: "النموذج الثالث",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-social-3.pdf",
    term: "الترم الأول",
  },
  {
    subject: "دراسات",
    name: "النموذج الرابع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-social-4.pdf",
    term: "الترم الأول",
  },
  {
    subject: "دراسات",
    name: "النموذج الخامس",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-social-5.pdf",
    term: "الترم الأول",
  },
  {
    subject: "دراسات",
    name: "النموذج السادس",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-social-6.pdf",
    term: "الترم الأول",
  },
  {
    subject: "دراسات",
    name: "النموذج السابع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-social-7.pdf",
    term: "الترم الأول",
  },
  {
    subject: "دراسات",
    name: "النموذج الثامن",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-social-8.pdf",
    term: "الترم الأول",
  },
  {
    subject: "دراسات",
    name: "النموذج التاسع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-social-9.pdf",
    term: "الترم الأول",
  },

  {
    subject: "رياضيات",
    name: "النموذج الأول",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-math-1.pdf",
    term: "الترم الأول",
  },
  {
    subject: "رياضيات",
    name: "النموذج الثاني",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-math-2.pdf",
    term: "الترم الأول",
  },
  {
    subject: "رياضيات",
    name: "النموذج الثالث",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-math-3.pdf",
    term: "الترم الأول",
  },
  {
    subject: "رياضيات",
    name: "النموذج الرابع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-math-4.pdf",
    term: "الترم الأول",
  },
  {
    subject: "رياضيات",
    name: "النموذج الخامس",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-math-5.pdf",
    term: "الترم الأول",
  },
  {
    subject: "رياضيات",
    name: "النموذج السادس",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-math-6.pdf",
    term: "الترم الأول",
  },
  {
    subject: "رياضيات",
    name: "النموذج السابع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-math-7.pdf",
    term: "الترم الأول",
  },
  {
    subject: "رياضيات",
    name: "النموذج الثامن",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-math-8.pdf",
    term: "الترم الأول",
  },
  {
    subject: "رياضيات",
    name: "النموذج التاسع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-math-9.pdf",
    term: "الترم الأول",
  },

  {
    subject: "لغة إنجليزية",
    name: "النموذج الأول",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-english-1.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة إنجليزية",
    name: "النموذج الثاني",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-english-2.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة إنجليزية",
    name: "النموذج الثالث",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-english-3.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة إنجليزية",
    name: "النموذج الرابع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-english-4.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة إنجليزية",
    name: "النموذج الخامس",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-english-5.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة إنجليزية",
    name: "النموذج السادس",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-english-6.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة إنجليزية",
    name: "النموذج السابع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-english-7.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة إنجليزية",
    name: "النموذج الثامن",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-english-8.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة إنجليزية",
    name: "النموذج التاسع",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-english-9.pdf",
    term: "الترم الأول",
  },
  {
    subject: "لغة إنجليزية",
    name: "النموذج العاشر",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-english-10.pdf",
    term: "الترم الأول",
  },

  {
    subject: "تربية فنية",
    name: "النموذج الأول",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-faniya-1.pdf?v=257c21dccfeb",
    term: "الترم الأول",
  },

  {
    subject: "تكنولوجيا",
    name: "النموذج الأول",
    link: "https://edu.natega4dk.net/files/admin/eedadi-saf-3-term-1-ict-ar-1.pdf?v=44401877683d",
    term: "الترم الأول",
  },
];

const modalSubjects = [
  { name: "اللغة العربية", wrapper: "arabic", icon: "fa-solid fa-book-open" },
  { name: "العلوم", wrapper: "olom", icon: "fa-solid fa-flask" },
  { name: "الدراسات", wrapper: "derasat", icon: "fa-solid fa-earth-asia" },
  { name: "الرياضيات", wrapper: "math", icon: "fa-solid fa-calculator" },
  { name: "اللغة الإنجليزية", wrapper: "english", icon: "fa-solid fa-language" },
  { name: "التربية الدينية", wrapper: "islamic", icon: "fa-solid fa-mosque" },
  { name: "تكنولوجيا المعلومات", wrapper: "technology", icon: "fa-solid fa-laptop-code" },
  { name: "التربية الفنية", wrapper: "art", icon: "fa-solid fa-palette" },
];

function showModalSubjects() {
  const grid = document.getElementById("modalsSubjectGrid");
  const back = document.getElementById("modalsBack");
  const closeButton = document.getElementById("modalsClose");

  if (grid) grid.style.display = "grid";
  if (back) back.style.display = "none";
  if (closeButton) closeButton.style.display = "block";

  document
    .querySelectorAll(".modals_files .modal-card-wrapper")
    .forEach((wrapper) => {
      wrapper.style.display = "none";
    });
}

function createModalSubjectCards() {
  const grid = document.getElementById("modalsSubjectGrid");
  if (!grid) return;

  grid.innerHTML = "";
  modalSubjects.forEach((subject) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "subject-card";
    card.setAttribute("aria-label", `عرض نماذج ${subject.name}`);
    card.innerHTML = `
      <span class="subject-card-icon"><i class="${subject.icon}"></i></span>
      <h3>${subject.name}</h3>
      <span class="subject-card-action">عرض النماذج ←</span>
    `;
    card.addEventListener("click", () => {
      grid.style.display = "none";
      const closeButton = document.getElementById("modalsClose");
      if (closeButton) closeButton.style.display = "none";
      document
        .querySelectorAll(".modals_files .modal-card-wrapper")
        .forEach((wrapper) => {
          wrapper.style.display = "none";
        });

      const wrapper = document.querySelector(
        `.modals_files .modal-card-wrapper.${subject.wrapper}`,
      );
      if (wrapper) wrapper.style.display = "block";

      const back = document.getElementById("modalsBack");
      if (back) back.style.display = "inline-flex";
    });
    grid.appendChild(card);
  });
}

function createModal() {
  const arabic = document.querySelector(
    ".modal-card-wrapper.arabic .cards-wrapper",
  );
  const derasat = document.querySelector(
    ".modal-card-wrapper.derasat .cards-wrapper",
  );
  const olom = document.querySelector(
    ".modal-card-wrapper.olom .cards-wrapper",
  );
  const english = document.querySelector(
    ".modal-card-wrapper.english .cards-wrapper",
  );
  const math = document.querySelector(
    ".modal-card-wrapper.math .cards-wrapper",
  );
  const islamic = document.querySelector(
    ".modal-card-wrapper.islamic .cards-wrapper",
  );
  const technology = document.querySelector(
    ".modal-card-wrapper.technology .cards-wrapper",
  );
  const art = document.querySelector(
    ".modal-card-wrapper.art .cards-wrapper",
  );

  for (let i = 0; i < modals_filesData.length; i++) {
    const card = document.createElement("div");
    card.classList.add("card");

    const title = document.createElement("span");
    title.classList.add("title");
    title.textContent = modals_filesData[i].subject;

    const h4 = document.createElement("h4");
    h4.textContent = modals_filesData[i].name;

    const btn = document.createElement("a");
    btn.href = modals_filesData[i].link;
    btn.target = "_blank";
    btn.classList.add("btn-show");
    btn.textContent = "فتح";

    const span = document.createElement("span");
    span.textContent = modals_filesData[i].term;

    card.appendChild(title);
    card.appendChild(h4);
    card.appendChild(btn);
    card.appendChild(span);

    switch (modals_filesData[i].subject) {
      case "لغة عربية":
        arabic.prepend(card);
        break;
      case "دراسات":
        derasat.prepend(card);
        break;
      case "علوم":
        olom.prepend(card);
        break;
      case "لغة إنجليزية":
        english.prepend(card);
        break;
      case "رياضيات":
        math.prepend(card);
        break;
      case "دين":
        islamic.prepend(card);
        break;
      case "تكنولوجيا":
        technology.prepend(card);
        break;
      case "تربية فنية":
        art.prepend(card);
        break;
    }
  }
}
createModalSubjectCards();
createModal();
