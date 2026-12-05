class HeroBox{
  constructor(header, desc, x,y,w,h, headerSize, descSize){
    //set all position vars of the component 
    this.x = x
    this.y = y
    this.w = w
    this.h = h
    //set the texts and the text size with default vars if they aren't passed
    this.header = header
    this.desc = desc
    this.headerSize = headerSize ?? 18
    this.descSize = descSize ?? 24
  }
  //update the sub text with a new text
  updateSub(newDesc){
    this.desc = newDesc;
  }
  draw(){
    //push/pop to draw everything at once
    push()
    // Draw Container Card
    fill(greyCol);
    stroke(goldCol);
    strokeWeight(1.5);
    //rect with rounded corners
    rect(this.x, this.y, this.w, this.h, 12); 

    // Draw a centered header
    noStroke();
    fill(whiteCol); 
    textAlign(CENTER, TOP);
    textSize(this.headerSize);
    textStyle(BOLD);
    text(this.header, this.x + this.w / 2, this.y + 14);

    // Draw sub header below the header
    fill(goldCol);
    textSize(this.descSize);
    textStyle(NORMAL);
    textAlign(CENTER, TOP);
    text(this.desc, this.x + 15, this.y + 42, this.w - 30);
    pop()
  }
}
