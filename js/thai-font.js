(function () {
  var fonts = [
    { id: "sarabun", label: "Sarabun", stack: 'Sarabun, "Leelawadee UI", "Noto Sans Thai", sans-serif' },
    { id: "noto", label: "Noto Sans Thai", stack: '"Noto Sans Thai", Sarabun, sans-serif' },
    { id: "kanit", label: "Kanit", stack: "Kanit, Sarabun, sans-serif" },
    { id: "prompt", label: "Prompt", stack: "Prompt, Sarabun, sans-serif" },
    { id: "leelawadee", label: "Leelawadee UI", stack: '"Leelawadee UI", Sarabun, sans-serif' },
    { id: "angsana", label: "Angsana New", stack: '"Angsana New", "AngsanaUPC", Sarabun, serif' },
    { id: "browallia", label: "Browallia New", stack: '"Browallia New", "BrowalliaUPC", Sarabun, serif' },
    { id: "cordia", label: "Cordia New", stack: '"Cordia New", "CordiaUPC", Sarabun, serif' }
  ];
  var key = "thai-font";

  function find(id) {
    for (var i = 0; i < fonts.length; i++) {
      if (fonts[i].id === id) return fonts[i];
    }
    return fonts[0];
  }

  var saved = "sarabun";
  try { saved = localStorage.getItem(key) || saved; } catch (e) {}
  var chosen = find(saved);
  document.documentElement.style.setProperty("--thai-font", chosen.stack);

  function mount() {
    var top = document.querySelector(".top");
    if (!top || document.getElementById("thai-font")) return;
    var label = document.createElement("label");
    label.className = "font-pick";
    label.appendChild(document.createTextNode("Font"));
    var select = document.createElement("select");
    select.id = "thai-font";
    select.setAttribute("aria-label", "Thai font");
    fonts.forEach(function (font) {
      var option = document.createElement("option");
      option.value = font.id;
      option.textContent = font.label;
      if (font.id === chosen.id) option.selected = true;
      select.appendChild(option);
    });
    select.addEventListener("change", function () {
      var next = find(select.value);
      document.documentElement.style.setProperty("--thai-font", next.stack);
      try { localStorage.setItem(key, next.id); } catch (e) {}
    });
    label.appendChild(select);
    top.appendChild(label);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
