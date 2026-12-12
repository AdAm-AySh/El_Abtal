const newsData = [
  {
    img: new URL(
      "../images/news/مواعيد امتحانات الترم الأول.png",
      document.currentScript.src,
    ).href,
    title: "مواعيد امتحانات الترم الأول",
  },
  {
    img: new URL(
      "../images/news/إلغاء نصوص الاستماع.png",
      document.currentScript.src,
    ).href,
    title: "إلغاء نصوص الاستماع",
  },
];

function createNews() {
  const news = document.querySelector(".news .content");

  for (let i = 0; i < newsData.length; i++) {
    const card = document.createElement("div");
    card.classList.add("card");

    const top = document.createElement("div");
    top.classList.add("top");

    const img = document.createElement("img");
    img.src = newsData[i].img;
    top.appendChild(img);

    const bottom = document.createElement("div");
    bottom.classList.add("bottom");

    const p = document.createElement("p");
    p.textContent = newsData[i].title;
    bottom.appendChild(p);

    const btns = document.createElement("div");
    btns.classList.add("btns");

    const aInstall = document.createElement("a");
    aInstall.href = newsData[i].img;
    aInstall.classList.add("btn", "download");
    aInstall.download = `${newsData[i].title}.jpg`;

    const iconDownload = document.createElement("i");
    iconDownload.classList.add("fa-solid", "fa-download");
    aInstall.appendChild(iconDownload);
    btns.appendChild(aInstall);

    const aShow = document.createElement("a");
    aShow.href = newsData[i].img;
    aShow.classList.add("btn", "download");

    const iconShow = document.createElement("i");
    iconShow.classList.add("fa-solid", "fa-eye");
    aShow.appendChild(iconShow);
    btns.appendChild(aShow);

    bottom.appendChild(btns);

    card.appendChild(top);
    card.appendChild(bottom);
    if (newsData[i].note) {
      const note = document.createElement("p");
      note.classList.add("note");
      note.textContent = newsData[i].note;
      card.appendChild(note);
    }

    news.appendChild(card);
  }
}

function closeSubject() {
  document.querySelectorAll(".molakhasat").forEach((one) => {
    one.style.display = "none";
  });

  document
    .querySelectorAll(".files, .sources, .final_files, .news, .modals_files")
    .forEach((modal) => {
      modal.style.display = "none";
    });

  document.body.style.overflow = "auto";
}

document.querySelectorAll(".latest-news").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const news = document.querySelector(".news");
    news.style.display = "block";
    document.body.style.overflow = "hidden";
  });
});

createNews();
