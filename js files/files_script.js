function toggleMenu() {
  const mobileLinks = document.getElementById("mobileLinks");
  if (mobileLinks) {
    mobileLinks.classList.toggle("open");
  }
}

function switchModels(subject) {
  const modalSelectors = {
    files: ".files",
    sources: ".sources",
    final: ".final_files",
  };

  const modalSelector = modalSelectors[subject];
  const modal = modalSelector ? document.querySelector(modalSelector) : null;
  if (!modal) {
    return;
  }

  modal.style.display = "block";
  document.body.style.overflow = "hidden";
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

    files.appendChild(card);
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
