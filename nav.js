/* DCS Verify — shared header. One source of truth for the nav across every page.
   Each page carries <div id="dcs-nav"></div> + this script; the markup below is
   injected identically everywhere, with the current page's link highlighted. */
(function(){
  var links = [
    { href:'verify.html',          label:'Verify' },
    { href:'explorer.html',        label:'Explorer' },
    { href:'registry.html',        label:'Registry' },
    { href:'trust-landscape.html', label:'Trust Landscape' },
    { href:'compliance.html',      label:'Compliance' },
    { href:'docs.html',            label:'Docs' },
    { href:'pricing.html',         label:'Pricing' }
  ];
  var cta = { href:'dashboard.html', label:'Issuer console' };

  var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (here === '') here = 'index.html';

  var css = '<style>'
    + '.dcsnav{position:sticky;top:0;z-index:50;border-bottom:1px solid #1f1f29;background:rgba(10,10,15,.82);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}'
    + '.dcsnav .in{max-width:1480px;margin:0 auto;padding:0 24px;height:62px;display:flex;align-items:center;justify-content:space-between;gap:18px}'
    + '.dcsnav .b{display:flex;align-items:center;gap:10px;text-decoration:none;white-space:nowrap}'
    + '.dcsnav .b .mk{width:34px;height:34px;object-fit:contain;display:block}'
    + '.dcsnav .b .bt{display:inline-block;line-height:1.02;font-family:"Inter",system-ui,sans-serif}'
    + '.dcsnav .b .bt b{display:block;font-size:16px;font-weight:800;color:#e8e8ec;letter-spacing:-.01em}'
    + '.dcsnav .b .bt small{display:block;font-size:8px;font-weight:800;letter-spacing:.26em;color:#d4d4d8;margin-top:1px}'
    + '.dcsnav .lk{display:flex;align-items:center;gap:22px;flex:1;justify-content:flex-end}'
    + '.dcsnav a.l{font:500 14px/1 "Inter",system-ui,sans-serif;color:#9c9ca8;text-decoration:none;white-space:nowrap}'
    + '.dcsnav a.l:hover{color:#e8e8ec}'
    + '.dcsnav a.l.on{color:#d4d4d8}'
    + '.dcsnav a.cta{font:600 13.5px/1 "Inter",system-ui,sans-serif;color:#0A0B0D;background:#ffffff;padding:9px 15px;border-radius:9px;text-decoration:none;white-space:nowrap}'
    + '.dcsnav a.cta:hover{background:#e4e4e7}'
    + '@media(max-width:860px){.dcsnav .lk a.l{display:none}}'
    + '</style>';

  var html = '<nav class="dcsnav"><div class="in">'
    + '<a class="b" href="https://dcsai.ai/"><img class="mk" src="/brand/dcs-mark-48.svg" alt="DCS AI Verify"><span class="bt"><b>DCS&nbsp;AI</b><small>VERIFY</small></span></a>'
    + '<div class="lk">'
    + links.map(function(x){ return '<a class="l' + (x.href === here ? ' on' : '') + '" href="' + x.href + '">' + x.label + '</a>'; }).join('')
    + '<a class="cta" href="' + cta.href + '">' + cta.label + '</a>'
    + '</div></div></nav>';


  // Social links: one row, added to the footer of every page that loads nav.js.
  var socialCss = '<style>'
    + '.dcssoc{max-width:1180px;margin:0 auto;padding:22px 24px 8px;border-top:1px solid #1f1f29}'
    + '.dcssoc p{margin:0 0 10px;font:500 11px/1 "JetBrains Mono",ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:#8d8f93}'
    + '.dcssoc ul{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}'
    + '.dcssoc a{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 14px 0 12px;border-radius:999px;font:500 13px/1 "Inter",system-ui,sans-serif;color:#c9cacc;background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);text-decoration:none;transition:color .15s,background-color .15s,box-shadow .15s,transform .15s}'
    + '.dcssoc a:hover{color:#fff;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);transform:translateY(-2px)}'
    + '.dcssoc svg{width:16px;height:16px;flex:none;fill:currentColor}'
    + '@media(max-width:600px){.dcssoc li:not(.x) a{width:42px;height:42px;padding:0;justify-content:center}.dcssoc li:not(.x) a span{display:none}.dcssoc li.x a{height:42px}}'
    + '</style>';
  var socialHtml = '<div class="dcssoc"><p>Follow DCS</p><ul aria-label="DCS on social media">' + '<li><a href=\"https://www.linkedin.com/company/dcsai/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"DCS on LinkedIn\" title=\"LinkedIn\"><svg fill=\"currentColor\" viewBox=\"0 0 448 512\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z\"></path></svg><span>LinkedIn</span></a></li><li class=\"x\"><a href=\"https://x.com/DCS_AI\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Follow us on X\" title=\"Follow us on X\"><svg fill=\"currentColor\" viewBox=\"0 0 512 512\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z\"></path></svg><span>Follow us on X</span></a></li><li><a href=\"https://www.instagram.com/dcs_ai/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"DCS on Instagram\" title=\"Instagram\"><svg fill=\"currentColor\" viewBox=\"0 0 448 512\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z\"></path></svg><span>Instagram</span></a></li><li><a href=\"https://www.facebook.com/dcsai/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"DCS on Facebook\" title=\"Facebook\"><svg fill=\"currentColor\" viewBox=\"0 0 320 512\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z\"></path></svg><span>Facebook</span></a></li><li><a href=\"https://www.youtube.com/@DCSAILabs\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"DCS on YouTube\" title=\"YouTube\"><svg fill=\"currentColor\" viewBox=\"0 0 576 512\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z\"></path></svg><span>YouTube</span></a></li><li><a href=\"https://dcs-labs.medium.com/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"DCS on Medium\" title=\"Medium\"><svg fill=\"currentColor\" viewBox=\"0 0 640 512\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M180.5,74.262C80.813,74.262,0,155.633,0,256S80.819,437.738,180.5,437.738,361,356.373,361,256,280.191,74.262,180.5,74.262Zm288.25,10.646c-49.845,0-90.245,76.619-90.245,171.095s40.406,171.1,90.251,171.1,90.251-76.619,90.251-171.1H559C559,161.5,518.6,84.908,468.752,84.908Zm139.506,17.821c-17.526,0-31.735,68.628-31.735,153.274s14.2,153.274,31.735,153.274S640,340.631,640,256C640,171.351,625.785,102.729,608.258,102.729Z\"></path></svg><span>Medium</span></a></li><li><a href=\"https://github.com/DCS-LabsAI\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"DCS on GitHub\" title=\"GitHub\"><svg fill=\"currentColor\" viewBox=\"0 0 496 512\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z\"></path></svg><span>GitHub</span></a></li>' + '</ul></div>';

  function mount(){
    var root = document.getElementById('dcs-nav');
    if (root) { root.outerHTML = css + html; }
    else if (document.body) { document.body.insertAdjacentHTML('afterbegin', css + html); }
    if (!document.querySelector('.dcssoc') && document.body) {
      var feet = document.querySelectorAll('footer');
      var foot = feet.length ? feet[feet.length - 1] : null;
      if (foot) foot.insertAdjacentHTML('afterbegin', socialCss + socialHtml);
      else document.body.insertAdjacentHTML('beforeend', socialCss + '<footer>' + socialHtml + '</footer>');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
