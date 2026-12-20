(() => {
  'use strict';
  const video = document.querySelector('#introduction video');
  if (!video) return;
  const frame = video.closest('.video-frame');
  const picture = document.createElement('div'); picture.className = 'video-picture';
  video.before(picture); picture.append(video);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Thematic cue timings supplied in the user's reference HTML; not a transcript.
  const cues = [
    {start:0, end:3.2, label:'Introduction', kicker:'NEHEMIA F. SHURY', words:['Identity.', 'Security.', 'Purpose.'], detail:'A hands-on engineering portfolio', tone:'blue'},
    {start:3.2, end:8.5, label:'My focus', kicker:'IDENTITY / CLOUD / GOVERNANCE', words:['Building', 'security', 'with intent.'], detail:'M.S. in Cybersecurity Candidate', tone:'blue'},
    {start:8.5, end:18, label:'Lab evidence', kicker:'FROM KNOWLEDGE TO PRACTICE', words:['Show', 'the work.'], detail:'Configuration. Validation. Clear explanations.', tone:'mint'},
    {start:18, end:25.4, label:'Identity controls', kicker:'IDENTITY LIFECYCLE & GROUP POLICY', words:['The right access.', 'For the right task.'], detail:'Scoped membership · Least privilege', tone:'blue'},
    {start:25.4, end:34, label:'Cloud & PAM', kicker:'ENTERPRISE SECURITY TRACKS', words:['Entra ID.', 'Cloud.', 'CyberArk.'], detail:'Identity · Workload protection · Privileged access', tone:'blue'},
    {start:34, end:40.2, label:'My method', kicker:'BUSINESS REQUEST → TECHNICAL CONTROL', words:['Start with why.', 'Constrain the how.'], detail:'Business requirement → Least-privilege change', tone:'blue'},
    {start:40.2, end:44.5, label:'Allowed / blocked', kicker:'TEST BOTH SIDES OF THE BOUNDARY', words:['✓ Allowed.', '× Blocked.'], detail:'Validate the intended action—and its limits.', tone:'split'},
    {start:44.5, end:50, label:'Explore the labs', kicker:'THANK YOU FOR WATCHING', words:['See the controls.', 'Explore the work.'], detail:'Continue with the project notebooks below.', tone:'mint'}
  ];
  const overlay = document.createElement('div');
  overlay.className = 'motion-overlay'; overlay.setAttribute('aria-hidden','true'); overlay.hidden = true;
  frame.append(overlay);
  const exitFullscreen = document.createElement('button');
  exitFullscreen.type = 'button'; exitFullscreen.className = 'motion-exit'; exitFullscreen.textContent = 'Exit expanded view ×';
  exitFullscreen.addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); });
  frame.append(exitFullscreen);
  const startScreen = document.createElement('div'); startScreen.className = 'video-start-screen';
  const playButton = document.createElement('button'); playButton.type = 'button'; playButton.className = 'video-start-button';
  playButton.textContent = '▶ Play video · 49 seconds'; startScreen.append(playButton); picture.append(startScreen);
  playButton.addEventListener('click', async () => {
    if (video.ended) video.currentTime = 0;
    try { await video.play(); }
    catch (_) { playButton.textContent = '▶ Try playing again'; }
  });
  video.addEventListener('play', () => {startScreen.hidden = true;});
  video.addEventListener('ended', () => {
    startScreen.hidden = false; startScreen.classList.add('video-replay-screen');
    playButton.textContent = '↻ Replay video · 49 seconds';
  });
  video.addEventListener('seeking', () => {startScreen.hidden = true;});
  const toolbar = document.createElement('div'); toolbar.className = 'motion-toolbar';
  toolbar.innerHTML = '<span class="motion-label">ANIMATED HIGHLIGHTS</span><div><button type="button" class="motion-toggle" aria-pressed="true">Highlights on</button><button type="button" class="motion-fullscreen">Expand ↗</button></div>';
  frame.after(toolbar);
  const chapters = document.createElement('details'); chapters.className = 'video-chapters';
  chapters.innerHTML = '<summary>Jump to a chapter <span>8 moments / 0:49</span></summary><div class="chapter-grid"></div><p>Visual highlights follow the supplied reference timing; they are not word-for-word captions.</p>';
  toolbar.after(chapters);
  const buttons = [];
  let enabled = true, currentIndex = -1, started = false;
  const timeLabel = time => `0:${String(Math.floor(time)).padStart(2,'0')}`;
  cues.forEach((cue,index) => {
    const button = document.createElement('button'); button.type = 'button';
    const time = document.createElement('span'); time.textContent = timeLabel(cue.start);
    button.append(time, cue.label); button.setAttribute('aria-label', `${cue.label}, ${timeLabel(cue.start)}`);
    button.addEventListener('click', () => {
      if (!Number.isFinite(video.duration)) { video.load(); return; }
      started = true; video.currentTime = cue.start; render();
      // Seeking previews the chapter without unexpectedly starting sound.
    });
    chapters.querySelector('.chapter-grid').append(button); buttons.push(button);
  });
  function render() {
    const index = cues.findIndex(cue => video.currentTime >= cue.start && video.currentTime < cue.end);
    overlay.hidden = !enabled || index < 0;
    overlay.classList.toggle('motion-paused',video.paused);
    buttons.forEach((button,i) => { if (i === index && started) button.setAttribute('aria-current','true'); else button.removeAttribute('aria-current'); });
    if (index < 0 || index === currentIndex) return;
    currentIndex = index;
    const cue = cues[index];
    overlay.replaceChildren(); overlay.dataset.tone = cue.tone;
    const badge = document.createElement('div'); badge.className = 'motion-chapter'; badge.textContent = `${String(index+1).padStart(2,'0')} / 08 · ${cue.label}`;
    const titleBlock = document.createElement('div'); titleBlock.className = 'motion-title-block';
    const kicker = document.createElement('p'); kicker.className = 'motion-kicker'; kicker.textContent = cue.kicker;
    const title = document.createElement('p'); title.className = 'motion-title';
    cue.words.forEach((word,i) => { const span = document.createElement('span'); span.textContent = word; span.className = `motion-word word-${i}`; title.append(span); });
    const detail = document.createElement('p'); detail.className = 'motion-detail'; detail.textContent = cue.detail;
    titleBlock.append(kicker,title,detail); overlay.append(badge,titleBlock);
    overlay.classList.toggle('motion-still',reducedMotion.matches);
    overlay.classList.toggle('motion-paused',video.paused);
  }
  toolbar.querySelector('.motion-toggle').addEventListener('click', event => {
    enabled = !enabled; event.currentTarget.setAttribute('aria-pressed',String(enabled));
    event.currentTarget.textContent = enabled ? 'Highlights on' : 'Highlights off'; render();
  });
  const expand = toolbar.querySelector('.motion-fullscreen');
  if (!frame.requestFullscreen) expand.hidden = true;
  expand.addEventListener('click', async () => {
    try { if (document.fullscreenElement === frame) await document.exitFullscreen(); else await frame.requestFullscreen(); }
    catch (_) { expand.textContent = 'Use player fullscreen'; }
  });
  video.addEventListener('play', () => {started = true;render();overlay.classList.remove('motion-paused');});
  video.addEventListener('pause', () => overlay.classList.add('motion-paused'));
  ['timeupdate','seeking','seeked','ended','loadedmetadata'].forEach(event => video.addEventListener(event,render));
  reducedMotion.addEventListener('change', () => overlay.classList.toggle('motion-still', reducedMotion.matches));
  render();
})();
