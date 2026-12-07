// Non-gameplay rendering layer: deterministic pixel textures and contact shadows.
function drawDreamTileDepth(level,obj,r,c){
  if(['surf_runner','mind_manifest','vision_hangman','car_runner','tile_light_up','drop_catch'].includes(level.type)||level.title.includes('Eye Test'))return;
  const n=game.fixedTileSize,x=obj.x,y=obj.y;
  ctx.save();
  if(obj.char==='#'){
    ctx.fillStyle='rgba(0,0,0,.23)';ctx.fillRect(x+2,y+5,n-2,n-3);
    ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(x+2,y+1,n-4,3);
    ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(x+2,y+n-5,n-4,4);
  } else if(['.',' ','P'].includes(obj.char)){
    ctx.fillStyle=(r+c)%2?'rgba(255,255,255,.025)':'rgba(0,0,0,.035)';ctx.fillRect(x,y,n,n);
    ctx.fillStyle='rgba(255,255,255,.055)';ctx.fillRect(x+((r*13+c*7)%Math.max(1,n-5)),y+((r*7+c*11)%Math.max(1,n-4)),3,2);
    ctx.fillStyle='rgba(0,0,0,.05)';ctx.fillRect(x,y+n-1,n,1);
  }
  ctx.restore();
}
function drawDreamAtmosphere(){
  if(!canvas.width||!canvas.height)return;
  ctx.save();
  const g=ctx.createLinearGradient(0,0,0,canvas.height);g.addColorStop(0,'rgba(9,5,24,.23)');g.addColorStop(.55,'rgba(255,216,180,.045)');g.addColorStop(1,'rgba(8,5,22,.12)');ctx.fillStyle=g;ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='rgba(255,241,213,.17)';
  const time=Date.now()/90;
  for(let i=0;i<22;i++){const x=((i*137+time*(1+i%3)-game.camera.x*.12)%canvas.width+canvas.width)%canvas.width;const y=((i*71-game.camera.y*.08)%canvas.height+canvas.height)%canvas.height;ctx.fillRect(Math.floor(x),Math.floor(y),i%4===0?2:1,i%4===0?2:1);}
  ctx.restore();
}
function drawDreamContactShadow(){
  if(player.outfit==='surfer')return;
  const scale=player.scale||1;
  const cx=player.x+player.width/2, cy=player.y+player.height/2;
  const footFraction=player.outfit==='normal'?62/64:player.outfit==='car'?120/128:125/128;
  const footY=cy+(footFraction-.5)*player.height*scale;
  const rx=player.width*.44*scale, ry=player.width*.12*scale;
  ctx.save();ctx.fillStyle='rgba(0,0,0,.21)';ctx.beginPath();ctx.ellipse(cx,footY+ry*.35,rx,ry,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.19)';ctx.beginPath();ctx.ellipse(cx,footY+ry*.22,rx*.68,ry*.62,0,0,Math.PI*2);ctx.fill();ctx.restore();
}
