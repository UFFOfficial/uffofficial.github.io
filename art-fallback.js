(() => {
  const known=new Set(["gfx/bg-shanghai.jpg","gfx/bulldogs.jpg","gfx/ea-flag-football-06.jpg","gfx/flag-bowl-6-sinaloa-salem.jpg","gfx/fooge-looking-for-revenge.jpg","gfx/longhorns-champions.jpg","gfx/longhorns-halloween.jpg","gfx/milwaukee-legacy.jpg","gfx/player-of-the-series.jpg","gfx/pro-bowl.jpg","gfx/season-2-championship.jpg","gfx/season-four.jpg","gfx/stadiums/houston-toros.jpg","gfx/stadiums/jacksonville-dolphins.jpg","gfx/stadiums/las-vegas-jackals.jpg","gfx/stadiums/lua-lions.jpg","gfx/stadiums/obsidian-bay-orcas.jpg","gfx/stadiums/vice-city-makos.jpg","gfx/thumbs/bulldogs.jpg","gfx/thumbs/ea-flag-football-06.jpg","gfx/thumbs/flag-bowl-6-sinaloa-salem.jpg","gfx/thumbs/fooge-looking-for-revenge.jpg","gfx/thumbs/longhorns-champions.jpg","gfx/thumbs/longhorns-halloween.jpg","gfx/thumbs/milwaukee-legacy.jpg","gfx/thumbs/player-of-the-series.jpg","gfx/thumbs/pro-bowl.jpg","gfx/thumbs/season-2-championship.jpg","gfx/thumbs/season-four.jpg","gfx/thumbs/tokyo-road-to-glory.jpg","gfx/thumbs/toronto-champions.jpg","gfx/thumbs/united-flag-bowl-spartans-blizzard.jpg","gfx/thumbs/united-flag-bowl-xx.jpg","gfx/tokyo-road-to-glory.jpg","gfx/toronto-champions.jpg","gfx/united-flag-bowl-spartans-blizzard.jpg","gfx/united-flag-bowl-xx.jpg","logo-main.png","logo.png","logos/baltimore-bluejays.png","logos/bowls/ufb-2.png","logos/bowls/ufb-3.png","logos/bowls/ufb-4.png","logos/bowls/ufb-5.png","logos/bowls/ufb-6.png","logos/bowls/ufb-7.png","logos/columbus-colts.png","logos/costa-rica-pumas.png","logos/detroit-dynasty.png","logos/havana-toroccoros.png","logos/highridge-huskies.png","logos/houston-toros.png","logos/indiana-vipers.png","logos/jacksonville-dolphins.png","logos/kansas-city-jazz.png","logos/key-west-flamingos.png","logos/long-beach-pirates.png","logos/louisville-lions.png","logos/new-orleans-raiders.png","logos/novasota-wolf-pack.png","logos/obsidian-bay-orcas.png","logos/oklahoma-city-chiefs.png","logos/olympia-owls.png","logos/past/laredo-longhorns.png","logos/past/new-york-dragons.png","logos/past/salem-snow-hawks.png","logos/past/saskatoon-stampede.png","logos/past/savannah-raiders.png","logos/past/sinaloa-red-devils.png","logos/past/vicksburg-vortex.png","logos/past/virginia-venom.png","logos/pemberley-punishers.png","logos/pittsburg-sentinels.png","logos/plymouth-huskies.png","logos/rose-city-reapers.png","logos/rose-city-thunder.png","logos/san-francisco-miners.png","logos/san-jose-scarecrows.png","logos/sarnia-city-broncos.png","logos/seattle-skyclaws.png","logos/shiroishi-samurai.png","logos/sunny-isle-sea-serpents.png","logos/tampa-bay-blackjacks.png","logos/tokyo-tigers.png","logos/toronto-maples.png","logos/vermont-valkyries.png","logos/vice-city-makos.png","logos/vienna-angels.png"]);
  const base="https://raw.githubusercontent.com/uffleague/uffleague/9e8905f24b908c93baeca8aa804f32ede827bf41/";
  document.addEventListener("error",e=>{
    const el=e.target;if(!(el instanceof HTMLImageElement))return;
    let u;try{u=new URL(el.src,location.href)}catch{return}
    const dir=new URL("./",location.href);
    let path=el.dataset.uffArtPath;
    if(!path){
      if(u.origin!==dir.origin||!u.pathname.startsWith(dir.pathname))return;
      path=decodeURIComponent(u.pathname.slice(dir.pathname.length));
      if(!known.has(path)&&!path.startsWith("gfx/"))return;
      el.dataset.uffArtPath=path;
    }
    if(path.startsWith("gfx/")){
      const step=Number(el.dataset.uffArtStep||0);
      if(step===0&&path.startsWith("gfx/thumbs/")){
        el.dataset.uffArtStep="1";el.src=path.replace("gfx/thumbs/","gfx/");return;
      }
      if(step<2&&known.has(path)){
        el.dataset.uffArtStep="2";el.src=base+path.replace("gfx/thumbs/","gfx/");return;
      }
      if(step<3&&known.has(path)){
        el.dataset.uffArtStep="3";el.src="https://cdn.jsdelivr.net/gh/uffleague/uffleague@9e8905f24b908c93baeca8aa804f32ede827bf41/"+path.replace("gfx/thumbs/","gfx/");return;
      }
      // A team page's stadium photo that can't be found anywhere: drop it and show the plain header
      // (with the big faded logo) instead of the "graphic unavailable" card over the team name
      if(el.classList.contains("tp-photo")){
        const hero=el.closest(".tp-hero");
        if(hero){
          hero.classList.remove("tp-hero--photo");hero.style.removeProperty("--glow");
          const logo=hero.querySelector("img.tp-logo, .tp-logo img");
          if(logo&&!hero.querySelector(".tp-ghost")){const g=document.createElement("img");g.className="tp-ghost";g.alt="";g.src=logo.src;hero.prepend(g);}
        }
        el.remove();return;
      }
      if(step<4){el.dataset.uffArtStep="4";el.src="gfx-unavailable.svg";return;}
      return;
    }
    if(path.startsWith("logos/")&&el.dataset.uffFallback!=="2"){
      // These files are gone from both this repo and the old uffleague repo: bowl logos become the league
      // crest, team logos a crest-style monogram. Clear any inline onerror so it can't swap in the plain crest.
      el.dataset.uffFallback="2";el.onerror=null;
      if(path.startsWith("logos/bowls/")){el.src="logo-main.png";return;}
      const slug=path.split("/").pop().replace(/\.[a-z]+$/i,"");
      const ini=slug.split("-").filter(Boolean).map(w=>w[0]).join("").slice(0,3).toUpperCase()||"UFF";
      el.src="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#283050" stroke="#d8ab4c" stroke-width="3"/><circle cx="32" cy="32" r="24.5" fill="none" stroke="#fff0d0" stroke-opacity=".4"/><text x="32" y="'+(ini.length>2?38:39.5)+'" text-anchor="middle" font-family="Arial Narrow,Arial,sans-serif" font-weight="700" font-size="'+(ini.length>2?17:21)+'" fill="#fff0d0">'+ini+'</text></svg>');
      return;
    }
    if(el.dataset.uffFallback)return;
    el.dataset.uffFallback="1";el.src=base+path;
  },true);
})();