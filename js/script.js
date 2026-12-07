// Mark JS as available (enables scroll-reveal animations)
document.documentElement.classList.add('js');

(function(){
  var btn = document.getElementById('copyEmailBtn');
  var status = document.getElementById('copyStatus');
  var email = 'sebinsiby08@gmail.com';
  if(!btn) return;
  btn.addEventListener('click', function(){
    function done(ok){
      status.textContent = ok ? 'Email address copied — sebinsiby08@gmail.com' : 'Copy didn’t work here — email is sebinsiby08@gmail.com';
      if(ok){ setTimeout(function(){ status.textContent=''; }, 3500); }
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(email).then(function(){ done(true); }, function(){ fallback(); });
    } else { fallback(); }
    function fallback(){
      try{
        var ta = document.createElement('textarea');
        ta.value = email; ta.style.position='fixed'; ta.style.opacity='0';
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta); done(!!ok);
      }catch(e){ done(false); }
    }
  });
})();
(function(){
  var players = document.querySelectorAll('.track audio, .video-card video');
  players.forEach(function(player){
    var card = player.closest('.track, .video-card');
    player.addEventListener('play', function(){
      players.forEach(function(other){ if(other !== player){ other.pause(); } });
      if(card){ card.classList.add('is-playing'); }
    });
    player.addEventListener('pause', function(){ if(card){ card.classList.remove('is-playing'); } });
    player.addEventListener('ended', function(){ if(card){ card.classList.remove('is-playing'); } });
  });
})();
(function(){
  var items = document.querySelectorAll('.card, .track, .video-card, .service-card, .services-cta, .job, .fact, .aside-card, .contact-panel');
  if(!('IntersectionObserver' in window)){ return; }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){ entry.target.classList.add('visible'); io.unobserve(entry.target); }
    });
  }, {threshold:.12});
  items.forEach(function(el){ el.classList.add('reveal'); io.observe(el); });
})();
