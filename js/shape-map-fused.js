(function (root) {
  function fused(char, behind, front, opt) {
    opt = opt || {};
    const size = opt.size || 78;
    const y = opt.y || 104;
    const x = opt.x || 70;
    return '<svg viewBox="0 0 140 140" aria-hidden="true">' +
      (behind || "") +
      '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Sarabun, Leelawadee UI, sans-serif" font-size="' + size + '" fill="#2a2118">' + char + "</text>" +
      (front || "") +
      "</svg>";
  }

  const FUSED = {
    "ก": {
      see: "See ก as a chicken: the arch is the beak, the comb sits on top, and there is no loop.",
      shape: fused("ก",
        '<path d="M86 48 L112 40 L90 62 Z" fill="#d4652f" stroke="#3b2716" stroke-width="2"/>',
        '<path d="M48 28 Q56 10 68 26 Q74 8 84 28" fill="#c43b2c" stroke="#3b2716" stroke-width="2"/><circle cx="78" cy="52" r="3.2" fill="#2a2118"/>')
    },
    "ข": {
      see: "See ข as an egg cup: the U holds the egg, and the small head is the cup rim.",
      shape: fused("ข",
        '<ellipse cx="72" cy="72" rx="16" ry="20" fill="#f4d7a1" stroke="#3b2716" stroke-width="2"/>',
        '<ellipse cx="66" cy="64" rx="5" ry="7" fill="#fff6e4" opacity=".8"/>')
    },
    "ฃ": {
      see: "See ฃ as a bottle: the wavy crown is the bottle cap, and the U is the bottle body.",
      shape: fused("ฃ",
        '<rect x="58" y="58" width="24" height="36" rx="6" fill="#cfe3ea" stroke="#3b2716" stroke-width="2"/>',
        '<rect x="60" y="28" width="20" height="10" rx="3" fill="#8a4b16"/><path d="M56 26 Q62 18 70 26 Q78 18 84 26" fill="none" stroke="#8a4b16" stroke-width="3"/>')
    },
    "ค": {
      see: "See ค as a buffalo: the smooth arch is the pair of horns, and the inner loop is the eye.",
      shape: fused("ค",
        "",
        '<path d="M40 42 Q22 18 46 30" fill="none" stroke="#5a3a22" stroke-width="4" stroke-linecap="round"/><path d="M100 42 Q118 18 94 30" fill="none" stroke="#5a3a22" stroke-width="4" stroke-linecap="round"/><circle cx="58" cy="62" r="3" fill="#2a2118"/>')
    },
    "ฅ": {
      see: "See ฅ as a person: the bowl is the body, and the top notch is a mark on the head.",
      shape: fused("ฅ",
        "",
        '<circle cx="70" cy="58" r="10" fill="#f0c9a0" stroke="#3b2716" stroke-width="2"/><circle cx="66" cy="56" r="1.6" fill="#2a2118"/><circle cx="74" cy="56" r="1.6" fill="#2a2118"/><path d="M62 40 L70 28 L78 40" fill="none" stroke="#9d3a2c" stroke-width="3"/>')
    },
    "ฆ": {
      see: "See ฆ as a hanging bell: the extra neck strokes are the crown, and the lower loop is the bell mouth.",
      shape: fused("ฆ",
        '<path d="M46 50 Q46 36 70 34 Q94 36 94 50 V86 Q94 98 70 100 Q46 98 46 86 Z" fill="#d4a017" opacity=".35"/>',
        '<circle cx="70" cy="112" r="5" fill="#8a4b16"/><path d="M70 100 V107" stroke="#8a4b16" stroke-width="2"/>')
    },
    "ง": {
      see: "See ง as a snake: the top loop is the head, the drop is the body, and the flick is the tail.",
      shape: fused("ง",
        "",
        '<circle cx="58" cy="40" r="2.4" fill="#2a2118"/><path d="M48 42 L34 38" stroke="#c43b2c" stroke-width="2"/><path d="M86 96 Q104 104 98 118" fill="none" stroke="#3f7a45" stroke-width="3"/>')
    },
    "จ": {
      see: "See จ as a plate: the curve is the rim, and the bottom loop is the foot of the dish.",
      shape: fused("จ",
        '<ellipse cx="72" cy="58" rx="34" ry="12" fill="#f6efe2" stroke="#3b2716" stroke-width="2"/>',
        '<ellipse cx="72" cy="56" rx="18" ry="6" fill="#e7c48a"/>')
    },
    "ฉ": {
      see: "See ฉ as two cymbals: the left loop is one disc, and the right knot is where the pair meets.",
      shape: fused("ฉ",
        '<circle cx="48" cy="72" r="18" fill="#d4a017" opacity=".45" stroke="#3b2716" stroke-width="2"/><circle cx="92" cy="72" r="18" fill="#d4a017" opacity=".45" stroke="#3b2716" stroke-width="2"/>',
        "")
    },
    "ช": {
      see: "See ช as an elephant: the U is the head, and the rising tail is the trunk.",
      shape: fused("ช",
        '<ellipse cx="48" cy="62" rx="16" ry="20" fill="#c9b8a4" stroke="#3b2716" stroke-width="2"/>',
        '<path d="M96 58 Q118 50 112 28 Q108 18 100 24" fill="none" stroke="#6b5648" stroke-width="5" stroke-linecap="round"/><circle cx="62" cy="58" r="2.6" fill="#2a2118"/>')
    },
    "ซ": {
      see: "See ซ as a chain: the wavy crown is the chain links, and the trunk-like tail stays from ช.",
      shape: fused("ซ",
        "",
        '<circle cx="52" cy="30" r="6" fill="none" stroke="#6b5648" stroke-width="3"/><circle cx="68" cy="26" r="6" fill="none" stroke="#6b5648" stroke-width="3"/><circle cx="84" cy="30" r="6" fill="none" stroke="#6b5648" stroke-width="3"/>')
    },
    "ฌ": {
      see: "See ฌ as a tree: the two stems are trunks, and the wide body holds the canopy.",
      shape: fused("ฌ",
        '<ellipse cx="70" cy="34" rx="36" ry="20" fill="#7aa36a" opacity=".7"/>',
        "",
        { size: 62, y: 108 })
    },
    "ญ": {
      see: "See ญ as a woman: the body is the dress, and the curl underneath is the skirt hem.",
      shape: fused("ญ",
        "",
        '<circle cx="52" cy="28" r="9" fill="#f0c9a0" stroke="#3b2716" stroke-width="2"/><path d="M44 24 Q52 14 62 24" fill="#3b2716"/>',
        { size: 62, y: 100 })
    },
    "ฎ": {
      see: "See ฎ as a headdress: the tall arch is the crown, and the tail hangs like a jewel drop.",
      shape: fused("ฎ",
        "",
        '<path d="M42 36 L52 18 L62 36 L72 18 L82 36 L92 18 L100 36" fill="#d4a017" stroke="#3b2716" stroke-width="2"/><circle cx="78" cy="118" r="5" fill="#9d3a2c"/>',
        { y: 92 })
    },
    "ฏ": {
      see: "See ฏ as a goad: the body is the shaft, and the jagged tail is the pointed tip.",
      shape: fused("ฏ",
        "",
        '<path d="M96 28 L118 12" stroke="#6b5648" stroke-width="3"/><path d="M70 112 L62 124 L78 120 L68 134" fill="none" stroke="#8a4b16" stroke-width="3"/>',
        { y: 90 })
    },
    "ฐ": {
      see: "See ฐ as a pedestal: the small body is the stone, the top curl is the ornament, and the foot is the base.",
      shape: fused("ฐ",
        '<rect x="40" y="108" width="60" height="16" rx="2" fill="#c9b8a4" stroke="#3b2716" stroke-width="2"/>',
        "",
        { y: 92 })
    },
    "ฑ": {
      see: "See ฑ as Montho: the body is ท, and the jagged head is the queen’s crown.",
      shape: fused("ฑ",
        "",
        '<path d="M46 36 L54 18 L62 36 L70 18 L78 36 L86 18 L94 36" fill="#d4a017" stroke="#3b2716" stroke-width="2"/>')
    },
    "ฒ": {
      see: "See ฒ as an elder: the left notch is ต, the right side is ม, and the tall stem is a walking staff.",
      shape: fused("ฒ",
        "",
        '<circle cx="48" cy="30" r="8" fill="#f0c9a0" stroke="#3b2716" stroke-width="2"/><path d="M108 28 V112" stroke="#6b5648" stroke-width="3"/>',
        { size: 60, y: 104 })
    },
    "ณ": {
      see: "See ณ as a novice: two stems stand like a robe, ถ on the left and น on the right.",
      shape: fused("ณ",
        "",
        '<circle cx="50" cy="28" r="8" fill="#f0c9a0" stroke="#3b2716" stroke-width="2"/><path d="M42 26 H58" stroke="#3b2716" stroke-width="2"/>',
        { size: 62, y: 104 })
    },
    "ด": {
      see: "See ด as a child: the bowl is the round face, and the top stays smooth.",
      shape: fused("ด",
        "",
        '<circle cx="62" cy="64" r="2.4" fill="#2a2118"/><circle cx="78" cy="64" r="2.4" fill="#2a2118"/><path d="M64 76 Q70 82 78 76" fill="none" stroke="#9d3a2c" stroke-width="2"/>')
    },
    "ต": {
      see: "See ต as a turtle: the bowl is the shell, and the top notch is the ridge on the shell.",
      shape: fused("ต",
        "",
        '<path d="M58 58 H82 M70 48 V78" stroke="#3f7a45" stroke-width="2"/><circle cx="96" cy="70" r="6" fill="#7aa36a" stroke="#3b2716" stroke-width="2"/><path d="M60 36 L70 22 L80 36" fill="#3f7a45"/>')
    },
    "ถ": {
      see: "See ถ as a bag: the arch is the open sack, and the left loop is the handle knot.",
      shape: fused("ถ",
        '<path d="M48 58 Q48 96 70 100 Q92 96 92 58" fill="#e7c48a" opacity=".45"/>',
        '<path d="M52 40 Q70 22 88 40" fill="none" stroke="#8a4b16" stroke-width="3"/>')
    },
    "ท": {
      see: "See ท as a soldier: the head loop is the helmet, and the body stands down and over.",
      shape: fused("ท",
        "",
        '<path d="M46 40 Q70 18 94 40 H46" fill="#5a6b3a" stroke="#3b2716" stroke-width="2"/><circle cx="58" cy="58" r="2.4" fill="#2a2118"/>')
    },
    "ธ": {
      see: "See ธ as a flag: the top is the waving cloth, and the closed base is the pole foot.",
      shape: fused("ธ",
        "",
        '<path d="M78 36 H112 L100 50 L112 64 H78 Z" fill="#c43b2c" stroke="#3b2716" stroke-width="2"/>')
    },
    "น": {
      see: "See น as a mouse: the head loop is the ear, and the lower curl on the right is the tail.",
      shape: fused("น",
        "",
        '<circle cx="50" cy="28" r="8" fill="#d9c2a8" stroke="#3b2716" stroke-width="2"/><circle cx="78" cy="26" r="8" fill="#d9c2a8" stroke="#3b2716" stroke-width="2"/><path d="M96 86 Q118 92 112 112" fill="none" stroke="#8a6a4a" stroke-width="3"/><circle cx="62" cy="58" r="2.2" fill="#2a2118"/>')
    },
    "บ": {
      see: "See บ as a leaf: the open U is the leaf body, with a vein down the middle.",
      shape: fused("บ",
        '<path d="M48 40 Q70 28 92 44 Q96 78 70 100 Q44 78 48 40 Z" fill="#7aa36a" opacity=".4"/>',
        '<path d="M70 42 V92 M70 58 L84 50 M70 70 L84 64" stroke="#315c32" stroke-width="2"/>')
    },
    "ป": {
      see: "See ป as a fish: the U is the body, and the tall right stem is the dorsal fin.",
      shape: fused("ป",
        "",
        '<circle cx="56" cy="68" r="3" fill="#2a2118"/><path d="M96 36 L118 24 L100 52" fill="#4f93a8" stroke="#3b2716" stroke-width="2"/><path d="M40 78 L24 70 L40 90" fill="#4f93a8" stroke="#3b2716" stroke-width="2"/>')
    },
    "ผ": {
      see: "See ผ as a bee: the inner loop is the head, and the valley is the striped body.",
      shape: fused("ผ",
        "",
        '<ellipse cx="42" cy="70" rx="12" ry="8" fill="#f6efe2" stroke="#3b2716" stroke-width="2"/><ellipse cx="98" cy="70" rx="12" ry="8" fill="#f6efe2" stroke="#3b2716" stroke-width="2"/><path d="M60 78 H80 M62 86 H78" stroke="#2a2118" stroke-width="2"/>')
    },
    "ฝ": {
      see: "See ฝ as a lid: the body is ผ, and the tall stem is the handle rising off the pot.",
      shape: fused("ฝ",
        "",
        '<ellipse cx="70" cy="40" rx="28" ry="8" fill="#c9b8a4" stroke="#3b2716" stroke-width="2"/><rect x="66" y="18" width="8" height="16" rx="3" fill="#8a4b16"/>')
    },
    "พ": {
      see: "See พ as a tray: the zigzag rises to the rim, and the base is the tray foot.",
      shape: fused("พ",
        '<ellipse cx="70" cy="108" rx="36" ry="8" fill="#d4a017" opacity=".45" stroke="#3b2716" stroke-width="2"/>',
        '<circle cx="58" cy="48" r="5" fill="#c43b2c"/><circle cx="74" cy="44" r="5" fill="#e7c48a"/><circle cx="88" cy="50" r="5" fill="#7aa36a"/>')
    },
    "ฟ": {
      see: "See ฟ as a tooth: the body is พ, and the tall stem is the root.",
      shape: fused("ฟ",
        "",
        '<path d="M52 96 Q58 112 64 96 Q70 112 76 96 Q82 112 88 96" fill="#f6efe2" stroke="#3b2716" stroke-width="2"/>')
    },
    "ภ": {
      see: "See ภ as a junk: the outward loop is the sail, and the arch is the hull.",
      shape: fused("ภ",
        "",
        '<path d="M70 28 L70 78 L104 70 Z" fill="#f6efe2" stroke="#3b2716" stroke-width="2"/><path d="M36 100 Q70 116 108 100" fill="none" stroke="#4f93a8" stroke-width="3"/>')
    },
    "ม": {
      see: "See ม as a horse: the head loop is the ear, and the lower loop on the left is the mane.",
      shape: fused("ม",
        "",
        '<path d="M48 30 L42 12 L58 26" fill="#8a6a4a" stroke="#3b2716" stroke-width="2"/><path d="M78 28 L86 10 L90 30" fill="#8a6a4a" stroke="#3b2716" stroke-width="2"/><path d="M40 70 Q28 78 38 92" fill="none" stroke="#5a3a22" stroke-width="3"/><circle cx="62" cy="58" r="2.2" fill="#2a2118"/>')
    },
    "ย": {
      see: "See ย as a giant: the pinched waist is the giant’s body, and the top is the fierce head.",
      shape: fused("ย",
        "",
        '<path d="M50 28 L44 12 L60 24" fill="#9d3a2c"/><path d="M86 28 L96 12 L90 26" fill="#9d3a2c"/><circle cx="62" cy="52" r="2.4" fill="#2a2118"/><circle cx="78" cy="52" r="2.4" fill="#2a2118"/>')
    },
    "ร": {
      see: "See ร as a boat: the S-curve is the hull, and the little hook is the prow.",
      shape: fused("ร",
        '<path d="M28 108 Q70 124 112 108" fill="none" stroke="#4f93a8" stroke-width="4"/>',
        '<path d="M70 30 L70 70 L96 64 Z" fill="#f6efe2" stroke="#3b2716" stroke-width="2"/>')
    },
    "ล": {
      see: "See ล as a monkey: the curl is the tail wrapping across the body.",
      shape: fused("ล",
        "",
        '<circle cx="58" cy="58" r="2.4" fill="#2a2118"/><circle cx="74" cy="58" r="2.4" fill="#2a2118"/><circle cx="42" cy="48" r="7" fill="#c9a27a" stroke="#3b2716" stroke-width="2"/><circle cx="90" cy="48" r="7" fill="#c9a27a" stroke="#3b2716" stroke-width="2"/>')
    },
    "ว": {
      see: "See ว as a ring: the loop and the curve close into a circle, with a gem on top.",
      shape: fused("ว",
        '<circle cx="70" cy="74" r="28" fill="none" stroke="#d4a017" stroke-width="4"/>',
        '<path d="M70 28 L78 40 H62 Z" fill="#4f93a8" stroke="#3b2716" stroke-width="2"/>')
    },
    "ศ": {
      see: "See ศ as a pavilion: the bowl is ค, and the rising flick is the roof tip.",
      shape: fused("ศ",
        "",
        '<path d="M40 48 L70 22 L108 48" fill="#c43b2c" stroke="#3b2716" stroke-width="2"/><path d="M100 40 L118 24" stroke="#8a4b16" stroke-width="3"/>')
    },
    "ษ": {
      see: "See ษ as a seated hermit: the U is บ, and the inner loop is the folded robe.",
      shape: fused("ษ",
        "",
        '<circle cx="70" cy="40" r="9" fill="#f0c9a0" stroke="#3b2716" stroke-width="2"/><path d="M58 36 Q70 24 82 36" fill="#6b5648"/>')
    },
    "ส": {
      see: "See ส as a tiger: the body is ล, and the rising flick is the tiger tail.",
      shape: fused("ส",
        "",
        '<path d="M54 62 H78 M56 72 H76" stroke="#2a2118" stroke-width="2"/><path d="M96 40 L116 20" stroke="#c47a22" stroke-width="4"/><path d="M50 36 L56 24 L62 36" fill="#c47a22"/>')
    },
    "ห": {
      see: "See ห as a treasure chest: the body is ท, and the extra top-right loop is the lid clasp.",
      shape: fused("ห",
        '<rect x="40" y="96" width="60" height="22" rx="3" fill="#c9a15a" stroke="#3b2716" stroke-width="2"/>',
        '<circle cx="96" cy="40" r="8" fill="none" stroke="#d4a017" stroke-width="3"/><rect x="64" y="102" width="12" height="8" rx="1" fill="#8a4b16"/>')
    },
    "ฬ": {
      see: "See ฬ as a kite: the body is พ, and the top-right curl is the string.",
      shape: fused("ฬ",
        "",
        '<path d="M70 18 L92 40 L70 62 L48 40 Z" fill="#c43b2c" opacity=".55" stroke="#3b2716" stroke-width="2"/><path d="M108 36 Q124 58 112 86" fill="none" stroke="#8a4b16" stroke-width="2"/>')
    },
    "อ": {
      see: "See อ as a basin: the bowl holds water, and the inner loop is the near rim.",
      shape: fused("อ",
        '<ellipse cx="70" cy="78" rx="22" ry="8" fill="#7eb7c4" opacity=".7"/>',
        "")
    },
    "ฮ": {
      see: "See ฮ as an owl: the bowl is อ, and the top flourish is the pair of ear tufts.",
      shape: fused("ฮ",
        "",
        '<circle cx="58" cy="64" r="7" fill="#f6efe2" stroke="#3b2716" stroke-width="2"/><circle cx="82" cy="64" r="7" fill="#f6efe2" stroke="#3b2716" stroke-width="2"/><circle cx="58" cy="64" r="2.4" fill="#2a2118"/><circle cx="82" cy="64" r="2.4" fill="#2a2118"/><path d="M50 36 L42 16 M90 36 L102 16" stroke="#6b5648" stroke-width="3"/>')
    }
  };

  root.SHAPE_MAP_FUSED = FUSED;
})(typeof globalThis !== "undefined" ? globalThis : this);
