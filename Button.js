class Button{
  constructor(desc,x,y,w,h, onPress, tSize=16){
    //set all position vars for the button
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    //set the text label
    this.label = desc;
    //timer for button pressed
    this.pressTimer = 0
    //onPress func user can pass in
    this.onPress = onPress ?? (() => {})
    //var to see if button is held
    this.buttonHeld = false
    //optional var for text size - default value is 16
    this.tSize = tSize
    this.bgColor = goldCol
  }  
  draw(){
    push()
    //calculate yOffset based on if user clicks
    let yOffset = 0
    //shadow/border color for the button
    let shadowBlur = 100
    let borderColor = blackCol

    //if user is pressing the button, set visual vars to show this
    if(this.pressTimer > 0){
      yOffset = 3
      shadowBlur = 40
      borderColor = yellowCol
    }
    noStroke();
    //fill button opacity, draw button as a rect with a bit of rounding
    fill(0, 0, 0, shadowBlur);
    rect(this.x + 2, this.y + 4 + yOffset, this.w, this.h, 10);
    
    // Button background: Gold
    fill(this.bgColor);
    strokeWeight(2);
    if (this.isHovered) {
      stroke(yellowCol); // Gold highlight on hover
    } else {
      stroke(borderColor); //Black either way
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
    //check if user is hovering on the button to change border color
    this.isHovered = (mouseX > this.x && mouseX < this.x + this.w && mouseY > this.y && mouseY < this.y + this.h)
    if(this.pressTimer > 0 && !clicked){
      this.pressTimer--
    }

    //check for global user clicked and if user is hovering over the button to change buttonHeld var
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
    //run all methods of the button - draw it and update it
    this.draw()
    this.update()
  }
  onClick(){
    //run the user passed onPress func on button click
    this.onPress()
  }  
}