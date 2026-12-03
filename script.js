
  // 🔑 الباسورد: تقدر تزود أو تغير الأسماء المقبولة هنا
  const PASSWORDS = ["جني شبل", "جنا شبل", "jana shebl", "jany shebl"];

  // بيوحد شكل الكتابة (ى = ي ، والمسافات، والحروف الكبيرة)
  const clean = t => t.toLowerCase()
    .replace(/[\u064B-\u065F\u0640]/g, "")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, "");

  const $ = id => document.getElementById(id);
  const song = $("song"), video = $("video"), songBtn = $("songBtn");

  function show(id){
    document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.id === id));
    video.pause();
    window.scrollTo(0, 0);
  }

  function unlock(){
    if (PASSWORDS.map(clean).includes(clean($("pass").value))) show("photos");
    else $("error").textContent = "Oops, try again zozeee 🙈";
  }
  $("openBtn").onclick = unlock;
  $("pass").onkeydown = e => { if (e.key === "Enter") unlock(); };

  document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => show(b.dataset.go));

  // زرار الصوت: دوسة تشغل ودوسة توقف
  songBtn.onclick = () => {
    if (song.paused) song.play().catch(() => songBtn.textContent = "Put song.mp3 here 🎵");
    else song.pause();
  };
  song.onplay  = () => { video.pause(); songBtn.textContent = "⏸ Pause the sound 🎵"; };
  song.onpause = () => songBtn.textContent = "▶ Play the sound 🎵";
  video.onplay = () => song.pause();

  // لو صورة أو فيديو لسه مش موجودين يظهر مكانهم مربع
  document.querySelectorAll("[data-hint]").forEach(el => {
    const swap = () => {
      const box = document.createElement("div");
      box.className = "placeholder";
      box.textContent = el.dataset.hint;
      el.style.display = "none";
      el.before(box);
    };
    el.addEventListener("error", swap, { once:true });
    // لو الملف فشل قبل ما الكود يشتغل
    if ((el.tagName === "IMG" && el.complete && !el.naturalWidth) || el.error || el.networkState === 3) {
      el.removeEventListener("error", swap); swap();
    }
  });

  // فتح الظرف
  $("envelope").onclick = () => { $("envelope").style.display = "none"; $("sheet").classList.add("open"); };

  // الصور بتظهر واحدة واحدة وانت نازل
  const watcher = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("seen");
  }), { threshold:.12 });
  document.querySelectorAll(".card").forEach(c => watcher.observe(c));

  // ورق الورد
  setInterval(() => {
    if (document.hidden) return;
    const p = document.createElement("div");
    p.className = "petal";
    p.style.left = Math.random()*100 + "vw";
    p.style.setProperty("--x", (Math.random()*160 - 80) + "px");
    p.style.animationDuration = 7 + Math.random()*6 + "s";
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 13000);
  }, 700);

  // القلوب
  let hearts;
  function addHeart(){
    const h = document.createElement("div");
    h.className = "heart";
    h.textContent = ["💗","💖","💕","❤️","🩷"][Math.floor(Math.random()*5)];
    h.style.left = Math.random()*92 + "vw";
    h.style.fontSize = 18 + Math.random()*26 + "px";
    h.style.animationDuration = 3.5 + Math.random()*3 + "s";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 7000);
  }

  document.querySelectorAll(".gift").forEach(g => g.onclick = () => {
    $("chosen").textContent = "You chose: " + g.dataset.gift;
    show("final");
    clearInterval(hearts);
    hearts = setInterval(addHeart, 220);
  });