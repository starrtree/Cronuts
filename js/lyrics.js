// Set trackSrc and the exact start/end seconds once the mastered song is provided.
// Optional wordStarts contains absolute song seconds, one per displayed word.
// Optional loopStart:0 permits cumulative playback from song start if desired.
const DREAM_AUDIO_CONFIG = {trackSrc:'',segments:{
  // 1:{start:0,end:0,wordStarts:[],loopStart:0}
}};
let dreamAudio=null, dreamAudioFrame=null, dreamAudioSegment=null, dreamAudioLoop=false, dreamAudioToken=0;
let dreamLyricFrame=null;
function dreamSegment(index){
  const s=DREAM_AUDIO_CONFIG.segments[index+1];
  return DREAM_AUDIO_CONFIG.trackSrc && s && Number.isFinite(s.start) && Number.isFinite(s.end) && s.start>=0 && s.end>s.start ? s:null;
}
function stopDreamAudio(){
  dreamAudioToken++;
  if(dreamAudioFrame!==null)cancelAnimationFrame(dreamAudioFrame);
  dreamAudioFrame=null;
  if(dreamAudio){dreamAudio.pause();dreamAudio.muted=false;}
  dreamAudioSegment=null;dreamAudioLoop=false;
}
function pauseDreamAudio(){
  dreamAudioToken++;
  if(dreamAudioFrame!==null)cancelAnimationFrame(dreamAudioFrame);
  dreamAudioFrame=null;
  if(dreamAudio)dreamAudio.pause();
}
function resumeDreamAudio(){
  if(!dreamAudio||!dreamAudioSegment)return;
  const token=++dreamAudioToken;
  dreamAudio.play().then(()=>{if(token===dreamAudioToken){if(dreamAudioFrame!==null)cancelAnimationFrame(dreamAudioFrame);dreamAudioFrame=requestAnimationFrame(tickDreamAudio);}}).catch(()=>{});
}
function tickDreamAudio(){
  dreamAudioFrame=null;
  if(!dreamAudio||!dreamAudioSegment||dreamAudio.paused)return;
  if(dreamAudio.currentTime>=dreamAudioSegment.end-.025){
    if(dreamAudioLoop)dreamAudio.currentTime=dreamAudioSegment.loopStart;
    else {dreamAudio.pause();return;}
  }
  dreamAudioFrame=requestAnimationFrame(tickDreamAudio);
}
function playDreamAudio(index,loop){
  stopDreamAudio();
  const s=dreamSegment(index);if(!s)return;
  if(!dreamAudio){
    dreamAudio=new Audio();dreamAudio.preload='auto';
    dreamAudio.addEventListener('ended',()=>{
      if(!dreamAudioSegment||!dreamAudioLoop)return;
      dreamAudio.currentTime=dreamAudioSegment.loopStart;
      resumeDreamAudio();
    });
  }
  const absolute=new URL(DREAM_AUDIO_CONFIG.trackSrc,document.baseURI).href;
  if(dreamAudio.src!==absolute)dreamAudio.src=absolute;
  const loopStart=Number.isFinite(s.loopStart)&&s.loopStart>=0&&s.loopStart<s.end?s.loopStart:s.start;
  dreamAudioSegment={...s,loopStart};dreamAudioLoop=loop;
  const token=dreamAudioToken;
  const seekAndPlay=()=>{
    if(token!==dreamAudioToken)return;
    try{dreamAudio.currentTime=loop?loopStart:s.start;}catch(_){}
    dreamAudio.muted=false;
    dreamAudio.play().then(()=>{if(token===dreamAudioToken)dreamAudioFrame=requestAnimationFrame(tickDreamAudio);}).catch(()=>{});
  };
  if(dreamAudio.readyState>=1)seekAndPlay();
  else {
    dreamAudio.addEventListener('loadedmetadata',seekAndPlay,{once:true});
    // Unlock audio during a user gesture without playing an unrelated portion of the track.
    dreamAudio.muted=true;
    dreamAudio.play().catch(()=>{});
  }
}
function prepareDreamIntro(index,play){
  if(dreamLyricFrame!==null)cancelAnimationFrame(dreamLyricFrame);
  dreamLyricFrame=null;
  const level=levels[index], box=document.getElementById('dreamIntroLyric'),hint=document.getElementById('dreamIntroHint'),replay=document.getElementById('dreamReplayLyric');
  box.replaceChildren();
  const words=String(level.lyric||'').trim().split(/\s+/);
  const spans=words.map((word,i)=>{const span=document.createElement('span');span.className='dream-lyric-word';span.textContent=word;box.append(span);if(i<words.length-1)box.append(document.createTextNode(' '));return span;});
  hint.textContent='Hint: '+(level.hint||level.startHint||'Look for clues in the lyric.');
  const s=dreamSegment(index);
  replay.classList.toggle('hidden',!s);
  function animate(){
    if(dreamLyricFrame!==null)cancelAnimationFrame(dreamLyricFrame);
    spans.forEach(span=>span.classList.remove('lit'));
    const start=performance.now();
    function frame(now){
      if(levelIntro.classList.contains('hidden')){dreamLyricFrame=null;return;}
      const elapsed=(now-start)/1000;
      const timed=s&&dreamAudioSegment&&dreamAudio&&!dreamAudio.paused&&dreamAudio.currentTime>=s.start;
      let remaining=false;
      spans.forEach((span,i)=>{
        const absoluteTime=s?.wordStarts?.[i];
        const threshold=timed?(Number.isFinite(absoluteTime)?absoluteTime:s.start+(s.end-s.start)*i/Math.max(1,spans.length)):i*.24;
        const lit=(timed?dreamAudio.currentTime:elapsed)>=threshold;
        span.classList.toggle('lit',lit);if(!lit)remaining=true;
      });
      if(remaining)dreamLyricFrame=requestAnimationFrame(frame);else dreamLyricFrame=null;
    }
    dreamLyricFrame=requestAnimationFrame(frame);
  }
  replay.onclick=()=>{playDreamAudio(index,false);animate();};
  if(play){playDreamAudio(index,false);animate();}
  else spans.forEach(span=>span.classList.add('lit'));
}
