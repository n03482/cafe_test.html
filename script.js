
document.addEventListener("DOMContentLoaded", () => {
  /* =========================================
     1. スマホ用ナビゲーション開閉
  ========================================= */
  const menuToggle = document.getElementById("menuToggle");
  const globalNav = document.getElementById("globalNav");
  const navLinks = document.querySelectorAll(".nav-list a");

  if (menuToggle && globalNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = globalNav.classList.toggle("is-open");
      menuToggle.classList.toggle("is-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
    });

    // リンクをクリックしたらメニューを閉じる
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        globalNav.classList.remove("is-open");
        menuToggle.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "メニューを開く");
      });
    });
  }

  /* =========================================
     2. メールアドレスのコピー機能
  ========================================= */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyStatus = document.getElementById("copyStatus");

  if (copyEmailBtn && copyStatus) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "mantaroh@mantaroh.org";

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          // フォールバック処理
          const tempInput = document.createElement("input");
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand("copy");
          document.body.removeChild(tempInput);
        }
        copyStatus.textContent = `「${email}」をコピーしました。`;
      } catch (err) {
        copyStatus.textContent = `コピーできませんでした。${email} を直接ご利用ください。`;
      }
    });
  }

  /* =========================================
     3. スクロール時のふわっと表示
  ========================================= */
  const fadeTargets = document.querySelectorAll(".fade-in");

  if ("IntersectionObserver" in window && fadeTargets.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    fadeTargets.forEach((el) => observer.observe(el));
  } else {
    // 非対応環境では即座に表示
    fadeTargets.forEach((el) => el.classList.add("is-visible"));
  }
});