/* GiveHope shared app logic: state (localStorage), header/footer, helpers, admin-driven customization. */
(function(){
  var KEY = "givehope_state_v4";
  /* Skeleton loading screen: the overlay markup is static HTML at the top of
     every page's <body>. Hide it with a fade once the page is ready (see the
     DOMContentLoaded handler below), keep it up at least ~500ms so it never
     flashes for a single frame, and failsafe-hide it at 2.5s even if anything
     errors. A pure-CSS fallback in style.css also fades it out at ~4s if this
     script never runs at all. */
  var SKEL_T0 = Date.now();
  function hideSkel(){
    var el = document.getElementById("gh-skel");
    if(!el || el.classList.contains("gh-skel-hide")) return;
    el.classList.add("gh-skel-hide");
    el.style.pointerEvents = "none";
    setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 350);
  }
  setTimeout(hideSkel, 2500);
  /* Colour theme presets (applied through the same CSS variables as style.css).
     White-on-brand contrast: blue #0b5cad = 6.67:1, teal #0e7c86 = 4.95:1,
     emerald #14714c = 6.01:1, crimson #b3261e = 6.54:1 — all pass WCAG AA (>= 4.5:1). */
  var THEMES = {
    blue:    {brand:"#0b5cad", dark:"#0a4d8c", deep:"#102a43", soft:"#e8f1f8", ring:"rgba(11,92,173,.28)",  onDark:"#c3d4e6"},
    teal:    {brand:"#0e7c86", dark:"#0a5e66", deep:"#0b2e33", soft:"#e6f4f6", ring:"rgba(14,124,134,.28)", onDark:"#c2dee2"},
    emerald: {brand:"#14714c", dark:"#0e5a3c", deep:"#0b2e21", soft:"#e7f4ec", ring:"rgba(20,113,76,.28)",  onDark:"#c4e2d2"},
    crimson: {brand:"#b3261e", dark:"#8f1d17", deep:"#3d0a08", soft:"#fdecec", ring:"rgba(179,38,30,.28)", onDark:"#efc9c5"}
  };
  function seedCopy(){ return JSON.parse(JSON.stringify(window.GH_SEED)); }
  function load(){
    var seed = seedCopy();
    try{
      var raw = localStorage.getItem(KEY);
      if(raw){
        var s = JSON.parse(raw);
        if(s && s.campaigns){
          /* Merge stored settings over the seed defaults so states saved by
             older versions gain any new customization keys instead of breaking. */
          s.settings = Object.assign({}, seed.settings, s.settings || {});
          /* Deep-merge per-page content so new pages/keys gain defaults while
             the admin's saved heading/text/image for each page is kept. */
          var pc = {};
          Object.keys(seed.settings.pageContent || {}).forEach(function(k){
            pc[k] = Object.assign({}, seed.settings.pageContent[k], ((s.settings.pageContent || {})[k]) || {});
          });
          s.settings.pageContent = pc;
          /* New top-level collections added after v4 shipped: seed them into
             returning visitors' saved states instead of bumping the key. */
          ["gateways","brands","team","categories","charities","events","news","gifts","faqs"].forEach(function(k){
            if(!Array.isArray(s[k])) s[k] = seed[k];
          });
          /* Final gateway list is Stripe, PayPal and Bank Transfer only —
             drop anything else a previously saved state may contain. */
          s.gateways = s.gateways.filter(function(g){ return ["stripe","paypal","bank"].indexOf(g.id) >= 0; });
          if(!s.gateways.length) s.gateways = seed.gateways;
          /* Brands used to be plain name strings; migrate to {name, icon}
             lockups so returning visitors and admin-added brands keep working. */
          var brandIcons = {globalaid:"globe", hopeworks:"heart", brightfuture:"sun",
            carebridge:"bridge", unityhealth:"health", edureach:"book"};
          var iconCycle = ["globe","heart","sun","bridge","health","book","leaf","star","droplet","people"];
          s.brands = (s.brands || []).map(function(b, ix){
            if(typeof b === "string")
              return {name:b, icon: brandIcons[b.toLowerCase().replace(/[^a-z]/g,"")] || iconCycle[ix % iconCycle.length]};
            if(b && b.name && !b.icon)
              b.icon = brandIcons[String(b.name).toLowerCase().replace(/[^a-z]/g,"")] || iconCycle[ix % iconCycle.length];
            return b;
          }).filter(function(b){ return b && b.name; });
          return s;
        }
      }
    }catch(e){}
    seed.session = null;
    localStorage.setItem(KEY, JSON.stringify(seed));
    return seed;
  }
  window.GH = {
    state: load(),
    THEMES: THEMES,
    save: function(){ localStorage.setItem(KEY, JSON.stringify(window.GH.state)); },
    money: function(n){ return "$" + Number(n||0).toLocaleString("en-US"); },
    pct: function(c){ return Math.min(100, Math.round((c.raised/c.goal)*100)); },
    esc: function(s){ return String(s==null?"":s).replace(/[&<>"']/g, function(m){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m];}); },
    param: function(k){ return new URLSearchParams(location.search).get(k); },
    campaign: function(id){ return window.GH.state.campaigns.find(function(c){return c.id===id;}); },
    charity: function(id){ return window.GH.state.charities.find(function(c){return c.id===id;}); },
    totalRaised: function(){ return window.GH.state.campaigns.reduce(function(a,c){return a+c.raised;},0); },
    settings: function(){ return window.GH.state.settings || {}; },
    applyTheme: function(){
      var t = THEMES[(window.GH.state.settings || {}).theme] || THEMES.blue;
      var r = document.documentElement.style;
      r.setProperty("--brand", t.brand);
      r.setProperty("--brand-dark", t.dark);
      r.setProperty("--brand-deep", t.deep);
      r.setProperty("--brand-soft", t.soft);
      r.setProperty("--focus", t.dark);
      r.setProperty("--focus-ring", t.ring);
      r.setProperty("--on-dark-soft", t.onDark);
    }
  };
  window.GH.applyTheme();

  /* Original generic brand-logo marks (inline SVG, stroke style) + muted
     accent hues. Used by the homepage "Trusted by global brands" marquee
     and the admin Brands preview. No real companies' logos. */
  window.GH.BRAND_ICONS = {
    globe:  {label:"Globe",        accent:"#2f6db3", svg:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.3 3.9 5.2 3.9 8.5s-1.3 6.2-3.9 8.5c-2.6-2.3-3.9-5.2-3.9-8.5S9.4 5.8 12 3.5Z"/>'},
    heart:  {label:"Heart",        accent:"#c14b5a", svg:'<path d="M12 20s-7.5-4.6-9.3-9C1.4 7.7 3.4 4.5 6.7 4.5c2 0 3.9 1.1 5.3 3 1.4-1.9 3.3-3 5.3-3 3.3 0 5.3 3.2 4 6.5C19.5 15.4 12 20 12 20Z"/>'},
    sun:    {label:"Sun",          accent:"#c47b12", svg:'<circle cx="12" cy="12" r="4"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.2 5.2l1.8 1.8M17 17l1.8 1.8M18.8 5.2 17 7M7 17l-1.8 1.8"/>'},
    bridge: {label:"Bridge",       accent:"#0e7c86", svg:'<path d="M2.5 17.5h19M4 17.5v-3.2M20 17.5v-3.2M4 14.3c2.7-4.4 5.3-6.6 8-6.6s5.3 2.2 8 6.6M8.5 17.5v-4.6M12 17.5V9.6M15.5 17.5v-4.6M2.5 20.5h19"/>'},
    health: {label:"Health cross", accent:"#14714c", svg:'<path d="M12 3.2 5 5.6v5.2c0 4.6 3 7.9 7 9.9 4-2 7-5.3 7-9.9V5.6L12 3.2Z"/><path d="M12 8v6M9 11h6"/>'},
    book:   {label:"Open book",    accent:"#5b5ea6", svg:'<path d="M12 6.2C10 4.6 7.2 4 4 4.2v13.6c3.2-.2 6 .4 8 2 2-1.6 4.8-2.2 8-2V4.2c-3.2-.2-6 .4-8 2Z"/><path d="M12 6.2v13.6"/>'},
    leaf:   {label:"Leaf",         accent:"#4d7c0f", svg:'<path d="M5 19C5 11 10 5.5 19.5 4.5c-.7 9.8-5.4 14.8-12.5 14.8"/><path d="M5 19c1.8-4.6 4.8-8.3 9-11"/>'},
    star:   {label:"Star",         accent:"#b98a1c", svg:'<path d="m12 3.4 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8L12 3.4Z"/>'},
    droplet:{label:"Droplet",      accent:"#1d7fa8", svg:'<path d="M12 3.4s6.2 6.7 6.2 11a6.2 6.2 0 1 1-12.4 0c0-4.3 6.2-11 6.2-11Z"/><path d="M9.2 14.6a2.9 2.9 0 0 0 2 3.2"/>'},
    people: {label:"People",       accent:"#8a5a44", svg:'<circle cx="9" cy="8.2" r="3.2"/><path d="M3.6 19.4c.7-3 2.8-4.6 5.4-4.6s4.7 1.6 5.4 4.6"/><circle cx="16.8" cy="9.2" r="2.6"/><path d="M16.4 14.9c2.1.2 3.7 1.7 4.2 4.1"/>'}
  };
  window.GH.brandLogo = function(b){
    var name = (b && b.name) || String(b || "");
    var icon = window.GH.BRAND_ICONS[(b && b.icon) || ""] || window.GH.BRAND_ICONS.star;
    var key = (b && b.icon && window.GH.BRAND_ICONS[b.icon]) ? b.icon : "star";
    return '<span class="brand-logo" data-icon="' + key + '" style="--ba:' + icon.accent + '">'
      + '<span class="brand-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icon.svg + '</svg></span>'
      + '<span class="brand-name">' + window.GH.esc(name) + '</span></span>';
  };
  /* Original payment-method logo lockups (nominative name + our own icon /
     wordmark styling — NOT the providers' logo files). Used on the donate
     page cards and the admin Payment Gateways previews. */
  window.GH.PAY_LOGOS = {
    stripe: {accent:"#635bff", accent2:"#8b5cf6", sub:"Debit / credit card",
      word:'<span class="pay-word pay-stripe">stripe</span>',
      svg:'<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 9.8h19M6 15.2h4.5"/>'},
    paypal: {accent:"#0070e0", accent2:"#003087", sub:"Pay with your PayPal account",
      word:'<span class="pay-word"><span class="pay-pp-a">Pay</span><span class="pay-pp-b">Pal</span></span>',
      svg:'<path d="M8.2 20.2 9.6 4.6a.8.8 0 0 1 .8-.7h4.4a4.6 4.6 0 0 1 .6 9.1H11"/><path d="M11.4 20.2l.9-5.2a.8.8 0 0 1 .8-.7h3.4a3.9 3.9 0 0 1 .5 7.7h-2.2" opacity=".55"/>'},
    bank:   {accent:"#334155", accent2:"#102a43", sub:"Direct bank payment",
      word:'<span class="pay-word pay-bank">Bank Transfer</span>',
      svg:'<path d="M3 9.2 12 3.8l9 5.4M4.5 9.2v8.3M9.2 9.2v8.3M14.8 9.2v8.3M19.5 9.2v8.3M2.8 20.4h18.4M2.8 17.5h18.4"/>'},
    generic:{accent:"#0b5cad", accent2:"#0a4d8c", sub:"Secure payment", word:null,
      svg:'<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 9.8h19M6 15.2h4.5"/>'}
  };
  window.GH.payMeta = function(g){ return window.GH.PAY_LOGOS[(g && g.id) || ""] || window.GH.PAY_LOGOS.generic; };
  window.GH.payLogo = function(g){
    var meta = window.GH.payMeta(g);
    var word = meta.word || ('<span class="pay-word">' + window.GH.esc((g && g.name) || "Payment") + '</span>');
    return '<span class="pay-logo" data-pay="' + window.GH.esc((g && g.id) || "generic") + '" style="--pa:' + meta.accent + ';--pa2:' + meta.accent2 + '">'
      + '<span class="pay-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + meta.svg + '</svg></span>'
      + '<span class="pay-text">' + word + '<span class="pay-sub">' + meta.sub + '</span></span></span>';
  };
  /* Split a site name into {first, rest} on the first space for the two-tone logo:
     first word renders in the normal logo colour, the rest in the accent span.
     A single-word name renders plain. */
  function nameParts(name){
    name = String(name == null ? "" : name).trim() || "GiveHope";
    var i = name.indexOf(" ");
    if(i < 0) return {first:name, rest:""};
    return {first:name.slice(0, i + 1), rest:name.slice(i + 1)};
  }
  var NAV = [["./","Home"],["campaigns","Campaigns"],["charities","Charities"],["events","Events"],["news","News"],["about","About"],["help","Help"]];
  function header(){
    var s = window.GH.state, st = s.settings || {}, user = s.session ? s.users.find(function(u){return u.email===s.session;}) : null;
    var auth;
    if(user){
      var first = user.name.split(" ")[0];
      auth = '<a class="h-mypages" href="my-pages">My Pages</a>'
        + '<span class="h-user"><span class="h-avatar" aria-hidden="true">' + window.GH.esc(first.charAt(0).toUpperCase()) + '</span><span class="h-uname">' + window.GH.esc(first) + '</span></span>'
        + '<a class="h-login" href="#" id="gh-logout">Log out</a>';
    } else {
      auth = '<a class="h-login" href="login">Log in</a><a class="btn small h-signup" href="signup">Sign up</a>';
    }
    var np = nameParts(st.siteName);
    var logo = window.GH.esc(np.first) + (np.rest ? '<span>' + window.GH.esc(np.rest) + '</span>' : '');
    var announce = st.announcement ? '<div class="announce">' + window.GH.esc(st.announcement) + '</div>' : '';
    /* Active nav link: match the last path segment (extensionless clean URLs,
       with a .html fallback for local file serving) to the nav href. */
    var seg = (location.pathname.split("/").pop() || "").replace(/\.html$/, "");
    var cur = (!seg || seg === "index") ? "./" : seg;
    var nav = NAV.map(function(n){
      var on = n[0] === cur;
      return '<a href="' + n[0] + '"' + (on ? ' class="on" aria-current="page"' : '') + '>' + n[1] + '</a>';
    }).join("");
    var searchIcon = '<svg class="h-search-ic" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>';
    return announce
      + '<header class="site"><div class="header-in">'
      + '<div class="h-brand"><a class="logo" href="./">' + logo + '</a>'
      + '<div class="h-auth">' + auth + '</div></div>'
      + '<nav class="main" aria-label="Main">' + nav + '</nav>'
      + '<form class="header-search" action="campaigns" method="get" role="search">' + searchIcon + '<input name="q" type="search" placeholder="Search campaigns and charities" aria-label="Search"><button type="submit">Search</button></form>'
      + '</div></header>';
  }
  function footer(){
    var st = window.GH.state.settings || {};
    var np = nameParts(st.siteName);
    var logo = window.GH.esc(np.first) + (np.rest ? '<span style="color:#8ec3ee">' + window.GH.esc(np.rest) + '</span>' : '');
    var para = st.footerText
      ? window.GH.esc(st.footerText)
      : window.GH.esc(st.siteName || "GiveHope") + ' helps people raise money for the causes they care about — and helps charities reach new supporters. All amounts in US Dollars (USD).';
    var support = st.email ? '<p style="margin-top:8px">Support: <a href="mailto:' + window.GH.esc(st.email) + '">' + window.GH.esc(st.email) + '</a></p>' : '';
    return '<footer class="site"><div class="wrap"><div class="foot-grid">'
      + '<div><a class="logo" href="./" style="color:#fff">' + logo + '</a><p style="margin-top:10px">' + para + '</p>' + support + '</div>'
      + '<div><h4>Fundraising</h4><ul><li><a href="start-fundraising">Start fundraising</a></li><li><a href="crowdfunding">Crowdfunding</a></li><li><a href="fundraising-ideas">Fundraising ideas</a></li><li><a href="in-memory">In memory</a></li><li><a href="emergency-appeals">Emergency appeals</a></li><li><a href="campaigns">Discover campaigns</a></li></ul></div>'
      + '<div><h4>Organisations</h4><ul><li><a href="for-charities">For charities</a></li><li><a href="for-businesses">For businesses</a></li><li><a href="charities">Charity directory</a></li><li><a href="events">Events</a></li><li><a href="fees">Fees explained</a></li></ul></div>'
      + '<div><h4>Company</h4><ul><li><a href="about">About us</a></li><li><a href="team">Our team</a></li><li><a href="careers">Careers</a></li><li><a href="press">Press</a></li><li><a href="news">News</a></li></ul></div>'
      + '<div><h4>Support</h4><ul><li><a href="help">Help centre</a></li><li><a href="faqs">FAQs</a></li><li><a href="contact">Contact us</a></li><li><a href="privacy">Privacy</a></li><li><a href="terms">Terms</a></li><li><a href="cookies">Cookies</a></li></ul></div>'
      + '</div><div class="foot-base"><span>© 2026 ' + window.GH.esc(st.siteName || "GiveHope") + '. A demonstration website — no real payments are processed.</span><span><a href="privacy">Privacy</a> · <a href="terms">Terms</a> · <a href="cookies">Cookies</a></span></div></div></footer>';
  }
  /* Per-page customization: pages carry data-page="<key>" on <body> and
     #pg-heading / #pg-text / #pg-img elements; values come from
     settings.pageContent (edited in Admin → Pages). Empty values leave the
     page's built-in static content untouched. */
  window.GH.applyPage = function(key){
    var pc = ((window.GH.state.settings || {}).pageContent || {})[key];
    if(!pc) return;
    var h = document.getElementById("pg-heading"), t = document.getElementById("pg-text"), im = document.getElementById("pg-img");
    if(h && pc.heading) h.textContent = pc.heading;
    if(t && pc.text) t.textContent = pc.text;
    if(im && pc.image){ im.src = pc.image; im.style.display = ""; }
  };
  window.GH.isTrending = function(c){ return c.status === "active" && c.supporters >= 250; };
  window.GH.isEmergency = function(c){ return c.status === "active" && (c.type === "emergency" || c.category === "Emergency" || /\b(emergency|urgent|crisis|disaster|flood|relief)\b/i.test((c.title||"")+" "+(c.story||""))); };
  window.GH.emergencyCampaigns = function(){ var list = window.GH.state.campaigns.filter(window.GH.isEmergency); return list.length ? list : window.GH.state.campaigns.filter(function(c){return c.status==="active";}).slice().sort(function(a,b){return b.supporters-a.supporters;}).slice(0,3); };
  window.GH.card = function(c){
    var ch = window.GH.charity(c.charityId);
    return '<article class="card"><a href="campaign?id='+c.id+'"><img loading="lazy" alt="'+window.GH.esc(c.title)+'" src="'+c.img+'"></a><div class="body">'
      + '<span class="tag">'+window.GH.esc(c.category)+'</span>' + (window.GH.isTrending(c) ? ' <span class="pill amber">Trending now</span>' : '')
      + '<h3><a href="campaign?id='+c.id+'">'+window.GH.esc(c.title)+'</a></h3>'
      + (ch ? '<p class="note">for <a href="charity?id='+ch.id+'">'+window.GH.esc(ch.name)+'</a></p>' : '')
      + '<div class="progress"><i style="width:'+window.GH.pct(c)+'%"></i></div>'
      + '<p class="raised">'+window.GH.money(c.raised)+' <small>raised of '+window.GH.money(c.goal)+' · '+window.GH.pct(c)+'%</small></p>'
      + '<div class="foot"><span>'+c.supporters+' supporters</span><a class="btn small" href="donate?id='+c.id+'">Donate</a></div>'
      + '</div></article>';
  };
  document.addEventListener("DOMContentLoaded", function(){
    /* Start fundraising requires login: logged-out visitors go to the login
       page first and are sent back here after signing in. */
    var page = location.pathname.replace(/\/+$/, "").split("/").pop().replace(/\.html$/, "");
    if(page === "start-fundraising" && !window.GH.state.session){
      location.replace("login?next=" + encodeURIComponent("start-fundraising" + location.search));
      return;
    }
    document.addEventListener("click", function(e){
      var link = e.target.closest ? e.target.closest('a[href^="start-fundraising"]') : null;
      if(!link || window.GH.state.session) return;
      e.preventDefault();
      location.href = "login?next=" + encodeURIComponent(link.getAttribute("href"));
    });
    var h = document.getElementById("gh-header"), f = document.getElementById("gh-footer");
    if(h) h.innerHTML = header();
    if(f) f.innerHTML = footer();
    var lo = document.getElementById("gh-logout");
    if(lo) lo.addEventListener("click", function(e){ e.preventDefault(); window.GH.state.session = null; window.GH.save(); location.href = "./"; });
    if(document.body && document.body.dataset && document.body.dataset.page) window.GH.applyPage(document.body.dataset.page);
    if(window.GH.init) window.GH.init();
    /* Real content is ready: fade the skeleton out (respecting the ~500ms
       minimum visible time; the 2.5s failsafe above covers any error path). */
    setTimeout(hideSkel, Math.max(0, 500 - (Date.now() - SKEL_T0)));
  });
})();
