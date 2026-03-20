
let irisX, irisY;
let irisSize = 300;
let pupilSize = 120;

function setup() {
  createCanvas(800, 600);
  background(0);

  irisX = width/2;
  irisY = height/2;
}

function draw() {

  // warm iris colors
  stroke(
    random(160,220),
    random(100,160),
    random(40,80),
    100
  );

  let d = dist(mouseX, mouseY, irisX, irisY);

  if (mouseIsPressed && d < irisSize/2 + 80) {

    let angle = atan2(mouseY - irisY, mouseX - irisX);

    let inner = pupilSize/2;
    let outer = irisSize/2 + random(20,80);

    let x1 = irisX + cos(angle) * inner;
    let y1 = irisY + sin(angle) * inner;

    let x2 = irisX + cos(angle) * outer;
    let y2 = irisY + sin(angle) * outer;

    // main fiber
    line(x1,y1,x2,y2);

    // symmetry
    line(width-x1,y1,width-x2,y2);
    line(x1,height-y1,x2,height-y2);
    line(width-x1,height-y1,width-x2,height-y2);
  }

  // pupil
  noStroke();
  fill(0);
  ellipse(irisX, irisY, pupilSize, pupilSize);

  // iris boundary
  noFill();
  stroke(170,110,60);
  ellipse(irisX, irisY, irisSize, irisSize);
}

function keyPressed(){
  if(key === 'c' || key === 'C'){
    background(0);
  }
}