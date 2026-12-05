class SelectField{
  constructor(x, y, w, h, categories){
    //p5.js category select object
    this.field = createSelect();
    //set all var positions
    this.field.position(x,y)
    this.field.size(w,h)

    //fill the field with provided options
    for (let category of categories) {
      this.field.option(category)
    }

    //styling to set font, bg color, text color, size, border radius, shadow, and text padding
    this.field.style("background-color", greyCol);
    this.field.style("color", whiteCol); 
    this.field.style("font-size", "16px"); 
    this.field.style("font-family", "sans-serif"); 
    this.field.style("outline", "none"); 
    this.field.style("box-shadow", "0 4px 6px rgba(0, 0, 0, 0.3)");
    this.field.style('box-sizing', 'border-box')
    this.field.style("border-radius", "10px"); 
    this.field.style("padding", "0 8px"); 

    //hide all DOM elements intially
    this.field.hide()


    //border based on user hovering
    let defaultBorder = '2px solid #283246';
    let activeBorder = `2px solid ${yellowCol}`;
    
    // When user clicks/focuses on the input field
    this.field.elt.addEventListener("focus", () => {
        this.field.style("border", activeBorder);
        this.field.style("box-shadow", "0 0 10px rgba(212, 175, 55, 0.3)"); 
 
    });

    // When user clicks away from the input field
    this.field.elt.addEventListener("blur", () => {
        this.field.style("border", defaultBorder);
        this.field.style("box-shadow", "0 4px 6px rgba(0, 0, 0, 0.3)");
    });
  }
  show(){
    //show the element
    this.field.show()
  }
  hide(){
    //hide the element
    this.field.hide()
  }
  getValue(){
    //return the value of the field - user input. Accounts for lag behind by setting val twice if it doesn't work initially.
    let val = this.field.value();
    if (!val && this.field.elt) {
      val = this.field.elt.value;
    }
    return val;
  }
  //adds an option to the element
  addOption(option){
    this.field.option(option)
  }
}