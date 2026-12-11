/* 每日熱門主題：日夜模式切換鈕。
   預設跟隨系統；按下去切換到另一種並記在 localStorage，
   之後每一頁、每一天都沿用使用者的選擇。 */
(function () {
  var KEY = "daily-hot-theme";
  var root = document.documentElement;
  var mq = window.matchMedia("(prefers-color-scheme: dark)");

  function effective() {
    if (root.dataset.theme === "dark" || root.dataset.theme === "light") {
      return root.dataset.theme;
    }
    return mq.matches ? "dark" : "light";
  }

  var btn = document.createElement("button");
  btn.id = "theme-toggle";
  btn.type = "button";
  btn.setAttribute("aria-label", "切換日夜模式");

  function render() {
    var now = effective();
    btn.textContent = now === "dark" ? "☀️ 日間模式" : "🌙 夜間模式";
    btn.setAttribute("aria-pressed", now === "dark" ? "true" : "false");
    btn.title = now === "dark" ? "切換到日間模式" : "切換到夜間模式";
  }

  btn.addEventListener("click", function () {
    var next = effective() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch (e) {}
    render();
  });

  if (mq.addEventListener) mq.addEventListener("change", render);

  function mount() {
    document.body.appendChild(btn);
    render();
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
