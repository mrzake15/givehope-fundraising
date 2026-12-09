/* GiveHope shared app logic: state (localStorage), header/footer, helpers. */
(function(){
  var KEY = "givehope_state_v2";
  function load(){
    try{ var raw = localStorage.getItem(KEY); if(raw){ var s = JSON.parse(raw); if(s && s.campaigns) return s; } }catch(e){}
    var seed = JSON.parse(JSON.stringify(window.GH_SEED));
    seed.session = null;
    localStorage.setItem(KEY, JSON.stringify(seed));
    return seed;
  }
  window.GH = {
    state: load(),
    save: function(){ localStorage.setItem(KEY, JSON.stringify(window.GH.state)); },
    money: function(n){ return "$" + Number(n||0).toLocaleString("en-US"); },
    pct: function(c){ return Math.min(100, Math.round((c.raised/c.goal)*100)); },
    esc: function(s){ return String(s==null?"":s).replace(/[&<>"']/g, function(m){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m];}); },
    param: function(k){ return new URLSearchParams(location.search).get(k); },
    campaign: function(id){ return window.GH.state.campaigns.find(function(c){return c.id===id;}); },
    charity: function(id){ return window.GH.state.charities.find(function(c){return c.id===id;}); },
    totalRaised: function(){ return window.GH.state.campaigns.reduce(function(a,c){return a+c.raised;},0); }
  };
  var NAV = [["index.html","Home"],["campaigns.html","Campaigns"],["charities.html","Charities"],["events.html","Events"],["news.html","News"],["about.html","About"],["help.html","Help"]];
  function header(){
    var s = window.GH.state, user = s.session ? s.users.find(function(u){return u.email===s.session;}) : null;
    var auth = user
      ? '<a href="' + (user.role==="admin" ? "my-pages.html" : "my-pages.html") + '">My Pages</a><a href="#" id="gh-logout">Log out (' + window.GH.esc(user.name.split(" ")[0]) + ')</a>'
      : '<a href="login.html">Log in</a><a href="signup.html">Sign up</a>';
    return '<header class="site"><div class="header-in">'
      + '<a class="logo" href="index.html">Give<span>Hope</span></a>'
      + '<nav class="main">' + NAV.map(function(n){return '<a href="'+n[0]+'">'+n[1]+'</a>';}).join("") + '</nav>'
      + '<form class="header-search" action="campaigns.html" method="get"><input name="q" type="search" placeholder="Search campaigns and charities" aria-label="Search"><button type="submit">Search</button></form>'
      + '<div class="header-actions">' + auth + '<a class="btn small" href="start-fundraising.html">Start fundraising</a></div>'
      + '</div></header>';
  }
  function footer(){
    return '<footer class="site"><div class="wrap"><div class="foot-grid">'
      + '<div><a class="logo" href="index.html" style="color:#fff">Give<span style="color:#c9a6dd">Hope</span></a><p style="margin-top:10px">GiveHope helps people raise money for the causes they care about — and helps charities reach new supporters. All amounts in US Dollars (USD).</p></div>'
      + '<div><h4>Fundraising</h4><ul><li><a href="start-fundraising.html">Start fundraising</a></li><li><a href="campaigns.html">Discover campaigns</a></li><li><a href="fees.html">Fees explained</a></li><li><a href="events.html">Events</a></li></ul></div>'
      + '<div><h4>Organisations</h4><ul><li><a href="for-charities.html">For charities</a></li><li><a href="for-businesses.html">For businesses</a></li><li><a href="charities.html">Charity directory</a></li><li><a href="team.html">Our team</a></li></ul></div>'
      + '<div><h4>Support</h4><ul><li><a href="help.html">Help centre</a></li><li><a href="faqs.html">FAQs</a></li><li><a href="contact.html">Contact us</a></li><li><a href="about.html">About us</a></li></ul></div>'
      + '</div><div class="foot-base"><span>© 2026 GiveHope. A demonstration website — no real payments are processed.</span><span><a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a> · Main currency: USD ($)</span></div></div></footer>';
  }
  window.GH.card = function(c){
    var ch = window.GH.charity(c.charityId);
    return '<article class="card"><a href="campaign.html?id='+c.id+'"><img loading="lazy" alt="'+window.GH.esc(c.title)+'" src="'+c.img+'"></a><div class="body">'
      + '<span class="tag">'+window.GH.esc(c.category)+'</span>'
      + '<h3><a href="campaign.html?id='+c.id+'">'+window.GH.esc(c.title)+'</a></h3>'
      + (ch ? '<p class="note">for <a href="charity.html?id='+ch.id+'">'+window.GH.esc(ch.name)+'</a></p>' : '')
      + '<div class="progress"><i style="width:'+window.GH.pct(c)+'%"></i></div>'
      + '<p class="raised">'+window.GH.money(c.raised)+' <small>raised of '+window.GH.money(c.goal)+' · '+window.GH.pct(c)+'%</small></p>'
      + '<div class="foot"><span>'+c.supporters+' supporters</span><a class="btn small" href="donate.html?id='+c.id+'">Donate</a></div>'
      + '</div></article>';
  };
  document.addEventListener("DOMContentLoaded", function(){
    var h = document.getElementById("gh-header"), f = document.getElementById("gh-footer");
    if(h) h.innerHTML = header();
    if(f) f.innerHTML = footer();
    var lo = document.getElementById("gh-logout");
    if(lo) lo.addEventListener("click", function(e){ e.preventDefault(); window.GH.state.session = null; window.GH.save(); location.href = "index.html"; });
    if(window.GH.init) window.GH.init();
  });
})();
