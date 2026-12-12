function toggleMenu() {
  const mobileLinks = document.getElementById("mobileLinks");
  if (mobileLinks) {
    mobileLinks.classList.toggle("open");
  }
}

// إظهار تنبيه بسيط للأقسام التي لم يُضف محتواها بعد.
function showNotice(message) {
  alert(message);
}

function switchModals(subject) {
  const modalSelectors = {
    دراسات: ".molakhasat.derasat",
    علوم: ".molakhasat.olom",
    "لغة عربية": ".molakhasat.arabic",
    رياضيات: ".molakhasat.math",
    english: ".molakhasat.english",
  };

  const modalSelector = modalSelectors[subject];
  const modal = modalSelector ? document.querySelector(modalSelector) : null;
  if (!modal) {
    return;
  }

  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

const molakhasatData = [
  {
    img: "../images/molakhasat/قوانين شدة التيار.jpg",
    title: "قوانين شدة التيار",
    kind: "علوم",
  },
  {
    img: "../images/molakhasat/أنواع التفاعلات.png",
    title: "أنواع التفاعلات",
    kind: "علوم",
  },
  {
    img: "../images/molakhasat/ملخص المعادلات الأسية.png",
    title: "ملخص المعادلات الأسية",
    kind: "رياضيات",
  },
  {
    img: "../images/molakhasat/اسم الفاعل.png",
    title: "اسم الفاعل",
    kind: "لغة عربية",
  },
  {
    img: "../images/molakhasat/اسم المفعول.png",
    title: "اسم المفعول",
    kind: "لغة عربية",
  },
];

function createMolakhas() {
  const olom = document.querySelector(".molakhasat.olom .content");
  const arabic = document.querySelector(".molakhasat.arabic .content");
  const english = document.querySelector(".molakhasat.english .content");
  const derasat = document.querySelector(".molakhasat.derasat .content");
  const math = document.querySelector(".molakhasat.math .content");

  for (let i = 0; i < molakhasatData.length; i++) {
    const card = document.createElement("div");
    card.classList.add("card");

    const top = document.createElement("div");
    top.classList.add("top");

    const img = document.createElement("img");
    img.src = molakhasatData[i].img;
    top.appendChild(img);

    const bottom = document.createElement("div");
    bottom.classList.add("bottom");

    const p = document.createElement("p");
    p.textContent = molakhasatData[i].title;
    bottom.appendChild(p);

    const btns = document.createElement("div");
    btns.classList.add("btns");

    const aInstall = document.createElement("a");
    aInstall.href = molakhasatData[i].img;
    aInstall.classList.add("btn", "download");
    aInstall.download = `${molakhasatData[i].title}.png`;

    const iconDownload = document.createElement("i");
    iconDownload.classList.add("fa-solid", "fa-download");
    aInstall.appendChild(iconDownload);
    btns.appendChild(aInstall);

    const aShow = document.createElement("a");
    aShow.href = molakhasatData[i].img;
    aShow.classList.add("btn", "download");

    const iconShow = document.createElement("i");
    iconShow.classList.add("fa-solid", "fa-eye");
    aShow.appendChild(iconShow);
    btns.appendChild(aShow);

    bottom.appendChild(btns);

    card.appendChild(top);
    card.appendChild(bottom);

    if (molakhasatData[i].note) {
      const note = document.createElement("div");
      note.classList.add("note");
      note.textContent = molakhasatData[i].note;
      card.appendChild(note);
    }

    switch (molakhasatData[i].kind) {
      case "دراسات":
        derasat.appendChild(card);
        break;
      case "لغة عربية":
        arabic.appendChild(card);
        break;
      case "english":
        english.appendChild(card);
        break;
      case "رياضيات":
        math.appendChild(card);
        break;
      case "علوم":
        olom.appendChild(card);
        break;
      default:
        break;
    }
  }
}

createMolakhas();
