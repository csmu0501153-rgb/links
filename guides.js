/* =========================================================
   Ocean & Yvonne — 攻略清單（由 Google 試算表管理）
   之後新增 / 修改攻略只要改試算表，不用再動這個檔案。
   ========================================================= */
(function () {
  // Google 試算表 ID（試算表需設為「知道連結的任何人都能查看」）
  var SHEET_ID = '12f3SMzGOD-3pMCSmdQTnzL9-UWm7hBeQm2RWgVGYEMA';
  var SHEET_GID = '0'; // 第一個分頁
  var CSV_URL = 'https://docs.google.com/spreadsheets/d/' + SHEET_ID +
    '/gviz/tq?tqx=out:csv&headers=1&gid=' + SHEET_GID;
  var CACHE_KEY = 'oy_guides_v1';

  // 試算表讀不到時使用的備用清單（跟試算表內容一樣即可）
  var DEFAULTS = [
    { key: 'kamakura',   show: 'Y', group: '日本 JAPAN',  title: '鎌倉攻略',       sub: 'Kamakura',   guide: '鎌倉',         desc: '填寫資料後，我們把鎌倉必去景點與路線整理好寄給你，完全免費。', color: 'red',    icon: 'torii' },
    { key: 'iceland',    show: 'Y', group: '北歐 NORDIC', title: '冰島住宿攻略',   sub: 'Iceland',    guide: '冰島住宿',     desc: '填寫資料後，我們會把整理好的冰島各地區住宿推薦與訂房眉角寄給你，完全免費。', color: 'blue', icon: 'mountain' },
    { key: 'lofoten',    show: 'Y', group: '北歐 NORDIC', title: '羅弗敦景點攻略', sub: 'Lofoten',    guide: '羅弗敦景點',   desc: '填寫資料後，我們把羅弗敦必去景點與隱藏版路線整理好寄給你，完全免費。', color: 'sage', icon: 'waves' },
    { key: 'copenhagen', show: 'Y', group: '北歐 NORDIC', title: '哥本哈根行程表', sub: 'Copenhagen', guide: '哥本哈根行程', desc: '填寫資料後，我們把哥本哈根行程表整理好寄給你，完全免費。', color: 'yellow', icon: 'calendar' },
    { key: 'stockholm',  show: 'Y', group: '北歐 NORDIC', title: '斯德哥爾摩景點', sub: 'Stockholm',  guide: '斯德哥爾摩景點', desc: '填寫資料後，我們把斯德哥爾摩必去景點與路線整理好寄給你，完全免費。', color: 'ink', icon: 'house' }
  ];

  // 試算表欄位名稱 → 程式欄位
  var COLS = { 'key': 'key', '顯示': 'show', '分組': 'group', '標題': 'title', '英文': 'sub',
               '攻略名稱': 'guide', '說明': 'desc', '顏色': 'color', '圖示': 'icon' };

  var COLORS = { red: 'sw-red', blue: 'sw-blue', yellow: 'sw-yellow', sage: 'sw-sage', ink: 'sw-ink' };

  function icon(name, dark) {
    var c = dark ? '#24211C' : '#F7F5F0';
    var a = 'stroke="' + c + '" stroke-width="1.8"';
    var p = {
      mountain: '<path d="M3 20l5-9 4 5 3-5 6 9H3z" ' + a + ' stroke-linejoin="round"/>',
      waves:    '<path d="M2 19c3-3 6-5 10-5s7 2 10 5" ' + a + ' stroke-linecap="round"/><path d="M5 13c2-2 4-4 7-4s5 2 7 4" ' + a + ' stroke-linecap="round"/>',
      calendar: '<rect x="3" y="5" width="18" height="16" ' + a + '/><path d="M3 10h18M8 3v4M16 3v4" ' + a + ' stroke-linecap="round"/>',
      house:    '<path d="M4 21V9l8-6 8 6v12" ' + a + ' stroke-linejoin="round"/><path d="M9 21v-6h6v6" ' + a + '/>',
      torii:    '<path d="M2 5c4 1 16 1 20 0M4 9h16M7 5v16M17 5v16" ' + a + ' stroke-linecap="round"/>',
      pin:      '<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" ' + a + ' stroke-linejoin="round"/><circle cx="12" cy="9" r="2.5" ' + a + '/>',
      book:     '<path d="M4 4h6a2 2 0 0 1 2 2v15a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v15a2 2 0 0 1 2-2h6z" ' + a + ' stroke-linejoin="round"/>',
      plane:    '<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" ' + a + ' stroke-linejoin="round"/>',
      train:    '<rect x="5" y="3" width="14" height="14" rx="3" ' + a + '/><path d="M5 10h14M8 21l2-4M16 21l-2-4" ' + a + ' stroke-linecap="round"/><circle cx="9" cy="13.5" r="1" fill="' + c + '"/><circle cx="15" cy="13.5" r="1" fill="' + c + '"/>',
      boat:     '<path d="M3 15h18l-2.5 5h-13z" ' + a + ' stroke-linejoin="round"/><path d="M12 3v12M12 4l6 9h-6" ' + a + ' stroke-linejoin="round"/>',
      bridge:   '<path d="M2 8h20M4 8v12M20 8v12M4 16c3-6 13-6 16 0M9 8v4.5M15 8v4.5" ' + a + ' stroke-linecap="round" stroke-linejoin="round"/>',
      temple:   '<path d="M12 2v3M9 9a3 3.5 0 0 1 6 0M7 9h10M8 9v4M16 9v4M5 13h14M6.5 13v8M17.5 13v8M4 21h16M10.5 21v-4h3v4" ' + a + ' stroke-linecap="round" stroke-linejoin="round"/>',
      mosque:   '<path d="M7 12a5 5 0 0 1 10 0M12 4v3M6 12h12v9H6zM10 21v-3a2 2 0 0 1 4 0v3M3 21V9M21 21V9M2 21h20" ' + a + ' stroke-linecap="round" stroke-linejoin="round"/>',
      palm:     '<path d="M12 21c0-4 .8-8 2-11M14 10c-2-3-6-3-8-1M14 10c1-3 5-4 7-2M14 10c-3 .5-5 2.5-5.5 5.5M14 10c3 .5 4.5 2.5 4.5 5.5M6 21h12" ' + a + ' stroke-linecap="round" stroke-linejoin="round"/>',
      food:     '<path d="M3 12h18a9 8 0 0 1-18 0zM14 3l-4 7M19 4l-6 6" ' + a + ' stroke-linecap="round" stroke-linejoin="round"/>',
      coffee:   '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3v3M12 3v3" ' + a + ' stroke-linecap="round" stroke-linejoin="round"/>',
      camera:   '<rect x="3" y="7" width="18" height="13" ' + a + ' stroke-linejoin="round"/><path d="M8 7l2-3h4l2 3" ' + a + ' stroke-linejoin="round"/><circle cx="12" cy="13.5" r="3.5" ' + a + '/>'
    };
    return '<svg viewBox="0 0 24 24" fill="none">' + (p[name] || p.pin) + '</svg>';
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function parseCSV(text) {
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (q) {
        if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += ch;
      } else if (ch === '"') q = true;
      else if (ch === ',') { row.push(cell); cell = ''; }
      else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); rows.push(row); row = []; cell = '';
      } else cell += ch;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    if (!rows.length) return [];
    var head = rows[0].map(function (h) { return COLS[h.trim()] || COLS[h.trim().toLowerCase()] || null; });
    return rows.slice(1).map(function (r) {
      var o = {};
      head.forEach(function (k, j) { if (k) o[k] = (r[j] || '').trim(); });
      return o;
    }).filter(function (o) { return o.key && o.title; });
  }

  function injectCSS() {
    var css =
      '.g-head{display:flex;align-items:center;gap:8px;width:100%;padding:9px clamp(13px,3.6vw,18px);' +
      'background:rgba(36,33,28,0.045);border-bottom:2px solid var(--line);color:var(--ink);}' +
      '.g-zh{font-family:"Noto Sans TC",sans-serif;font-size:12px;font-weight:700;letter-spacing:0.04em;}' +
      '.g-en{font-family:"Poppins",sans-serif;font-size:9px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:var(--grey);}' +
      '.g-line{flex:1;}' +
      '.g-body .row:last-child{border-bottom:2px solid var(--line);}';
    var s = document.createElement('style');
    s.textContent = css;
    document.head.appendChild(s);
  }

  function render(list) {
    var rows = document.querySelector('.rows');
    if (!rows || typeof FORMS === 'undefined') return;

    list = list.filter(function (g) { return !/^(n|no|否|隱藏|0|false)$/i.test(g.show || ''); });

    // 更新表單設定（彈出視窗會用到）
    list.forEach(function (g) {
      FORMS[g.key] = { title: g.title, guide: g.guide || g.title, desc: g.desc || '', msgRequired: false, submitLabel: '送出申請' };
    });

    // 依試算表順序分組
    var groups = [], byName = {};
    list.forEach(function (g) {
      var name = g.group || '攻略';
      if (!byName[name]) { byName[name] = { name: name, items: [] }; groups.push(byName[name]); }
      byName[name].items.push(g);
    });

    // 移除舊的攻略按鈕（保留 YouTube 和留言）
    Array.prototype.slice.call(rows.children).forEach(function (el) {
      var oc = el.getAttribute('onclick') || '';
      if (el.classList.contains('g') || (el.tagName === 'BUTTON' && oc.indexOf('openSheet') > -1 && oc.indexOf("'contact'") === -1)) el.remove();
    });
    var contact = rows.querySelector('[onclick*="\'contact\'"]');

    groups.forEach(function (grp) {
      var parts = grp.name.split(/\s+/);
      var zh = parts.shift(), en = parts.join(' ');
      var wrap = document.createElement('div');
      wrap.className = 'g';
      var h = '<div class="g-head">' +
        '<span class="g-zh">' + esc(zh) + '</span>' + (en ? '<span class="g-en">' + esc(en) + '</span>' : '') +
        '<span class="g-line"></span></div><div class="g-body">';
      grp.items.forEach(function (g) {
        var color = COLORS[(g.color || '').toLowerCase()] || 'sw-ink';
        h += '<button class="row" onclick="openSheet(\'' + esc(g.key).replace(/\\/g, '') + '\')">' +
          '<div class="row-swatch ' + color + '">' + icon((g.icon || '').toLowerCase(), color === 'sw-yellow') + '</div>' +
          '<div class="row-main"><div class="row-title">' + esc(g.title) + '</div><div class="row-sub">' + esc(g.sub) + '</div></div>' +
          '<div class="row-arrow">→</div></button>';
      });
      wrap.innerHTML = h + '</div>';
      rows.insertBefore(wrap, contact || null);
    });
  }

  function start() {
    injectCSS();
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch (e) {}
    render(cached && cached.length ? cached : DEFAULTS);

    fetch(CSV_URL, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) {
        var list = parseCSV(t);
        if (!list.length) return;
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(list)); } catch (e) {}
        render(list);
      })
      .catch(function () { /* 讀不到就維持目前清單 */ });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
