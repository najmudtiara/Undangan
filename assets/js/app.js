(function(){
  /* ====== DATA YANG BISA DIGANTI ====== */
  var CFG={
    eventDate:"2026-12-26T08:00:00+07:00",
    email:"tiaradewinurdianti25@gmail.com",
    wa:"6283816247896",
    firebaseUrl:"https://undangan-1c574-default-rtdb.asia-southeast1.firebasedatabase.app",   /* URL Firebase Realtime Database, contoh: https://nama-proyek-default-rtdb.asia-southeast1.firebasedatabase.app */
    couple:"Tiara & Najmuddin"
  };

  var root=document.documentElement;
  root.classList.add("js");
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* nama tamu dari alamat, contoh: ...#Budi-Santoso */
  var guest="Tamu Undangan";
  try{
    var h=decodeURIComponent((location.hash||"").replace(/^#/,"")).replace(/[-_]+/g," ").trim();
    if(h) guest=h.replace(/\b\w/g,function(c){return c.toUpperCase()});
  }catch(e){}
  document.getElementById("guestName").textContent=guest;

  /* link RSVP email + WhatsApp */
  /* simpan ke kalender: iPhone/Mac buka file .ics, selain itu buka Google Calendar */
  var EV={
    title:"Pernikahan "+CFG.couple,
    startUTC:"20261226T010000Z",   /* 08:00 WIB */
    endUTC:"20261226T050000Z",     /* perkiraan selesai 12:00 WIB */
    place:"RT 13/RW 01, Cirangkong, Kec. Cibatu, Kab. Purwakarta 41181",
    map:"https://maps.google.com/?q=-6.522314,107.531120",
    note:"Akad & Resepsi pernikahan "+CFG.couple+". Mulai 08:00 WIB sampai selesai."
  };
  function icsEsc(s){return String(s).replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;")}
  function buildICS(){
    return [
      "BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Undangan//ID","CALSCALE:GREGORIAN","METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:undangan-20261226-"+Math.abs(CFG.couple.length*7919)+"@najmudtiara.github.io",
      "DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d+/,""),
      "DTSTART:"+EV.startUTC,"DTEND:"+EV.endUTC,
      "SUMMARY:"+icsEsc(EV.title),
      "LOCATION:"+icsEsc(EV.place),
      "DESCRIPTION:"+icsEsc(EV.note+"\nPeta: "+EV.map),
      "URL:"+EV.map,
      "BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:Besok pernikahan "+icsEsc(CFG.couple),"END:VALARM",
      "BEGIN:VALARM","TRIGGER:-PT2H","ACTION:DISPLAY","DESCRIPTION:2 jam lagi pernikahan "+icsEsc(CFG.couple),"END:VALARM",
      "END:VEVENT","END:VCALENDAR"
    ].join("\r\n");
  }
  function googleCalUrl(){
    return "https://calendar.google.com/calendar/render?action=TEMPLATE"
      +"&text="+encodeURIComponent(EV.title)
      +"&dates="+EV.startUTC+"/"+EV.endUTC
      +"&details="+encodeURIComponent(EV.note+"\nPeta: "+EV.map)
      +"&location="+encodeURIComponent(EV.place);
  }
  var isApple=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)||/Macintosh/.test(navigator.userAgent);
  var calBtn=document.getElementById("calBtn");
  if(calBtn) calBtn.addEventListener("click",function(){
    if(isApple){
      window.location.href="data:text/calendar;charset=utf-8,"+encodeURIComponent(buildICS());
    }else{
      var w=window.open(googleCalUrl(),"_blank","noopener");
      if(!w) window.location.href=googleCalUrl();
    }
  });
  /* konfirmasi hadiah: nama otomatis dari link undangan, pesan WhatsApp tersusun rapi */
  (function(){
    var gN=document.getElementById("gName"),gW=document.getElementById("gNameWrap"),gNote=document.getElementById("gNote"),
        gErr=document.getElementById("gErr"),gBtn=document.getElementById("waConfirm"),
        seg=Array.prototype.slice.call(document.querySelectorAll(".gseg button")),to=null;
    if(!gN||!gBtn)return;
    var DEST={tiara:"SeaBank a/n Tiara Dewi Nurdianti",nazar:"BCA a/n Muhammad Najmuddin"};
    var linked=guest!=="Tamu Undangan";
    if(linked){gN.value=guest;gN.readOnly=true;gN.removeAttribute("autocomplete");gW.classList.add("is-locked");gNote.textContent="Nama terisi otomatis dari undangan Anda."}
    else gNote.textContent="Tulis nama Anda agar mempelai dapat mencocokkan dengan bukti transfer.";
    function nm(){return gN.value.replace(/\s+/g," ").trim().slice(0,40)}
    function msg(){
      var n=nm(),t="Assalamualaikum Wr. Wb.\n\nYth. "+CFG.couple+",\n\n"
        +"Dengan hormat, saya mengonfirmasi bahwa tanda kasih untuk pernikahan Anda pada Sabtu, 26 Desember 2026 telah saya kirimkan.\n\n"
        +"*Detail konfirmasi*\nNama pengirim: "+n+"\n"+(to?"Dikirim ke: "+DEST[to]+"\n":"")
        +"\nBukti transfer saya lampirkan pada pesan ini.\n\n"
        +"Semoga "+CFG.couple+" senantiasa diberkahi dalam pernikahan yang sakinah, mawaddah, warahmah. Aamiin.\n\n"
        +"Terima kasih.\nWassalamualaikum Wr. Wb.\n\nHormat saya,\n"+n;
      return t;
    }
    function link(){gBtn.href=nm().length>=2?"https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(msg()):"#"}
    function pick(w){to=w;seg.forEach(function(b){b.setAttribute("aria-checked",b.getAttribute("data-w")===w?"true":"false")});link()}
    seg.forEach(function(b){b.addEventListener("click",function(){pick(to===b.getAttribute("data-w")?null:b.getAttribute("data-w"))})});
    /* menyalin nomor sekaligus memilih penerima */
    Array.prototype.forEach.call(document.querySelectorAll(".wallet [data-who]"),function(b){b.addEventListener("click",function(){pick(b.getAttribute("data-who"))})});
    /* nama selaras dengan form ucapan & doa */
    gN.addEventListener("input",function(){gErr.textContent="";link();var d=document.getElementById("dName");if(d&&!d.readOnly)d.value=gN.value});
    var dd=document.getElementById("dName");if(dd)dd.addEventListener("input",function(){if(!gN.readOnly){gN.value=dd.value;link()}});
    gBtn.addEventListener("click",function(e){
      if(nm().length<2){e.preventDefault();gErr.textContent="Mohon isi nama Anda terlebih dahulu agar konfirmasi dapat dikenali.";gN.focus();return}
      gErr.textContent="";link();
    });
    link();
  })();
  /* ====== DOA & UCAPAN LIVE ======
     Data disimpan di Firebase Realtime Database lewat REST + streaming (tanpa library).
     Isi CFG.firebaseUrl supaya ucapan tampil real-time di semua perangkat.
     Kalau kosong, ucapan hanya tersimpan di perangkat ini (mode lokal). */
  var WALL={base:(CFG.firebaseUrl||"").replace(/\/+$/,""),limit:100,cool:20000,key:"undangan_ucapan_v1"};
  var isLive=!!WALL.base;
  var wishes={},seen={},firstPaint=true,att=null,sending=false;
  var dN=document.getElementById("dName"),dM=document.getElementById("dMsg"),dForm=document.getElementById("doaForm"),
      dErr=document.getElementById("dErr"),dSend=document.getElementById("dSend"),dCount=document.getElementById("dCount"),
      dNote=document.getElementById("dNote"),dWrap=document.getElementById("dNameWrap"),
      wallList=document.getElementById("wallList"),liveDot=document.getElementById("liveDot"),
      sHadir=document.getElementById("sHadir"),sTidak=document.getElementById("sTidak"),sTotal=document.getElementById("sTotal");

  /* nama dari link undangan terisi otomatis dan terkunci; tamu tanpa link menulis nama sendiri */
  var hasName=guest!=="Tamu Undangan";
  if(hasName){
    dN.value=guest;dN.readOnly=true;dN.removeAttribute("autocomplete");dWrap.classList.add("is-locked");
    dNote.textContent="Nama terisi otomatis dari undangan Anda.";
  }else{
    dNote.textContent="Tulis nama Anda agar mempelai tahu siapa yang mengirim ucapan.";
  }

  function clean(s,max,keepNl){
    s=String(s==null?"":s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,"");
    s=keepNl?s.replace(/[ \t]+/g," ").replace(/\n{3,}/g,"\n\n"):s.replace(/\s+/g," ");
    return s.trim().slice(0,max);
  }
  var dtf=null;
  try{dtf=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Jakarta",day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:false})}catch(e){}
  function fmtTime(ts){
    var d=new Date(ts);
    if(dtf){var o={};dtf.formatToParts(d).forEach(function(x){o[x.type]=x.value});return o.day+"-"+o.month+"-"+o.year+" "+(o.hour==="24"?"00":o.hour)+":"+o.minute}
    return p2(d.getDate())+"-"+p2(d.getMonth()+1)+"-"+d.getFullYear()+" "+p2(d.getHours())+":"+p2(d.getMinutes());
  }
  function initials(n){
    var p=n.trim().split(/\s+/),a=Array.from(p[0]||"?")[0]||"?",b=p.length>1?(Array.from(p[p.length-1])[0]||""):"";
    return (a+b).toUpperCase();
  }
  var AV=["#7a1f2c","#8a3b2e","#6a2540","#9b5a3a","#55202f"];
  function avColor(n){var x=0;for(var i=0;i<n.length;i++)x=(x*31+n.charCodeAt(i))>>>0;return AV[x%AV.length]}

  function setLive(on){liveDot.classList.toggle("on",!!on)}
  function emptyMsg(t){wallList.textContent="";var p=document.createElement("p");p.className="wall-empty";p.textContent=t;wallList.appendChild(p)}

  function render(){
    var arr=[],hadir=0,tidak=0;
    Object.keys(wishes).forEach(function(k){
      var w=wishes[k];
      if(!w||typeof w!=="object"||typeof w.nama!=="string"||typeof w.pesan!=="string")return;
      arr.push({id:k,nama:clean(w.nama,40),pesan:clean(w.pesan,300,true),hadir:w.hadir===true,ts:+w.ts||0});
    });
    arr.sort(function(a,b){return b.ts-a.ts});
    arr=arr.slice(0,WALL.limit);
    arr.forEach(function(w){if(w.hadir)hadir++;else tidak++});
    sHadir.textContent=hadir;sTidak.textContent=tidak;sTotal.textContent=arr.length;
    if(!arr.length){emptyMsg("Belum ada ucapan. Jadilah yang pertama memberikan doa terbaik.");return}
    var st=wallList.scrollTop,frag=document.createDocumentFragment();
    arr.forEach(function(w){
      var li=document.createElement("article");li.className="wish";
      if(!firstPaint&&!seen[w.id])li.className+=" is-new";
      seen[w.id]=1;
      var av=document.createElement("div");av.className="av";av.setAttribute("aria-hidden","true");av.style.background=avColor(w.nama);av.textContent=initials(w.nama);
      var bd=document.createElement("div");bd.className="wish-body";
      var top=document.createElement("div");top.className="wish-top";
      var nm=document.createElement("span");nm.className="wish-name";nm.textContent=w.nama;
      var bg=document.createElement("span");bg.className="badge "+(w.hadir?"yes":"no");bg.textContent=w.hadir?"Hadir":"Tidak Hadir";
      top.appendChild(nm);top.appendChild(bg);
      var tm=document.createElement("time");tm.className="wish-time";tm.textContent=fmtTime(w.ts);
      var tx=document.createElement("p");tx.className="wish-text";tx.textContent=w.pesan;
      bd.appendChild(top);bd.appendChild(tm);bd.appendChild(tx);
      li.appendChild(av);li.appendChild(bd);frag.appendChild(li);
    });
    wallList.textContent="";wallList.appendChild(frag);wallList.scrollTop=st;
    firstPaint=false;
  }

  /* --- sumber data --- */
  function wallUrl(){return WALL.base+"/ucapan.json?orderBy=%22ts%22&limitToLast="+WALL.limit}
  function applyPut(path,data){
    var seg=String(path||"/").split("/").filter(Boolean);
    if(!seg.length){wishes={};if(data&&typeof data==="object")Object.keys(data).forEach(function(k){wishes[k]=data[k]});return}
    if(seg.length===1){if(data===null)delete wishes[seg[0]];else wishes[seg[0]]=data;return}
    var o=wishes[seg[0]];if(o&&typeof o==="object"){if(data===null)delete o[seg[1]];else o[seg[1]]=data}
  }
  function applyPatch(path,data){
    if(String(path||"/")==="/"&&data&&typeof data==="object")Object.keys(data).forEach(function(k){if(data[k]===null)delete wishes[k];else wishes[k]=data[k]});
  }
  var pollTimer=null;
  function pollOnce(){
    return fetch(wallUrl()).then(function(r){if(!r.ok)throw new Error("http "+r.status);return r.json()}).then(function(d){
      wishes={};if(d&&typeof d==="object")Object.keys(d).forEach(function(k){wishes[k]=d[k]});setLive(true);render();
    }).catch(function(){setLive(false);if(firstPaint&&!Object.keys(wishes).length)emptyMsg("Ucapan belum bisa dimuat. Coba muat ulang halaman.")});
  }
  function startPoll(){if(pollTimer)return;pollOnce();pollTimer=setInterval(pollOnce,15000)}
  function startStream(){
    if(!window.EventSource)return startPoll();
    var es,errs=0,got=false;
    try{es=new EventSource(wallUrl())}catch(e){return startPoll()}
    function handler(fn){return function(e){try{var m=JSON.parse(e.data);if(m){fn(m.path,m.data);got=true;errs=0;setLive(true);render()}}catch(_){}}}
    es.addEventListener("put",handler(applyPut));
    es.addEventListener("patch",handler(applyPatch));
    es.addEventListener("cancel",function(){es.close();setLive(false);startPoll()});
    es.addEventListener("auth_revoked",function(){es.close();setLive(false);startPoll()});
    es.onerror=function(){setLive(false);errs++;if((!got&&errs>=3)||es.readyState===2){es.close();startPoll()}};
  }
  function readLocal(){try{return JSON.parse(localStorage.getItem(WALL.key)||"{}")||{}}catch(e){return {}}}
  function startLocal(){
    wishes=readLocal();render();
    window.addEventListener("storage",function(e){if(e.key===WALL.key){wishes=readLocal();render()}});
  }

  function sendWish(payload){
    if(isLive){
      return fetch(WALL.base+"/ucapan.json",{method:"POST",body:JSON.stringify(payload)}).then(function(r){
        if(!r.ok)throw new Error("http "+r.status);return r.json();
      }).then(function(res){if(res&&res.name){wishes[res.name]=payload;render()}});
    }
    var all=readLocal(),id="L"+payload.ts+Math.floor(Math.random()*1e4);all[id]=payload;
    try{localStorage.setItem(WALL.key,JSON.stringify(all))}catch(e){throw new Error("storage")}
    wishes=all;render();return Promise.resolve();
  }

  /* --- form --- */
  function showErr(m){dErr.textContent=m||""}
  dM.addEventListener("input",function(){dCount.textContent=dM.value.length+"/300";showErr("")});
  dN.addEventListener("input",function(){showErr("")});
  Array.prototype.forEach.call(document.querySelectorAll(".seg button"),function(b){
    b.addEventListener("click",function(){
      att=b.getAttribute("data-v");showErr("");
      Array.prototype.forEach.call(document.querySelectorAll(".seg button"),function(x){x.setAttribute("aria-checked",x===b?"true":"false")});
    });
  });
  dForm.addEventListener("submit",function(ev){
    ev.preventDefault();
    if(sending)return;
    var nama=clean(dN.value,40),pesan=clean(dM.value,300,true);
    if(nama.length<2){showErr("Nama wajib diisi.");dN.focus();return}
    if(pesan.length<3){showErr("Tulis ucapan dan doa Anda terlebih dahulu.");dM.focus();return}
    if(att===null){showErr("Pilih konfirmasi kehadiran: Hadir atau Tidak Hadir.");return}
    var last=0;try{last=+localStorage.getItem("undangan_last")||0}catch(e){}
    var wait=WALL.cool-(Date.now()-last);
    if(wait>0){showErr("Mohon tunggu "+Math.ceil(wait/1000)+" detik sebelum mengirim lagi.");return}
    sending=true;dSend.disabled=true;dSend.textContent="Mengirim...";showErr("");
    sendWish({nama:nama,pesan:pesan,hadir:att==="1",ts:Date.now()}).then(function(){
      try{localStorage.setItem("undangan_last",String(Date.now()))}catch(e){}
      dM.value="";dCount.textContent="0/300";wallList.scrollTop=0;
      say("Terima kasih, ucapan Anda terkirim");
    }).catch(function(){
      showErr("Ucapan belum terkirim. Periksa koneksi lalu coba lagi.");
    }).then(function(){sending=false;dSend.disabled=false;dSend.textContent="Kirim Ucapan"});
  });

  if(isLive)startStream();else startLocal();

  /* hitung mundur */
  var target=new Date(CFG.eventDate).getTime();
  var el={d:document.getElementById("cdD"),h:document.getElementById("cdH"),m:document.getElementById("cdM"),s:document.getElementById("cdS")};
function p2(n){return n<10?"0"+n:""+n}
function tick(){
var sec=Math.floor(Math.max(0,target-Date.now())/1000);
el.d.textContent=p2(Math.floor(sec/86400));
el.h.textContent=p2(Math.floor(sec%86400/3600));
el.m.textContent=p2(Math.floor(sec%3600/60));
el.s.textContent=p2(sec%60);
}
tick();setInterval(tick,1000);

  /* kelopak jatuh (ringan, hanya jalan saat terlihat) */
  var pet=document.getElementById("petals");
  if(!reduce){
    for(var i=0;i<12;i++){
      var sp=document.createElement("span");
      sp.style.left=(Math.random()*100)+"%";
      sp.style.setProperty("--x",(Math.random()*120-60)+"px");
      sp.style.animationDuration=(9+Math.random()*8)+"s";
      sp.style.animationDelay=(-Math.random()*14)+"s";
      sp.style.transform="scale("+(.6+Math.random()*.8)+")";
      pet.appendChild(sp);
    }
  }

  /* animasi muncul saat scroll */
  var revealStarted=false;
  function startReveal(){
    if(revealStarted) return; revealStarted=true;
    var items=[].slice.call(document.querySelectorAll(".rv,.flora"));
    if(!("IntersectionObserver" in window)||reduce){items.forEach(function(n){n.classList.add("in")});return}
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}});
    },{threshold:.12,rootMargin:"0px 0px -6% 0px"});
    items.forEach(function(n){io.observe(n)});
    if("IntersectionObserver" in window){
      var po=new IntersectionObserver(function(es){es.forEach(function(e){pet.classList.toggle("run",e.isIntersecting)})});
      po.observe(document.getElementById("home"));
    }
  }

  /* parallax latar, hanya transform */
  var pars=[].slice.call(document.querySelectorAll("[data-par]"));
  var busy=false;
  function par(){
    busy=false;
    var vh=window.innerHeight;
    for(var i=0;i<pars.length;i++){
      var b=pars[i],r=b.parentElement.getBoundingClientRect();
      if(r.bottom<-80||r.top>vh+80) continue;
      var c=r.top+r.height/2-vh/2;
      b.style.transform="translate3d(0,"+(-c*parseFloat(b.dataset.par)).toFixed(1)+"px,0) scale(1.15)";
    }
  }
  function onScroll(){if(!busy){busy=true;requestAnimationFrame(par)}}
  if(!reduce){window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",onScroll)}

  /* musik */
  /* file musik besar (music.js) dimuat belakangan, setelah halaman selesai, supaya tombol Buka Undangan langsung siap */
  var audio=new Audio();
  audio.loop=true;audio.preload="auto";
  var wantPlay=false,musicLoading=false;
  function tryPlay(){var pr=audio.play();if(pr&&pr.catch)pr.catch(function(){})}
  function loadMusic(){
    if(window.__MUSIC||musicLoading)return;musicLoading=true;
    var sc=document.createElement("script");sc.async=true;sc.src="assets/js/music.js?v=20261206";
    sc.onload=function(){if(window.__MUSIC){audio.src=window.__MUSIC;if(wantPlay)tryPlay()}};
    sc.onerror=function(){musicLoading=false};
    document.head.appendChild(sc);
  }
  if(document.readyState==="complete")setTimeout(loadMusic,800);
  else window.addEventListener("load",function(){setTimeout(loadMusic,800)});
  var mbtn=document.getElementById("music");
  function setOn(on){mbtn.classList.toggle("on",on)}
  audio.addEventListener("play",function(){setOn(true)});
  audio.addEventListener("pause",function(){setOn(false)});
  mbtn.addEventListener("click",function(){
    if(audio.paused){wantPlay=true;if(audio.getAttribute("src")||audio.src)tryPlay();else loadMusic()}
    else{wantPlay=false;audio.pause()}
  });

  /* buka undangan */
  var gate=document.getElementById("gate");
  root.classList.add("locked");
  document.getElementById("openBtn").addEventListener("click",function(){
    gate.classList.add("open");
    mbtn.classList.add("show");
    wantPlay=true;
    if(window.__MUSIC){try{tryPlay()}catch(e){}}else loadMusic();
    window.scrollTo(0,0);
    root.classList.remove("locked");
    root.style.scrollBehavior="auto";
    window.scrollTo(0,0);
    setTimeout(function(){root.style.scrollBehavior=""},50);
    setTimeout(startReveal,350);
    par();
    setTimeout(function(){gate.style.visibility="hidden"},1500);
  });

  /* salin */
  var toast=document.getElementById("toast"),tt;
  function say(m){toast.textContent=m;toast.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove("show")},2000)}
  function fallbackCopy(txt){
    var ta=document.createElement("textarea");ta.value=txt;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();
    var ok=false;try{ok=document.execCommand("copy")}catch(e){}
    document.body.removeChild(ta);return ok;
  }
  document.querySelectorAll("[data-copy]").forEach(function(b){
    b.addEventListener("click",function(){
      var t=b.getAttribute("data-copy"),m=b.getAttribute("data-msg")||"Disalin";
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(t).then(function(){say(m)},function(){say(fallbackCopy(t)?m:"Tekan lama pada nomor untuk menyalin")});
      }else say(fallbackCopy(t)?m:"Tekan lama pada nomor untuk menyalin");
    });
  });
  /* ====== TUMPUKAN FOTO 3D ====== */
  (function(){
    var gal=document.getElementById("gal");if(!gal)return;
    var cards=Array.prototype.slice.call(gal.querySelectorAll(".gal-item")),n=cards.length;
    var bPrev=document.getElementById("gPrev"),bNext=document.getElementById("gNext"),cnt=document.getElementById("gCount");
    if(n<2)return;
    var order=cards.slice(),busy=false,dragged=false,t=null;
    function place(){
      order.forEach(function(c,i){
        c.dataset.pos=i;
        c.tabIndex=i===0?0:-1;
        if(i===0)c.removeAttribute("aria-hidden");else c.setAttribute("aria-hidden","true");
      });
      cnt.textContent=(cards.indexOf(order[0])+1)+" / "+n;
    }
    place();
    function ms(v){return reduce?10:v}
    function advance(dir){
      if(busy)return;busy=true;
      var c=order[0];c.classList.remove("drag");c.style.transition="";
      void c.offsetWidth;
      order=order.slice(1).concat(c);
      c.style.setProperty("--z",20);
      /* kartu lain maju sekarang, kartu yang dibuang terbang keluar */
      order.forEach(function(x,i){if(x!==c){x.dataset.pos=i;x.tabIndex=i===0?0:-1;if(i===0)x.removeAttribute("aria-hidden");else x.setAttribute("aria-hidden","true")}});
      cnt.textContent=(cards.indexOf(order[0])+1)+" / "+n;
      c.classList.add(dir<0?"out-l":"out-r");c.style.transform="";
      setTimeout(function(){
        c.classList.add("nt");c.classList.remove("out-l","out-r");
        c.dataset.pos=n-1;c.tabIndex=-1;c.setAttribute("aria-hidden","true");c.style.removeProperty("--z");
        void c.offsetWidth;c.classList.remove("nt");busy=false;
      },ms(480));
    }
    function back(){
      if(busy)return;busy=true;
      var c=order[n-1];
      c.classList.add("nt","out-l");c.style.setProperty("--z",20);
      order=[c].concat(order.slice(0,n-1));
      order.forEach(function(x,i){if(x!==c){x.dataset.pos=i;x.tabIndex=-1;x.setAttribute("aria-hidden","true")}});
      void c.offsetWidth;
      c.dataset.pos=0;c.tabIndex=0;c.removeAttribute("aria-hidden");c.classList.remove("nt");
      void c.offsetWidth;c.classList.remove("out-l");
      cnt.textContent=(cards.indexOf(c)+1)+" / "+n;
      setTimeout(function(){c.style.removeProperty("--z");busy=false},ms(520));
    }
    bNext.addEventListener("click",function(){advance(-1)});
    bPrev.addEventListener("click",back);

    /* geser kartu paling atas: miring mengikuti jari, lepas untuk membuang ke belakang tumpukan */
    gal.addEventListener("pointerdown",function(e){
      if(busy||(e.pointerType==="mouse"&&e.button!==0))return;
      var c=e.target.closest&&e.target.closest(".gal-item");
      if(!c||c!==order[0])return;
      var x0=e.clientX,y0=e.clientY,last=x0,lt=e.timeStamp,vx=0,moving=false,id=e.pointerId;
      function mv(ev){
        if(ev.pointerId!==id)return;
        var dx=ev.clientX-x0,dy=ev.clientY-y0;
        if(!moving){
          if(Math.abs(dx)<8)return;
          if(Math.abs(dy)>Math.abs(dx)*1.2){end(ev,true);return}
          moving=true;c.classList.add("drag");try{c.setPointerCapture(id)}catch(_){}
        }
        var dt=ev.timeStamp-lt;if(dt>0){vx=(ev.clientX-last)/dt}last=ev.clientX;lt=ev.timeStamp;
        var w=gal.clientWidth||280,k=Math.max(-1.2,Math.min(1.2,dx/w));
        c.style.transform="translate3d("+dx+"px,"+(-Math.abs(dx)*.04)+"px,0) rotateY("+(-k*16).toFixed(2)+"deg) rotate("+(k*12).toFixed(2)+"deg)";
        if(ev.cancelable&&moving)ev.preventDefault();
      }
      function end(ev,cancel){
        if(ev&&ev.pointerId!==id)return;
        document.removeEventListener("pointermove",mv);document.removeEventListener("pointerup",end);document.removeEventListener("pointercancel",end);
        if(!moving)return;
        dragged=true;clearTimeout(t);t=setTimeout(function(){dragged=false},350);
        var dx=(ev?ev.clientX:last)-x0,w=gal.clientWidth||280;
        c.classList.remove("drag");
        if(!cancel&&(Math.abs(dx)>w*.28||(Math.abs(vx)>.5&&Math.abs(dx)>24))){advance(dx<0?-1:1)}
        else{c.style.transform="";}
      }
      document.addEventListener("pointermove",mv,{passive:false});
      document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end);
    });
    /* ketuk setelah geser jangan membuka lightbox */
    gal.addEventListener("click",function(e){if(dragged){e.stopPropagation();e.preventDefault();dragged=false}},true);
    gal.addEventListener("dragstart",function(e){e.preventDefault()});
    document.getElementById("gstack").addEventListener("keydown",function(e){
      if(e.key==="ArrowRight"){e.preventDefault();advance(-1)}
      else if(e.key==="ArrowLeft"){e.preventDefault();back()}
    });
    /* setelah lightbox ditutup, foto yang terakhir dilihat naik ke paling atas */
    document.addEventListener("lb:close",function(e){
      var i=e.detail,c=cards[i];if(!c||c===order[0])return;
      var k=order.indexOf(c);order=order.slice(k).concat(order.slice(0,k));place();
      try{c.focus({preventScroll:true})}catch(_){}
    });
  })();
  /* ====== GALERI + LIGHTBOX ====== */
  (function(){
    var items=Array.prototype.slice.call(document.querySelectorAll(".gal-item")),lb=document.getElementById("lb");
    if(!items.length||!lb)return;
    var track=document.getElementById("lbTrack"),count=document.getElementById("lbCount"),dotsBox=document.getElementById("lbDots"),
        btnClose=document.getElementById("lbClose"),prev=lb.querySelector(".lb-prev"),next=lb.querySelector(".lb-next");
    var slides=[],dots=[],cur=0,isOpen=false,trigger=null,built=false,raf=0,dragged=false,N=items.length;

    function build(){
      if(built)return;built=true;
      items.forEach(function(it,i){
        var s=document.createElement("div");s.className="lb-slide";s.setAttribute("role","group");s.setAttribute("aria-label","Foto "+(i+1)+" dari "+N);
        var im=document.createElement("img");im.alt=it.getAttribute("data-alt")||"";im.src=it.getAttribute("data-full");im.draggable=false;im.decoding="async";
        s.appendChild(im);track.appendChild(s);slides.push(s);
        var d=document.createElement("button");d.type="button";d.className="lb-dot";d.setAttribute("aria-label","Ke foto "+(i+1));
        d.addEventListener("click",function(){go(i)});dotsBox.appendChild(d);dots.push(d);
      });
    }
    /* muat foto besar sebelum dibuka: saat galeri mendekati layar */
    var gs=document.getElementById("galeri");
    if(gs&&"IntersectionObserver" in window){
      var pio=new IntersectionObserver(function(es){if(es[0].isIntersecting){build();pio.disconnect()}},{rootMargin:"400px 0px"});pio.observe(gs);
    }
    function W(){return track.clientWidth||window.innerWidth}
    function idx(){return Math.max(0,Math.min(N-1,Math.round(track.scrollLeft/W())))}
    function label(){
      count.textContent=(cur+1)+" / "+N;
      dots.forEach(function(d,i){d.classList.toggle("on",i===cur);d.setAttribute("aria-current",i===cur?"true":"false")});
      prev.disabled=cur===0;next.disabled=cur===N-1;
    }
    function paint(){
      raf=0;var w=W(),sl=track.scrollLeft;
      if(!reduce)slides.forEach(function(s,i){
        var o=(i*w-sl)/w,a=Math.min(1,Math.abs(o)),im=s.firstChild;
        im.style.transform="translate3d("+(o*-9).toFixed(2)+"%,0,0) scale("+(1-.14*a).toFixed(3)+")";
        im.style.opacity=(1-.65*a).toFixed(3);
      });
      var n=idx();if(n!==cur){cur=n;label()}
    }
    track.addEventListener("scroll",function(){if(!raf)raf=requestAnimationFrame(paint)},{passive:true});
    function go(i,instant){i=Math.max(0,Math.min(N-1,i));track.scrollTo({left:i*W(),behavior:(reduce||instant)?"auto":"smooth"})}

    function open(i,el){
      build();trigger=el||null;cur=i;isOpen=true;
      document.documentElement.classList.add("lb-lock");lb.setAttribute("aria-hidden","false");
      track.style.scrollSnapType="none";track.scrollLeft=i*W();track.style.scrollSnapType="";
      paint();label();lb.classList.add("open");
      try{btnClose.focus({preventScroll:true})}catch(e){}
      try{history.pushState({lb:1},"")}catch(e){}
    }
    function close(fromPop){
      if(!isOpen)return;isOpen=false;
      lb.classList.remove("open");lb.setAttribute("aria-hidden","true");document.documentElement.classList.remove("lb-lock");
      if(trigger){try{trigger.focus({preventScroll:true})}catch(e){}}
      try{document.dispatchEvent(new CustomEvent("lb:close",{detail:cur}))}catch(e){}
      if(!fromPop&&history.state&&history.state.lb){try{history.back()}catch(e){}}
    }
    window.addEventListener("popstate",function(){if(isOpen)close(true)});
    window.addEventListener("resize",function(){if(isOpen)go(cur,true)});

    items.forEach(function(it,i){it.addEventListener("click",function(){open(i,it)})});
    btnClose.addEventListener("click",function(){close()});
    prev.addEventListener("click",function(){go(cur-1)});
    next.addEventListener("click",function(){go(cur+1)});
    track.addEventListener("click",function(e){if(dragged){dragged=false;return}if(e.target.tagName!=="IMG")close()});

    /* geser dengan mouse di desktop (di HP sudah bawaan sentuhan) */
    var down=false,sx=0,s0=0,snapT=0;
    track.addEventListener("pointerdown",function(e){
      if(e.pointerType!=="mouse"||e.button!==0)return;
      down=true;dragged=false;sx=e.clientX;s0=track.scrollLeft;clearTimeout(snapT);
      track.style.scrollSnapType="none";track.classList.add("grab");
      document.addEventListener("pointermove",mv);document.addEventListener("pointerup",up);
    });
    function mv(e){var dx=e.clientX-sx;if(Math.abs(dx)>4)dragged=true;track.scrollLeft=s0-dx}
    function up(e){
      document.removeEventListener("pointermove",mv);document.removeEventListener("pointerup",up);
      if(!down)return;down=false;track.classList.remove("grab");
      var dx=e.clientX-sx,w=W(),t=Math.round(s0/w);
      if(Math.abs(dx)>w*.1)t+=dx<0?1:-1;
      t=Math.max(0,Math.min(N-1,t));
      track.scrollTo({left:t*w,behavior:reduce?"auto":"smooth"});
      snapT=setTimeout(function(){track.style.scrollSnapType=""},650);
    }

    document.addEventListener("keydown",function(e){
      if(!isOpen)return;
      if(e.key==="Escape"){e.preventDefault();close()}
      else if(e.key==="ArrowRight"){e.preventDefault();go(cur+1)}
      else if(e.key==="ArrowLeft"){e.preventDefault();go(cur-1)}
      else if(e.key==="Home"){e.preventDefault();go(0)}
      else if(e.key==="End"){e.preventDefault();go(N-1)}
      else if(e.key==="Tab"){
        var f=[btnClose,prev,next].concat(dots).filter(function(b){return !b.disabled&&b.offsetParent!==null}),ix=f.indexOf(document.activeElement);
        if(!f.length)return;
        if(ix===-1||(e.shiftKey&&ix===0)||(!e.shiftKey&&ix===f.length-1)){e.preventDefault();(e.shiftKey&&ix===0?f[f.length-1]:f[0]).focus()}
      }
    });
  })();

  /* --- penghitung tamu: bertambah STEP (10) per perangkat, setelah tamu sampai di bagian penutup --- */
  (function(){
    var base=(CFG.firebaseUrl||"").replace(/\/+$/,"");
    var box=document.getElementById("viewBox"),num=document.getElementById("viewNum"),end=document.getElementById("viewEnd");
    if(!base||!box||!num||!end||!window.IntersectionObserver)return;
    var KEY="undangan_viewed_v1",HOST="najmudtiara.github.io",STEP=10,shown=-1,counted=false,dwell=null,poll=null;
    function fmt(n){try{return n.toLocaleString("id-ID")}catch(e){return String(n)}}
    function paint(n){
      if(typeof n!=="number"||!isFinite(n)||n<0)return;
      n=Math.floor(n);if(n===shown)return;
      var from=shown<0?n:shown;shown=n;box.hidden=false;
      if(reduce||from===n||Math.abs(n-from)>50){num.textContent=fmt(n);return}
      var t0=performance.now();
      (function step(t){var k=Math.min(1,(t-t0)/600);num.textContent=fmt(Math.round(from+(n-from)*k));if(k<1)requestAnimationFrame(step)})(t0);
    }
    function read(){
      if(document.hidden)return;
      fetch(base+"/views.json").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(v){paint(v===null?0:v)}).catch(function(){});
    }
    function startPoll(){if(poll)return;read();poll=setInterval(read,10000)}
    function stopPoll(){clearInterval(poll);poll=null}
    function canCount(){
      if(location.hostname!==HOST)return false;
      try{localStorage.setItem("__t","1");localStorage.removeItem("__t");return !localStorage.getItem(KEY)}catch(e){return false}
    }
    function count(){
      if(counted)return;counted=true;
      if(!canCount())return;
      try{localStorage.setItem(KEY,String(Date.now()))}catch(e){return}
      fetch(base+"/views.json",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({".sv":{increment:STEP}})})
        .then(function(r){if(!r.ok)throw 0;return r.json()})
        .then(function(v){paint(v)})
        .catch(function(){try{localStorage.removeItem(KEY)}catch(e){}});
    }
    new IntersectionObserver(function(list){
      list.forEach(function(e){
        if(e.isIntersecting){
          startPoll();
          if(!counted&&gate.classList.contains("open")){clearTimeout(dwell);dwell=setTimeout(count,1500)}
        }else{stopPoll();clearTimeout(dwell)}
      });
    }).observe(end);
  })();

  /* --- tombol kontak: email dan WhatsApp, pesan awal memuat nama tamu dari link --- */
  (function(){
    var m=document.getElementById("ctMail"),w=document.getElementById("ctWa");
    if(!m||!w)return;
    var nama="";
    try{nama=decodeURIComponent((location.hash||"").replace(/^#/,"")).replace(/[-_]+/g," ").trim().replace(/\b\w/g,function(c){return c.toUpperCase()}).slice(0,60)}catch(e){}
    if(CFG.email)m.href="mailto:"+CFG.email+"?subject="+encodeURIComponent("Undangan Pernikahan "+CFG.couple)+"&body="+encodeURIComponent("Assalamualaikum Wr. Wb.\n\n"+(nama?"Saya "+nama+".\n\n":""));
    if(CFG.wa)w.href="https://wa.me/"+CFG.wa+"?text="+encodeURIComponent("Assalamualaikum, "+(nama?"saya "+nama+". ":""));
  })();
})();
