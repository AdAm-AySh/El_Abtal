(function () {
  const STATE_KEY = "siteModal";
  const MODAL_SELECTOR =
    ".molakhasat, .files, .sources, .final_files, .modals_files, .news";

  function getVisibleModal() {
    return Array.from(document.querySelectorAll(MODAL_SELECTOR)).find(
      (modal) => getComputedStyle(modal).display !== "none",
    );
  }

  function closeVisibleModals() {
    document.querySelectorAll(MODAL_SELECTOR).forEach((modal) => {
      modal.style.display = "none";
    });
    document.body.style.overflow = "";
  }

  function showModal(modal) {
    if (!modal) return;
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  const originalSwitchModals = window.switchModals;
  if (typeof originalSwitchModals === "function") {
    window.switchModals = function (subject) {
      originalSwitchModals(subject);
      const modal = getVisibleModal();
      if (!modal) return;

      const modalSelector = Array.from(modal.classList)
        .map((name) => `.${CSS.escape(name)}`)
        .join("");
      const state = Object.assign({}, history.state, {
        [STATE_KEY]: modalSelector,
      });
      if (!history.state || history.state[STATE_KEY] !== modalSelector) {
        history.pushState(state, "", location.href);
      }
    };
  }

  const originalCloseSubject = window.closeSubject;
  window.closeSubject = function () {
    if (typeof originalCloseSubject === "function") {
      originalCloseSubject();
    } else {
      closeVisibleModals();
    }

    if (history.state && history.state[STATE_KEY]) {
      history.back();
    }
  };

  window.addEventListener("popstate", (event) => {
    const modalSelector = event.state && event.state[STATE_KEY];
    if (modalSelector) {
      const modal = document.querySelector(modalSelector);
      showModal(modal);
    } else {
      closeVisibleModals();
    }
  });

  document.querySelectorAll(".latest-news").forEach((link) => {
    link.addEventListener("click", () => {
      window.setTimeout(() => {
        const news = document.querySelector(".news");
        if (!news || getComputedStyle(news).display === "none") return;
        if (!history.state || !history.state[STATE_KEY]) {
          history.pushState(
            Object.assign({}, history.state, { [STATE_KEY]: ".news" }),
            "",
            location.href,
          );
        }
      }, 0);
    });
  });
})();
