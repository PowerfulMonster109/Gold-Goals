class Button{
  constructor(desc,x,y,w,h, onPress, tSize=16){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.label = desc;
    this.pressTimer = 0
    this.onPress = onPress ?? (() => {})
    this.buttonHeld = false
    this.tSize = tSize
    this.bgColor = goldCol
  }  
  draw(){
    push()
    let yOffset = 0
    let shadowBlur = 100
    let borderColor = blackCol

    if(this.pressTimer > 0){
      yOffset = 3
      shadowBlur = 40
      borderColor = yellowCol
    }
    noStroke();
    fill(0, 0, 0, shadowBlur);
    rect(this.x + 2, this.y + 4 + yOffset, this.w, this.h, 10);
    
    // Button background: Gold
    fill(this.bgColor);
    strokeWeight(2);
    if (this.isHovered) {
      stroke(yellowCol); // Gold highlight on hover
    } else {
      stroke(borderColor);
    }
    
    // Draw rounded rectangle button
    rect(this.x, this.y + yOffset, this.w, this.h, 10);
    
    // Button Text: White and bold
    noStroke();
    fill(blackCol);
    textAlign(CENTER, CENTER);
    textSize(this.tSize);
    textStyle(BOLD);
    text(this.label, this.x + this.w / 2, this.y + this.h / 2 + yOffset);
    
    pop();
  }
  update(){
    this.isHovered = (mouseX > this.x && mouseX < this.x + this.w && mouseY > this.y && mouseY < this.y + this.h)
    if(this.pressTimer > 0 && !clicked){
      this.pressTimer--
    }

    if(this.isHovered && clicked) {
      this.pressTimer = 3
      this.buttonHeld = true
    }
    if(!clicked && this.buttonHeld){
      this.buttonHeld = false
      this.onClick()
    }
  }
  render(){
    this.draw()
    this.update()
  }
  onClick(){
    this.onPress()
  }  
}