class HeroBox{
  constructor(header, desc, x,y,w,h, headerSize, descSize){
    this.x = x
    this.y = y
    this.w = w
    this.h = h
    this.header = header
    this.desc = desc
    this.headerSize = headerSize ?? 18
    this.descSize = descSize ?? 24
  }
  updateSub(newDesc){
    this.desc = newDesc;
  }
  draw(){
    push()
    // 1. Container Card (Slate Navy with subtle Gold border)
    fill(greyCol);
    stroke(goldCol);
    strokeWeight(1.5);
    rect(this.x, this.y, this.w, this.h, 12); // 12px rounded corners

    // 2. Centered Header near the top
    noStroke();
    fill(whiteCol); // Crisp white
    textAlign(CENTER, TOP);
    textSize(this.headerSize);
    textStyle(BOLD);
    // X is the horizontal midpoint of the box; Y is 14px down from the top edge
    text(this.header, this.x + this.w / 2, this.y + 14);

    // 3. Sub-header / Description below the header
    fill(goldCol); // Muted cool gray
    textSize(this.descSize);
    textStyle(NORMAL);
    // Passing w - 30 as the 4th argument wraps long text automatically so it never overflows
    textAlign(CENTER, TOP);
    text(this.desc, this.x + 15, this.y + 42, this.w - 30);
    pop()
  }
}
