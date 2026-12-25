let particles=[];
let palette;
let seed=73;
function setup(){
  const wrap=document.getElementById("canvas-wrap");
  const c=createCanvas(wrap.clientWidth,wrap.clientHeight);
  c.parent("canvas-wrap");
  pixelDensity(Math.min(window.devicePixelRatio||1,2));
  colorMode(HSB,360,100,100,100);
  noLoop();
  generate();
}
function generate(){
  randomSeed(seed);
  noiseSeed(seed);
  palette=[color(266,38,96,70),color(193,48,94,65),color(324,38,98,65),color(42,35,100,65)];
  particles=[];
  for(let i=0;i<1800;i++){
    let a=random(TWO_PI),r=random(.08,.48)*min(width,height);
    particles.push({a,r,speed:random(-.003,.003),size:random(.5,2.1),tone:random(palette)});
  }
  redraw();
}
function draw(){
  background(250,35,7);
  let cx=width/2,cy=height/2;
  noFill();
  for(let ring=0;ring<34;ring++){
    let radius=25+ring*min(width,height)*.012;
    stroke(270,20,75,12-ring*.25);
    strokeWeight(.7);
    ellipse(cx,cy,radius*2,radius*2);
  }
  for(let p of particles){
    let a=p.a+frameCount*p.speed;
    let wobble=noise(cos(a)*1.4+seed,sin(a)*1.4,frameCount*.001)*35;
    let x=cx+cos(a)*(p.r+wobble);
    let y=cy+sin(a)*(p.r+wobble)*.72;
    let d=dist(mouseX,mouseY,x,y);
    if(mouseX>=0&&mouseX<=width&&mouseY>=0&&mouseY<=height&&d<115){
      x+=(x-mouseX)/max(d,8)*((115-d)*.22);
      y+=(y-mouseY)/max(d,8)*((115-d)*.22);
    }
    stroke(p.tone);
    strokeWeight(p.size);
    point(x,y);
  }
  for(let i=0;i<7;i++){
    let a=frameCount*.002+i*TWO_PI/7;
    let x=cx+cos(a)*min(width,height)*.29;
    let y=cy+sin(a)*min(width,height)*.21;
    noStroke();fill(270,35,100,7);circle(x,y,35);
    fill(0,0,100,80);circle(x,y,3);
  }
}
function mouseMoved(){redraw()}
function mouseDragged(){redraw()}
function keyPressed(){
  if(key==="r"||key==="R"){seed=floor(random(100000));generate()}
  if(key==="s"||key==="S")saveCanvas("pixeltheory-chromatic-orbit","png");
}
function windowResized(){
  const wrap=document.getElementById("canvas-wrap");
  resizeCanvas(wrap.clientWidth,wrap.clientHeight);
  generate();
}
