let scene="orbit",seed=73,particles=[],flowPoints=[],t=0;
const descriptions={
  orbit:{number:"01",kicker:"STUDY 01 / ORBITAL GEOMETRY",title:"Chromatic Orbit",description:"Particles trace a quiet dance around an invisible centre."},
  fractal:{number:"02",kicker:"STUDY 02 / RECURSIVE FORMS",title:"Fractal Garden",description:"A branching garden grows from one simple repeating rule."},
  flow:{number:"03",kicker:"STUDY 03 / VECTOR FIELDS",title:"Liquid Lines",description:"Curved paths reveal the invisible shape of a flowing field."},
  wave:{number:"04",kicker:"STUDY 04 / OSCILLATION",title:"Soft Frequencies",description:"Layered waves turn mathematical rhythms into soft landscapes."}
};
function setup(){
  const wrap=document.getElementById("canvas-wrap");
  const canvas=createCanvas(wrap.clientWidth,wrap.clientHeight);
  canvas.parent("canvas-wrap");
  pixelDensity(Math.min(window.devicePixelRatio||1,2));
  colorMode(HSB,360,100,100,100);
  background(250,35,7);
  initializeScene();
  document.querySelectorAll(".experiment-card").forEach(button=>button.addEventListener("click",()=>setScene(button.dataset.scene)));
  document.getElementById("regenerate").addEventListener("click",randomize);
  document.getElementById("save").addEventListener("click",()=>saveCanvas("pixeltheory-"+scene,"png"));
  document.addEventListener("keydown",event=>{if(event.target.tagName==="BUTTON")return;if(event.key.toLowerCase()==="r")randomize();if(event.key.toLowerCase()==="s")saveCanvas("pixeltheory-"+scene,"png")});
}
function setScene(next){
  scene=next;
  document.querySelectorAll(".experiment-card").forEach(button=>{const active=button.dataset.scene===scene;button.classList.toggle("active",active);button.setAttribute("aria-selected",String(active))});
  const info=descriptions[scene];
  document.getElementById("study-number").textContent=info.number;
  document.getElementById("work-kicker").textContent=info.kicker;
  document.getElementById("work-title").textContent=info.title;
  document.getElementById("work-description").textContent=info.description;
  initializeScene();
}
function randomize(){seed=floor(random(1000000));initializeScene()}
function initializeScene(){
  randomSeed(seed);noiseSeed(seed);particles=[];flowPoints=[];t=0;
  const total=scene==="orbit"?1700:scene==="flow"?95:scene==="wave"?0:0;
  for(let i=0;i<total;i++)particles.push({a:random(TWO_PI),r:random(.06,.48)*min(width,height),speed:random(-.004,.004),size:random(.5,2.2),hue:random([265,190,325,42])});
  for(let i=0;i<65;i++)flowPoints.push({x:random(width),y:random(height),hue:random([190,220,270,310])});
  drawArtwork();
}
function draw(){if(scene==="flow"){t+=.002;drawArtwork()}}
function drawArtwork(){
  background(250,35,7);
  if(scene==="orbit")drawOrbit();
  if(scene==="fractal")drawFractal();
  if(scene==="flow")drawFlow();
  if(scene==="wave")drawWaves();
}
function drawOrbit(){
  const cx=width/2,cy=height/2;
  noFill();
  for(let ring=0;ring<36;ring++){stroke(270,22,80,13-ring*.25);strokeWeight(.7);ellipse(cx,cy,28+ring*min(width,height)*.012,28+ring*min(width,height)*.012)}
  for(const p of particles){
    const a=p.a+t*p.speed*80,wobble=noise(cos(a)*1.4+seed,sin(a)*1.4)*34;
    let x=cx+cos(a)*(p.r+wobble),y=cy+sin(a)*(p.r+wobble)*.72;
    const d=dist(mouseX,mouseY,x,y);
    if(d<125){x+=(x-mouseX)/max(d,8)*(125-d)*.2;y+=(y-mouseY)/max(d,8)*(125-d)*.2}
    stroke(p.hue,40,98,75);strokeWeight(p.size);point(x,y);
  }
  for(let i=0;i<7;i++){const a=t*.3+i*TWO_PI/7,x=cx+cos(a)*min(width,height)*.29,y=cy+sin(a)*min(width,height)*.21;noStroke();fill(270,35,100,8);circle(x,y,35);fill(0,0,100,85);circle(x,y,3)}
}
function branch(x,y,len,angle,depth){
  if(depth===0||len<2)return;
  const sway=sin(t*.4+depth)*.035;
  const nx=x+cos(angle+sway)*len,ny=y+sin(angle+sway)*len;
  stroke(145-depth*5,35,85,65-depth*3);strokeWeight(max(.55,depth*.48));line(x,y,nx,ny);
  noStroke();fill(280-depth*5,25,100,65);circle(nx,ny,max(1.3,depth*.8));
  branch(nx,ny,len*.72,angle-.42,depth-1);branch(nx,ny,len*.72,angle+.42,depth-1);
}
function drawFractal(){
  const roots=width<520?3:5;
  for(let i=0;i<roots;i++){const x=width*(i+1)/(roots+1),h=min(height*.32,130)+randomSeedValue(i)*45;branch(x,height-12,h,-HALF_PI,8)}
  noStroke();fill(270,25,95,55);for(let i=0;i<28;i++){const x=(noise(i*4+seed)*width),y=height*.72+noise(i*7+seed+20)*height*.25;circle(x,y,random(1,3))}
}
function randomSeedValue(i){return noise(i*9+seed)}
function drawFlow(){
  for(let p of flowPoints){let x=p.x,y=p.y;noFill();stroke(p.hue,45,95,24);strokeWeight(1);
    for(let step=0;step<170;step++){const angle=noise(x*.003+seed,y*.003+seed,t+step*.0004)*TWO_PI*2.2;const nx=x+cos(angle)*2.1,ny=y+sin(angle)*2.1;line(x,y,nx,ny);x=nx;y=ny;if(x<0||x>width||y<0||y>height)break}
  }
  noStroke();fill(275,25,100,80);circle(mouseX,mouseY,3);
}
function drawWaves(){
  const layers=34;
  for(let layer=0;layer<layers;layer++){
    const base=height*.25+layer*height*.018;
    noFill();stroke(205+layer*2.2,35,96,48);strokeWeight(1);
    beginShape();
    for(let x=0;x<=width+5;x+=4){const n=noise(x*.004+seed,layer*.09,t*.5);const influence=dist(x,base,mouseX,mouseY);const bump=mouseX>=0?max(0,1-influence/180)*22:0;const y=base+sin(x*.012+layer*.23+t*2)*16+n*32+bump;vertex(x,y)}
    endShape();
  }
  noStroke();fill(275,35,100,7);ellipse(width/2,height*.65,width*.7,height*.25);
}
function mouseMoved(){if(scene!=="flow")drawArtwork()}
function mouseDragged(){drawArtwork()}
function windowResized(){const wrap=document.getElementById("canvas-wrap");resizeCanvas(wrap.clientWidth,wrap.clientHeight);initializeScene()}
