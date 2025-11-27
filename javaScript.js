const acc = document.querySelectorAll(".accordion");

acc.forEach((element) => {
  element.addEventListener("click", function () {
    this.classList.toggle("active");
    const panel = this.nextElementSibling;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});

// const accordions = document.querySelectorAll(".accordion");

// accordions.forEach((btn) => {
//   btn.addEventListener("click", function () {
//     const panel = this.nextElementSibling;
//     const isOpen = panel.style.maxHeight; // آیا همین الان بازه؟

//     // 🔻 اول همه‌ی آکاردئون‌های دیگه رو ببند
//     accordions.forEach((otherBtn) => {
//       if (otherBtn !== this) {
//         otherBtn.classList.remove("active");
//         const otherPanel = otherBtn.nextElementSibling;
//         otherPanel.style.maxHeight = null;
//       }
//     });

//     // 🔻 حالا خودِ همینی که کلیک شد رو تنظیم کن
//     if (isOpen) {
//       // اگر باز بوده → ببندش
//       this.classList.remove("active");
//       panel.style.maxHeight = null;
//     } else {
//       // اگر بسته بوده → بازش کن
//       this.classList.add("active");
//       panel.style.maxHeight = panel.scrollHeight + "px";
//     }
//   });
// });
