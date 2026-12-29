(function () {
  if (document.getElementById("site-nav")) return;

  var groups = [
    {
      title: "Index",
      items: [
        ["index.html", "Home · 首頁", "All pages"]
      ]
    },
    {
      title: "Workshops · 綜合",
      items: [
        ["integrated-tone-vocab.html", "聲調詞彙板", "Tone and vocabulary workshop"],
        ["integrated-translation-vocab.html", "英泰詞彙", "Translation vocabulary"]
      ]
    },
    {
      title: "Seven designs · 七個設計",
      items: [
        ["01-card-box.html", "01 Card Box", "認符號 · กล่องการ์ด"],
        ["02-class-board.html", "02 Class Board", "聲調規則 · แผงวรรณยุกต์"],
        ["03-listening-room.html", "03 Listening Room", "聽辨 · ห้องฟัง"],
        ["04-sinitic-bridge.html", "04 中文助攻", "普通话 · 廣東話 · 潮州話"],
        ["05-one-morning.html", "05 One Morning", "讀句子 · เช้าวันหนึ่ง"],
        ["06-syllable-bench.html", "06 Syllable Bench", "元音座位 · ม้านั่งพยางค์"],
        ["07-picture-market.html", "07 Picture Market", "看圖識詞 · ตลาดภาพ"]
      ]
    },
    {
      title: "Charts and stories · 圖表故事",
      items: [
        ["matrix.html", "44 × 5 matrix", "Consonants and tones"],
        ["story.html", "Picture story", "一日廟會"],
        ["story-top-20.html", "Top 20", "River picture"],
        ["story-remaining-24.html", "Remaining 24", "Temple picture"],
        ["story-shape-map.html", "Shape map", "44 consonant families"],
        ["story-shape-map-new.html", "Shape map new", "Memory shapes"]
      ]
    }
  ];

  function currentFile() {
    var path = location.pathname.replace(/\/+$/, "");
    var name = path.split("/").pop() || "";
    name = name.replace(/\.html$/i, "");
    if (!name || name === "index") return "index.html";
    return name + ".html";
  }

  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "css/site-nav.css?v=1";
  document.head.appendChild(css);

  var here = currentFile();
  var html = '<a class="brand" href="index.html"><b>lang-thai-01</b><span>Thai alphabet · <em lang="th">เรียนอักษรไทย</em></span></a>';
  groups.forEach(function (group) {
    html += "<h2>" + group.title + "</h2><nav>";
    group.items.forEach(function (item) {
      var current = item[0] === here ? ' aria-current="page"' : "";
      html += '<a class="item" href="' + item[0] + '"' + current + "><strong>" + item[1] + "</strong><small>" + item[2] + "</small></a>";
    });
    html += "</nav>";
  });

  var button = document.createElement("button");
  button.className = "site-nav-btn";
  button.type = "button";
  button.id = "site-nav-btn";
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", "site-nav");
  button.textContent = "Menu · 目錄";

  var nav = document.createElement("aside");
  nav.className = "site-nav";
  nav.id = "site-nav";
  nav.setAttribute("aria-label", "Site pages");
  nav.innerHTML = html;

  document.body.classList.add("has-site-nav");
  document.body.insertBefore(nav, document.body.firstChild);
  document.body.insertBefore(button, document.body.firstChild);

  button.addEventListener("click", function () {
    var open = document.body.classList.toggle("nav-open");
    button.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();
