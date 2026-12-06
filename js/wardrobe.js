// Music-video wardrobe. Pixel art is drawn at a 32 x 64 logical resolution.
const DREAM_OUTFITS = [
  {id:'star-eye', name:'Star Eye', top:'#22232e', pants:'#527ba0', shoe:'#d5c9ae', head:'headphones', kind:'star', shorts:true},
  {id:'painter', name:'The Painter', top:'#69412d', pants:'#ad8050', shoe:'#382923', head:'beret', kind:'collar', sleeves:true},
  {id:'fur-hat', name:'Purple Dream', top:'#5532a0', pants:'#47759a', shoe:'#202127', head:'fur', kind:'jersey', shorts:true},
  {id:'mango', name:'Mango Dream', top:'#a6734c', pants:'#656a42', shoe:'#202127', head:'hair', kind:'mango'},
  {id:'white-shirt', name:'White Noise', top:'#e4e2d8', pants:'#3e4653', shoe:'#22242b', head:'headphones', kind:'collar', sleeves:true},
  {id:'soldier', name:'Dream Soldier', top:'#24242b', pants:'#35353e', shoe:'#17171c', head:'band', kind:'vest'},
  {id:'chrome', name:'Chrome Lucid', top:'#9caebf', pants:'#899bab', shoe:'#566879', head:'hair', kind:'chrome'},
  {id:'no-sleep', name:'No Sleep', top:'#303039', pants:'#615546', shoe:'#25252c', head:'cap', kind:'scarf'}
];
let dreamOutfitId='fur-hat';
try { const saved=localStorage.getItem('cronuts.wardrobe.v1'); if(DREAM_OUTFITS.some(o=>o.id===saved)) dreamOutfitId=saved; } catch (_) {}
function drawDreamOutfit(g, mode, outfitId=dreamOutfitId) {
  const o=DREAM_OUTFITS.find(x=>x.id===outfitId)||DREAM_OUTFITS[2];
  const chrome=o.kind==='chrome', skin=chrome?'#9baebe':'#a87550', skinLight=chrome?'#e3f3ff':'#c28e62', skinDark=chrome?'#52657a':'#71482f';
  const ink='#16131d', hair='#1e1921', gold=chrome?'#d9f3ff':'#e8bf76', stride=mode==='run2'?1:0;
  g.save(); g.clearRect(0,0,g.canvas.width,g.canvas.height); g.scale(g.canvas.width/32,g.canvas.height/64); g.imageSmoothingEnabled=false;
  const p=(color,x,y,w,h)=>{g.fillStyle=color;g.fillRect(x,y,w,h);};
  // Legs, trouser seams, rolled hems, boots; two alternating walk frames.
  for(let i=0;i<2;i++){
    const x=9+i*8, step=(i===stride?0:2), end=o.shorts?48:57-step;
    p(ink,x-1,41,9,19-step);p(o.pants,x,41,7,end-41);
    p('rgba(255,255,255,.19)',x+1,42,2,end-43);p('rgba(0,0,0,.23)',x+5,42,2,end-42);
    if(o.shorts){p('#8ca3b6',x,47,7,2);p(skin,x+1,49,5,8-step);p(skinDark,x+5,49,1,8-step);}
    if(o.kind==='mango'){p('#d5b53d',x+1,45+i*3,5,8);p('#f4d45c',x+1,45+i*3,2,6);}
    p(ink,x-1,56-step,9,6);p(o.shoe,x-1,56-step,8,4);p('rgba(255,255,255,.22)',x,56-step,5,1);
  }
  // Arms with shaded edges and animated hand positions.
  for(let i=0;i<2;i++){
    const x=i?25:3, off=i===stride?0:2;
    p(ink,x-1,24+off,5,18);p(skin,x,25+off,3,16);p(skinLight,x,25+off,1,12);
    if(o.sleeves){p(o.top,x,25+off,3,11);p('rgba(0,0,0,.25)',x+2,25+off,1,11);}
    p(gold,x,38+off,3,1);
  }
  p(ink,7,22,18,22);p(o.top,8,23,16,19);p('rgba(255,255,255,.16)',9,24,3,16);p('rgba(0,0,0,.25)',21,24,3,18);
  p(skinDark,13,20,6,4);p(skin,14,20,4,4);
  if(o.kind==='collar'){
    p(skinDark,14,23,4,7);p(o.top,11,23,3,4);p(o.top,18,23,3,4);p('rgba(255,255,255,.36)',12,24,2,2);p('rgba(255,255,255,.36)',18,24,2,2);
    p('rgba(0,0,0,.25)',16,30,1,11);for(let y=31;y<41;y+=4)p(gold,16,y,1,1);
  }
  if(o.kind==='star'){
    p('#d6aa62',15,26,2,12);p('#d6aa62',10,31,12,2);p('#e9d7b8',13,30,6,4);p('#4e83ab',15,31,2,2);
  }
  if(o.kind==='jersey'){p('#e4e5f1',9,27,14,2);p('#e4e5f1',11,31,10,2);p('#a9c7f1',15,29,3,9);p('#e4e5f1',9,38,14,2);}
  if(o.kind==='mango'){p(skinLight,10,26,4,5);p(skinLight,18,26,3,5);p(skinDark,15,32,2,6);p('#edb72e',3,38,4,5);p('#f8d558',3,38,2,3);}
  if(o.kind==='vest'){for(let y=27;y<39;y+=4){p('#46454c',10,y,5,2);p('#46454c',17,y,5,2);}p('#111117',15,24,2,17);}
  if(chrome){p('#d4e9f7',10,25,3,9);p('#4d6075',13,32,8,2);p('#eafaff',19,35,3,5);p('#506177',8,39,16,2);}
  if(o.kind==='scarf'){p('#78685e',8,23,4,18);p('#b3a194',9,26,2,2);p('#b3a194',9,33,2,2);}
  if(!chrome){p(gold,11,24,2,2);p(gold,13,26,2,1);p(gold,15,27,3,1);p(gold,18,26,2,1);p(gold,20,24,1,2);p(gold,16,28,1,2);}
  // Featureless face: stepped silhouette and broad edge shading only, no eyes, mouth, nose or facial hair.
  p(ink,9,9,14,11);p(ink,11,19,10,3);p(skinDark,10,10,12,9);p(skin,11,10,10,9);p(skin,12,19,8,2);p(skinLight,11,10,2,8);p(skinDark,21,11,1,8);
  p(skin,8,13,2,4);p(skinDark,23,13,2,4);
  // Curly hair and distinct headwear silhouettes.
  p(hair,9,6,14,5);p(hair,7,8,3,5);p(hair,22,7,3,5);
  for(let i=0;i<7;i++){const x=8+i*2,y=4+(i%3===1?0:2);p(hair,x,y,4,5);p('#39303a',x+1,y,2,1);}
  if(o.head==='headphones'){p('#0d111a',6,8,4,9);p('#0d111a',22,8,4,9);p('#526174',7,9,1,6);p('#526174',24,9,1,6);}
  if(o.head==='beret'){p(ink,6,5,19,5);p('#795039',7,4,17,5);p('#a47851',9,4,10,1);p('#513424',5,8,21,2);}
  if(o.head==='fur'){p('#523321',6,5,20,6);p('#986943',8,3,16,4);p('#b18a59',6,8,4,10);p('#b18a59',22,8,4,10);p('#725033',7,11,2,5);p('#725033',23,11,2,5);}
  if(o.head==='band'){p('#11131b',8,9,16,3);p('#5f5961',9,9,13,1);}
  if(o.head==='cap'){p('#161821',7,4,18,6);p('#343641',9,3,13,2);p('#466450',7,9,20,2);p('#e1e2de',15,5,3,3);p('#76665d',7,11,3,14);p('#76665d',23,11,3,14);}
  g.restore();
}
function initDreamWardrobe(){
  const panel=document.getElementById('dreamWardrobe'), grid=document.getElementById('dreamWardrobeGrid'), close=document.getElementById('dreamWardrobeClose');
  let opener=null;
  function render(){
    grid.replaceChildren();
    DREAM_OUTFITS.forEach(o=>{
      const button=document.createElement('button');button.type='button';button.className='dream-skin';button.setAttribute('aria-pressed',String(o.id===dreamOutfitId));
      const portrait=document.createElement('canvas');portrait.width=64;portrait.height=128;drawDreamOutfit(portrait.getContext('2d'),'run1',o.id);
      const name=document.createElement('span');name.textContent=o.name;button.append(portrait,name);
      button.onclick=()=>{dreamOutfitId=o.id;try{localStorage.setItem('cronuts.wardrobe.v1',o.id);}catch(_){} if(player.outfit==='normal'){updatePlayerTexture();draw();} render();grid.querySelector('[aria-pressed="true"]')?.focus();};
      grid.append(button);
    });
  }
  function shut(){panel.classList.add('hidden');opener?.focus();}
  for(const id of ['dreamWardrobeTitle','dreamWardrobePause'])document.getElementById(id).addEventListener('click',e=>{opener=e.currentTarget;render();panel.classList.remove('hidden');close.focus();});
  close.addEventListener('click',shut);
  panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();shut();} if(e.key==='Tab'){const buttons=[...panel.querySelectorAll('button')],first=buttons[0],last=buttons[buttons.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
}
