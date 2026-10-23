/* =========================================================
   Ocean & Yvonne — 晨曦主題（光暈 + 微互動 + 手機 / 電腦 RWD）
   在 index.html 的 </body> 前加：<script src="theme.js"></script>
   拿掉這一行就會回到原本的樣式。
   ========================================================= */
(function () {
  var mm = function (q) { return window.matchMedia && window.matchMedia(q).matches; };
  var reduce = mm('(prefers-reduced-motion: reduce)');
  var fine = mm('(hover: hover) and (pointer: fine)');

  var css = `
.dawn{
  --ink:#2E3754; --ink-soft:#66708F; --peach:#F4A27E; --blush:#F2B8C6; --gold:#F5C46A; --sky:#8FB6E6;
  --glass:rgba(255,255,255,.42); --glass-hi:rgba(255,255,255,.62); --edge:rgba(255,255,255,.75);
}
html.dawn,.dawn body{height:auto}
.dawn body{
  min-height:100vh;min-height:100svh;
  background:linear-gradient(180deg,#B9D3F1 0%,#CFD5F3 22%,#E8D3EC 42%,#F8D5D1 62%,#FCE1C4 80%,#FFF1DA 100%) fixed;
  color:var(--ink); overflow-x:hidden;
}
.dawn body::before{
  background:
    radial-gradient(ellipse 80% 45% at 50% 100%,rgba(255,236,190,.75),transparent 70%),
    repeating-conic-gradient(from -2deg at 50% 110%,rgba(255,255,255,.16) 0deg 3deg,transparent 3deg 11deg);
  background-size:auto;
  -webkit-mask-image:linear-gradient(to top,#000 5%,transparent 75%);mask-image:linear-gradient(to top,#000 5%,transparent 75%);
}
.ss-sun{position:fixed;left:50%;bottom:-34vmin;width:80vmin;height:80vmin;margin-left:-40vmin;border-radius:50%;z-index:0;pointer-events:none;
  background:radial-gradient(circle,#FFFDF3 0%,#FFF0C8 20%,rgba(255,214,160,.65) 40%,rgba(255,190,170,.22) 58%,transparent 70%);
  filter:blur(4px);animation:ssRise 2.4s cubic-bezier(.2,.8,.2,1) both,ssBreath 8s 2.4s ease-in-out infinite;}
.ss-halo{position:fixed;left:50%;bottom:-50vmin;width:150vmin;height:150vmin;margin-left:-75vmin;border-radius:50%;z-index:0;pointer-events:none;
  background:radial-gradient(circle,rgba(255,230,200,.45),transparent 60%);animation:ssBreath 10s ease-in-out infinite reverse;}
.ss-mist{position:fixed;left:-10%;right:-10%;bottom:0;height:28vh;z-index:0;pointer-events:none;
  background:linear-gradient(to top,rgba(255,250,242,.85),rgba(255,250,242,0));filter:blur(8px)}
@keyframes ssRise{from{transform:translateY(12vmin);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes ssBreath{0%,100%{scale:1;opacity:.95}50%{scale:1.05;opacity:1}}
.ss-motes{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.ss-motes i{position:absolute;bottom:-10px;border-radius:50%;opacity:0;
  background:radial-gradient(circle,rgba(255,255,255,1),rgba(255,240,220,0) 70%);animation:ssFloat linear infinite}
@keyframes ssFloat{0%{transform:translate(0,0);opacity:0}15%{opacity:.9}85%{opacity:.7}100%{transform:translate(var(--dx),-105vh);opacity:0}}

.dawn .wrap{max-width:420px;border:1px solid var(--edge);border-radius:28px;overflow:hidden;
  background:linear-gradient(165deg,rgba(255,255,255,.62),rgba(255,255,255,.34) 55%,rgba(255,244,236,.5));
  -webkit-backdrop-filter:blur(20px) saturate(1.3);backdrop-filter:blur(20px) saturate(1.3);
  box-shadow:0 30px 70px -25px rgba(110,90,140,.35),0 1px 0 rgba(255,255,255,.9) inset,0 0 70px -15px rgba(255,200,150,.5);
  transition:transform .5s cubic-bezier(.2,.8,.2,1);animation:ssWrapIn .8s cubic-bezier(.22,.9,.36,1) both;}
@keyframes ssWrapIn{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}
.dawn .wrap::after{content:'';position:absolute;inset:0;pointer-events:none;border-radius:inherit;
  background:radial-gradient(460px circle at var(--cx,50%) var(--cy,0%),rgba(255,255,255,.45),transparent 45%)}
.dawn .band{height:3px;border:none;background:linear-gradient(90deg,transparent,var(--sky),var(--blush),var(--gold),transparent)}
.dawn .band span{display:none}

.dawn .profile{border-bottom:1px solid rgba(120,110,160,.14)}
.dawn .avatar{border:none;border-radius:50%;overflow:visible;padding:3px;
  background:conic-gradient(from var(--ang,0deg),#FFE6A8,#F4A27E,#F2B8C6,#8FB6E6,#FFE6A8);animation:ssSpin 10s linear infinite;
  box-shadow:0 0 22px rgba(255,200,150,.6)}
.dawn .avatar img,.dawn .avatar svg{border-radius:50%;border:2px solid #fff}
@property --ang{syntax:'<angle>';inherits:false;initial-value:0deg}
@keyframes ssSpin{to{--ang:360deg}}
.dawn .p-name{background:linear-gradient(100deg,#2E3754 15%,#7A6FA8 45%,#E08A6A 65%,#2E3754 90%);background-size:220% 100%;
  -webkit-background-clip:text;background-clip:text;color:transparent;animation:ssShine 8s ease-in-out infinite}
@keyframes ssShine{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.dawn .p-bio{color:var(--ink-soft)}

.dawn .rows{padding:14px 14px 8px;display:flex;flex-direction:column;gap:10px}
.dawn .row,.dawn .row:last-child,.dawn .g-body .row:last-child{border:1px solid rgba(255,255,255,.8);border-radius:16px;overflow:hidden;position:relative;isolation:isolate;
  background:linear-gradient(135deg,var(--glass-hi),var(--glass));color:var(--ink);
  box-shadow:0 4px 14px -8px rgba(110,90,140,.25);
  transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,background .35s;
  opacity:0;translate:0 10px;animation:ssIn .6s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--i,0) * 55ms + 150ms)}
@keyframes ssIn{to{opacity:1;translate:0 0}}
.dawn .row::before{content:'';position:absolute;inset:0;z-index:-1;opacity:0;transition:opacity .3s;
  background:radial-gradient(220px circle at var(--mx,50%) var(--my,50%),rgba(255,226,180,.55),transparent 60%)}
.dawn .row::after{content:'';position:absolute;top:0;bottom:0;left:-60%;width:45%;z-index:-1;pointer-events:none;
  background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-18deg);transition:left .8s ease}
.dawn .row:active{transform:scale(.985)}
@media (hover:hover){
  .dawn .row:hover{background:linear-gradient(135deg,rgba(255,255,255,.85),rgba(255,248,240,.6));transform:translateY(-2px);
    box-shadow:0 14px 30px -12px rgba(110,90,140,.4),0 0 24px -6px rgba(255,190,140,.6)}
  .dawn .row:hover::before{opacity:1}
  .dawn .row:hover::after{left:120%}
  .dawn .row:hover .row-swatch::before{transform:translate(-50%,-50%) scale(1.1)}
  .dawn .row:hover .row-arrow{transform:translateX(4px)}
}
.dawn .row-swatch{border:none;width:clamp(46px,12vw,54px);background:none!important;position:relative}
.dawn .row-swatch::before{content:'';position:absolute;width:34px;height:34px;border-radius:50%;left:50%;top:50%;transform:translate(-50%,-50%);
  background:var(--sw);box-shadow:0 4px 14px var(--swg),inset 0 1px 0 rgba(255,255,255,.6);transition:transform .35s}
.dawn .row-swatch svg{position:relative;width:16px;height:16px}
.dawn .row-swatch svg *{stroke:#fff}
.dawn .row-swatch svg [fill]:not([fill="none"]){fill:#fff}
.dawn .sw-red{--sw:linear-gradient(140deg,#FFC3A8,#F28A7E);--swg:rgba(242,138,126,.5)}
.dawn .sw-blue{--sw:linear-gradient(140deg,#B6D3F5,#7AA2DB);--swg:rgba(122,162,219,.5)}
.dawn .sw-yellow{--sw:linear-gradient(140deg,#FFE6A6,#F2B655);--swg:rgba(242,182,85,.55)}
.dawn .sw-sage{--sw:linear-gradient(140deg,#C8E8D8,#86BFA6);--swg:rgba(134,191,166,.5)}
.dawn .sw-ink{--sw:linear-gradient(140deg,#B8B5E4,#7D7BB8);--swg:rgba(125,123,184,.5)}
.dawn .row-swatch:not([class*="sw-"]){--sw:linear-gradient(140deg,#F8CFDB,#E59AB2);--swg:rgba(229,154,178,.5)}
.dawn .row-title{color:var(--ink);font-weight:500}
.dawn .row-sub{color:var(--ink-soft)}
.dawn .row-arrow{border:none;color:#D9876A;transition:transform .35s cubic-bezier(.2,.8,.2,1)}

.dawn .g{display:flex;flex-direction:column;gap:10px;margin-top:4px}
.dawn .g-body{display:flex;flex-direction:column;gap:10px}
.dawn .g-head{background:none;border:none;padding:4px 4px 0;gap:8px}
.dawn .g-zh{color:var(--ink);letter-spacing:.14em;font-size:12px}
.dawn .g-en{color:#C98A75;letter-spacing:.2em}
.dawn .g-line{flex:1;height:1px;background:linear-gradient(90deg,rgba(201,138,117,.45),transparent)}

.dawn .foot{background:none;border-top:1px solid rgba(120,110,160,.14);color:var(--ink-soft);margin-top:6px}
.dawn .foot-dots i{border:none;border-radius:50%}

.dawn .modal-overlay{background:rgba(120,110,160,.28);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.dawn .modal-sheet{border:1px solid var(--edge);border-bottom:none;border-radius:28px 28px 0 0;color:var(--ink);
  background:linear-gradient(180deg,#FFFFFF 0%,#FFF5EE 100%);box-shadow:0 -20px 60px -15px rgba(240,170,140,.5)}
.dawn .sheet-band{height:4px;border:none;background:linear-gradient(90deg,var(--sky),var(--blush),var(--gold))}
.dawn .sheet-band span{display:none}
.dawn .sheet-header{border-bottom:1px solid rgba(120,110,160,.14)}
.dawn .sheet-title{color:var(--ink)}
.dawn .form-desc{border-left-color:var(--peach)!important}
.dawn .sheet-close{border:1px solid rgba(120,110,160,.3);border-radius:50%;color:var(--ink)}
.dawn .sheet-close:hover{background:linear-gradient(140deg,var(--peach),var(--blush));color:#fff;border-color:transparent}
.dawn .form-input{border:1px solid rgba(120,110,160,.22)!important;border-radius:12px;background:rgba(255,255,255,.85);transition:box-shadow .25s,border-color .25s}
.dawn .form-input:focus{border-color:var(--peach)!important;box-shadow:0 0 0 4px rgba(244,162,126,.2);outline:none}
.dawn .submit-btn,.dawn .s-yt-btn{border:none;border-radius:14px;color:#fff;background:linear-gradient(120deg,#8FB6E6,#E8A3C0 50%,#F4A27E);
  background-size:180% 100%;box-shadow:0 10px 24px -10px rgba(230,140,140,.7);transition:background-position .5s,transform .2s,box-shadow .3s}
.dawn .submit-btn:hover,.dawn .s-yt-btn:hover{background:linear-gradient(120deg,#8FB6E6,#E8A3C0 50%,#F4A27E);background-size:180% 100%;
  background-position:100% 0;transform:translateY(-1px)}
.dawn .sheet-success{border:1px solid rgba(244,162,126,.35);border-radius:16px;background:rgba(255,228,205,.4)}

.ss-ripple{position:absolute;border-radius:50%;pointer-events:none;z-index:-1;transform:scale(0);
  background:radial-gradient(circle,rgba(255,230,190,.8),rgba(255,230,190,0) 70%);animation:ssRipple .6s ease-out forwards}
@keyframes ssRipple{to{transform:scale(1);opacity:0}}

@media (max-width:480px){
  .dawn .wrap{border-radius:24px}
  .dawn .rows{padding:12px 12px 6px;gap:9px}
  .dawn .g,.dawn .g-body{gap:9px}
  .ss-sun{width:110vmin;height:110vmin;margin-left:-55vmin;bottom:-50vmin}
}
@media (min-width:760px){
  .dawn .wrap{max-width:720px}
  .dawn .profile{padding:34px 36px 28px;gap:22px}
  .dawn .avatar{width:88px;height:88px}
  .dawn .p-name{font-size:26px}
  .dawn .p-bio{font-size:13.5px}
  .dawn .rows{padding:22px 26px 12px;gap:12px}
  .dawn .g{gap:12px;margin-top:8px}
  .dawn .g-body{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .dawn .row-main{padding:16px 18px}
  .dawn .foot{padding:16px 36px}
}

@media (prefers-reduced-motion: reduce){
  .dawn *,.ss-sun,.ss-halo{animation:none!important;transition:none!important}
  .dawn .row,.dawn .wrap{opacity:1;translate:none}
  .ss-motes{display:none}
}`;

  function init() {
    document.documentElement.classList.add('dawn');
    var s = document.createElement('style');
    s.textContent = css;
    document.head.appendChild(s);

    var halo = document.createElement('div'); halo.className = 'ss-halo';
    var sun = document.createElement('div'); sun.className = 'ss-sun';
    var mist = document.createElement('div'); mist.className = 'ss-mist';
    var motes = document.createElement('div'); motes.className = 'ss-motes';
    if (!reduce) {
      var n = window.innerWidth < 480 ? 14 : 24;
      for (var i = 0; i < n; i++) {
        var m = document.createElement('i');
        var size = 2 + Math.random() * 6;
        m.style.cssText = 'left:' + (Math.random() * 100) + '%;width:' + size + 'px;height:' + size + 'px;' +
          'animation-duration:' + (16 + Math.random() * 18) + 's;animation-delay:' + (-Math.random() * 34) + 's;' +
          '--dx:' + (Math.random() * 120 - 60) + 'px;';
        motes.appendChild(m);
      }
    }
    [motes, mist, sun, halo].forEach(function (el) { document.body.prepend(el); });

    function stagger() {
      var rows = document.querySelectorAll('.rows .row');
      for (var i = 0; i < rows.length; i++) rows[i].style.setProperty('--i', i);
    }
    stagger();
    var rowsEl = document.querySelector('.rows');
    if (rowsEl && window.MutationObserver) new MutationObserver(stagger).observe(rowsEl, { childList: true, subtree: true });

    var wrap = document.querySelector('.wrap');

    if (fine && !reduce) {
      document.addEventListener('pointermove', function (e) {
        var row = e.target.closest && e.target.closest('.row');
        if (row) {
          var r = row.getBoundingClientRect();
          row.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          row.style.setProperty('--my', (e.clientY - r.top) + 'px');
        }
        if (wrap) {
          var w = wrap.getBoundingClientRect();
          var px = (e.clientX - w.left) / w.width, py = (e.clientY - w.top) / w.height;
          wrap.style.setProperty('--cx', (px * 100) + '%');
          wrap.style.setProperty('--cy', (py * 100) + '%');
          var inside = px >= 0 && px <= 1 && py >= 0 && py <= 1;
          wrap.style.transform = inside
            ? 'perspective(1400px) rotateX(' + ((0.5 - py) * 2.4) + 'deg) rotateY(' + ((px - 0.5) * 3) + 'deg)'
            : '';
        }
        sun.style.translate = ((e.clientX / window.innerWidth - 0.5) * 16) + 'px 0';
      });
    }

    document.addEventListener('pointerdown', function (e) {
      if (reduce) return;
      var row = e.target.closest && e.target.closest('.row');
      if (!row) return;
      var r = row.getBoundingClientRect();
      var d = Math.max(r.width, r.height) * 1.2;
      var rp = document.createElement('span');
      rp.className = 'ss-ripple';
      rp.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px;';
      row.appendChild(rp);
      setTimeout(function () { rp.remove(); }, 650);
    });

    if (!fine && !reduce) {
      window.addEventListener('scroll', function () {
        sun.style.translate = '0 ' + (window.scrollY * -0.12) + 'px';
      }, { passive: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
