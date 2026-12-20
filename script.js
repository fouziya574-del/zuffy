(function(){
  var SECRET_CODE = "143";

  function init(){
    var ids = [
      'page1','page2','page3','page4',
      'pageLetter','pageFlowers','pagePresent',
      'pageFrame','lovePage','pageDiary'
    ];
    var pages = {};
    ids.forEach(function(id){ pages[id] = document.getElementById(id); });

    var twTimers = {};

    function typeWrite(elId, text, speed){
      var el = document.getElementById(elId);
      if(!el) return;
      if(twTimers[elId]) clearInterval(twTimers[elId]);
      el.innerHTML = '';
      var i = 0;
      var cursor = document.createElement('span');
      cursor.className = 'typewriter-cursor';
      el.appendChild(cursor);
      twTimers[elId] = setInterval(function(){
        if(i < text.length){
          cursor.insertAdjacentText('beforebegin', text.charAt(i));
          i++;
        } else {
          clearInterval(twTimers[elId]);
          twTimers[elId] = null;
        }
      }, speed || 34);
    }

    function stopAllTypewriters(){
      Object.keys(twTimers).forEach(function(k){
        if(twTimers[k]) clearInterval(twTimers[k]);
        twTimers[k] = null;
      });
    }

    function showPage(id){
      stopAllTypewriters();

      // Hide ALL pages first, including page1
      ids.forEach(function(pid){
        if(pages[pid]) pages[pid].classList.remove('active');
      });

      // Show ONLY the requested page
      if(pages[id]) pages[id].classList.add('active');

      window.scrollTo({top:0,behavior:'smooth'});

      if(id === 'pageLetter'){
        typeWrite('tw1', "My Dearest Love,\n\nEvery moment with you feels like a beautiful dream I never want to wake up from. You are my sunshine on cloudy days, my calm in every storm, and my greatest adventure.\n\nThank you for being you — for your laughter, your kindness, and the way you make my heart skip a beat.\n\nForever yours, Meri Jaan 💋", 32);
      }
      if(id === 'pageFlowers'){
        typeWrite('tw2', "This is for you, my favourite. 🌻♡\n\nJust like this little kitty holding a sunflower, I want to bring you warmth, light, and endless love every single day. Every petal is a kiss, every sparkle is a wish for your happiness.\n\nMeri Jaan, you are my sunshine. 💙💋", 32);
      }
      if(id === 'pagePresent'){
        typeWrite('twPresent', "Surprise! 🎁✨\n\nYou just unlocked a special photo frame made just for you, My Love! 💙", 34);
      }
      if(id === 'pageFrame'){
        typeWrite('tw3', "You make ordinary days extraordinary. Every photo with you is my favorite memory. I love you, Meri Jaan! 💙💋", 32);
      }
    }

    function bind(id, fn){
      var el = document.getElementById(id);
      if(el) el.addEventListener('click', fn);
    }

    function confetti(count){
      var colors = ['#b3d4ff','#1b365d','#ffd23f','#ffc2d4','#f5c542','#ffffff','#ff9b42','#4b89dc'];
      for(var i=0;i<count;i++){
        var c = document.createElement('div');
        c.className = 'confetti';
        c.style.left = (Math.random()*100)+'%';
        c.style.background = colors[Math.floor(Math.random()*colors.length)];
        c.style.width = (6+Math.random()*8)+'px';
        c.style.height = (6+Math.random()*8)+'px';
        c.style.borderRadius = Math.random()>.5 ? '50%' : '2px';
        c.style.animationDuration = (2+Math.random()*2)+'s';
        c.style.animationDelay = (Math.random()*.4)+'s';
        document.body.appendChild(c);
        setTimeout(function(){
          if(c.parentNode) c.parentNode.removeChild(c);
        }, 4200);
      }
    }

    /* MUSIC */
    var bgMusic = document.getElementById('bgMusic');
    var musicBtn = document.getElementById('musicBtn');
    var musicOn = false;
    var audioCtx = null, melodyTimer = null;

    function playSynthMelody(){
      if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if(audioCtx.state === 'suspended') audioCtx.resume();

      var notes = [523.25,523.25,587.33,523.25,698.46,659.25,523.25,523.25,587.33,523.25,783.99,698.46];
      var idx = 0;

      function playNote(){
        if(!musicOn) return;
        var osc = audioCtx.createOscillator();
        var g = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = notes[idx % notes.length];
        g.gain.setValueAtTime(0.001, audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.55);
        osc.connect(g); g.connect(audioCtx.destination);
        osc.start(); osc.stop(audioCtx.currentTime + 0.6);
        idx++;
        melodyTimer = setTimeout(playNote, 650);
      }
      playNote();
    }

    function startMusic(){
      musicOn = true;
      musicBtn.textContent = '🎵 Music: On';
      bgMusic.volume = 0.45;
      var p = bgMusic.play();
      if(p && p.catch){ p.catch(function(){ playSynthMelody(); }); }
      bgMusic.onerror = function(){ playSynthMelody(); };
    }

    function stopMusic(){
      musicOn = false;
      musicBtn.textContent = '🎵 Music: Off';
      bgMusic.pause();
      if(melodyTimer) clearTimeout(melodyTimer);
    }

    musicBtn.addEventListener('click', function(){
      if(musicOn) stopMusic(); else startMusic();
    });

    /* PAGE 1 CODE */
    var codeInput = document.getElementById('codeInput');
    var unlockBtn = document.getElementById('unlockBtn');
    var errorText = document.getElementById('errorText');
    var lockBox = document.getElementById('lockBox');

    function tryUnlock(){
      if(codeInput.value.trim() === SECRET_CODE){
        errorText.textContent = '';
        startMusic();
        confetti(70);
        showPage('page2');
      } else {
        errorText.textContent = '❌ Wrong code, try again!';
        lockBox.classList.remove('shake');
        void lockBox.offsetWidth;
        lockBox.classList.add('shake');
        codeInput.value = '';
        codeInput.focus();
      }
    }

    unlockBtn.addEventListener('click', tryUnlock);
    codeInput.addEventListener('keydown', function(e){
      if(e.key === 'Enter') tryUnlock();
    });

    setTimeout(function(){ codeInput.focus(); }, 300);

    /* PAGE 2 CANDLES */
    var flames = document.querySelectorAll('.flame-btn');
    var cakeSvg = document.getElementById('cakeSvg');
    var blowAllBtn = document.getElementById('blowAllBtn');
    var cakeMessage = document.getElementById('cakeMessage');
    var toPage3 = document.getElementById('toPage3');
    var outCount = 0;

    function blowCandle(fl){
      if(fl && !fl.classList.contains('out')){
        fl.classList.add('out');
        outCount++;
        if(outCount === flames.length){
          cakeMessage.classList.add('show');
          toPage3.style.display = 'inline-flex';
          confetti(90);
        }
      }
    }

    function blowAll(){
      flames.forEach(function(fl){ blowCandle(fl); });
    }

    flames.forEach(function(fl){
      fl.addEventListener('click', function(e){
        e.stopPropagation();
        blowCandle(fl);
      });
    });

    cakeSvg.addEventListener('click', blowAll);
    blowAllBtn.addEventListener('click', blowAll);
    bind('toPage3', function(){ showPage('page3'); });

    /* PAGE 3 YES / NO */
    bind('noBtn', function(){
      document.getElementById('noMessage').classList.add('show');
    });

    bind('yesBtn', function(){
      document.getElementById('noMessage').classList.remove('show');
      confetti(55);
      showPage('page4');
    });

    /* PAGE 4 GIFTS */
    document.querySelectorAll('.gift-item').forEach(function(card){
      card.addEventListener('click', function(){
        var g = card.getAttribute('data-gift');
        confetti(45);
        card.classList.add('done');
        if(g === '1') showPage('pageLetter');
        if(g === '2') showPage('pageFlowers');
        if(g === '3') showPage('pagePresent');
      });
    });

    bind('letterBack', function(){ showPage('page4'); });
    bind('flowersBack', function(){ showPage('page4'); });
    bind('presentBack', function(){ showPage('page4'); });
    bind('frameBack', function(){ showPage('page4'); });
    bind('diaryBackToGifts', function(){ showPage('page4'); });

    /* GIFT 3 PRESENT */
    var giftBig = document.getElementById('giftBig');
    var surpriseReveal = document.getElementById('surpriseReveal');
    var presentHint = document.getElementById('presentHint');
    var presentBackRow = document.getElementById('presentBackRow');

    giftBig.addEventListener('click', function(){
      giftBig.style.display = 'none';
      presentHint.style.display = 'none';
      presentBackRow.style.display = 'none';
      surpriseReveal.classList.add('show');
      confetti(120);
      typeWrite('twPresent', "Surprise! 🎁✨\n\nYou just unlocked a special photo frame made just for you, My Love! 💙", 34);
    });

    bind('presentNext', function(){ showPage('pageFrame'); });
    bind('frameToLove', function(){ showPage('lovePage'); });
    bind('loveToDiary', function(){ showPage('pageDiary'); });

    /* SPARKLES */
    var sparkleBg = document.getElementById('sparkleBg');
    var sparkleChars = ['✨','⭐','🌟','💫','✦','✧','🌻','💛'];

    for(var b=0;b<28;b++){
      var bk = document.createElement('span');
      bk.className = 'bokeh';
      var sz = 10 + Math.random()*28;
      bk.style.width = sz+'px';
      bk.style.height = sz+'px';
      bk.style.left = (Math.random()*92+2)+'%';
      bk.style.top = (Math.random()*92+2)+'%';
      bk.style.animationDelay = (Math.random()*2.5)+'s';
      sparkleBg.appendChild(bk);
    }

    for(var j=0;j<22;j++){
      var fs = document.createElement('span');
      fs.className = 'falling-sparkle';
      fs.textContent = sparkleChars[j % sparkleChars.length];
      fs.style.left = (Math.random()*96+2)+'%';
      fs.style.animationDelay = (Math.random()*5)+'s';
      fs.style.animationDuration = (4 + Math.random()*3)+'s';
      sparkleBg.appendChild(fs);
    }

    /* RESTART */
    bind('restartBtn', function(){
      codeInput.value = '';
      errorText.textContent = '';
      outCount = 0;
      flames.forEach(function(f){ f.classList.remove('out'); });
      cakeMessage.classList.remove('show');
      toPage3.style.display = 'none';
      document.getElementById('noMessage').classList.remove('show');
      document.querySelectorAll('.gift-item').forEach(function(c){ c.classList.remove('done'); });
      giftBig.style.display = 'block';
      presentHint.style.display = 'block';
      presentBackRow.style.display = 'block';
      surpriseReveal.classList.remove('show');
      showPage('page1');
      setTimeout(function(){ codeInput.focus(); }, 300);
    });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();