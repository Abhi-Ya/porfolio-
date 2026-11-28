document.addEventListener("DOMContentLoaded", function () {
  var htmlElement = document.documentElement;
  var themeToggleBtn = document.getElementById("theme-toggle");
  var themeToggleIcon = document.getElementById("theme-toggle-icon");
  var themeToggleText = document.getElementById("theme-toggle-text");

  // ไอคอน SVG แบบเส้นบางสำหรับปุ่มสลับโหมดสี
  var moonIconSvg =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>' +
    "</svg>";

  var sunIconSvg =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="12" cy="12" r="4"></circle>' +
    '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>' +
    "</svg>";

  // แก้ไขเอง: กำหนดโหมดเริ่มต้นเมื่อเปิดหน้าใหม่ ("light" หรือ "dark")
  var currentTheme = "light";

  function applyTheme(theme) {
    currentTheme = theme;
    htmlElement.setAttribute("data-bs-theme", theme);

    var isDark = theme === "dark";
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute("aria-pressed", String(isDark));
    }
    if (themeToggleIcon && themeToggleText) {
      themeToggleIcon.innerHTML = isDark ? sunIconSvg : moonIconSvg;
      // แก้ไขเอง: ข้อความบนปุ่มสลับโหมดสี
      themeToggleText.textContent = isDark ? "โหมดสว่าง" : "โหมดมืด";
    }
  }

  applyTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
      var nextTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  // ปุ่มคัดลอกอีเมลในส่วนติดต่อ
  var copyEmailBtn = document.getElementById("copy-email-btn");
  var copyEmailText = document.getElementById("copy-email-text");
  var contactEmailLink = document.getElementById("contact-email");

  if (copyEmailBtn && copyEmailText && contactEmailLink) {
    copyEmailBtn.addEventListener("click", function () {
      var emailText = contactEmailLink.textContent.trim();

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(emailText).then(function () {
          copyEmailText.textContent = "คัดลอกแล้ว";
          setTimeout(function () {
            copyEmailText.textContent = "คัดลอกอีเมล";
          }, 2000);
        }).catch(function () {
          copyEmailText.textContent = "กรุณาคัดลอกเอง";
        });
      }
    });
  }

  // ปิดเมนูบนหน้าจอมือถืออัตโนมัติหลังคลิกลิงก์นำทาง
  var mainNav = document.getElementById("mainNav");
  var navLinks = document.querySelectorAll("#mainNav .nav-link");

  if (mainNav && typeof bootstrap !== "undefined") {
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (mainNav.classList.contains("show")) {
          var bsCollapse = bootstrap.Collapse.getOrCreateInstance(mainNav);
          bsCollapse.hide();
        }
      });
    });
  }
});
