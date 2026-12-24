var btn = document.getElementById("menu-btn");
var nav = document.getElementById("mobile-nav");
var iconOpen = document.getElementById("icon-open");
var iconClose = document.getElementById("icon-close");
if (btn && nav) {
  btn.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("hidden") === false;
    btn.setAttribute("aria-expanded", String(isOpen));
    btn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    iconOpen.classList.toggle("hidden", isOpen);
    iconClose.classList.toggle("hidden", !isOpen);
  });
}
var on = "h-10 bg-ink px-3 text-sm text-paper";
var off = "h-10 border border-line bg-card px-3 text-sm text-muted hover:text-ink";
document.querySelectorAll("[data-filter]").forEach(function (tab) {
  tab.addEventListener("click", function () {
    var area = tab.getAttribute("data-filter");
    document.querySelectorAll("[data-filter]").forEach(function (other) {
      var selected = other === tab;
      other.setAttribute("aria-selected", String(selected));
      other.className = selected ? on : off;
    });
    document.querySelectorAll("[data-area]").forEach(function (row) {
      var show = area === "All" || row.getAttribute("data-area") === area;
      row.classList.toggle("hidden", !show);
    });
  });
});
