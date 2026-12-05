class InputField {
  constructor(initText, type, x, y, w, h) {
    //set type of field
    this.type = type ?? 'text'
    //p5.js input field 
    this.field = createInput(initText, this.type);
    //set position vars
    this.field.position(x, y);
    this.field.size(w, h);

    //field styling
    this.field.style("background-color", greyCol);
    this.field.style("color", whiteCol); 
    this.field.style("border", "2px solid #283246"); 
    this.field.style("border-radius", "10px"); 
    this.field.style("padding", "0 16px"); 
    this.field.style("font-size", "18px"); 
    this.field.style("font-family", "sans-serif"); 
    this.field.style("outline", "none"); 
    this.field.style("box-shadow", "0 4px 6px rgba(0, 0, 0, 0.3)");
    this.field.style('box-sizing', 'border-box')

    //hide field initially
    this.field.hide()

    //border color based on whether user is focusing
    let defaultBorder = '2px solid #283246';
    let activeBorder = `2px solid ${yellowCol}`;
    
    // When user clicks/focuses on the input field
    this.field.elt.addEventListener("focus", () => {
        this.field.style("border", activeBorder);
        this.field.style("box-shadow", "0 0 10px rgba(212, 175, 55, 0.3)"); 

      // Clear placeholder text on first focus if it matches initial text
        if (this.field.value() === initText) {
          this.field.value("");
        }
    });

    // When user clicks away from the input field
    this.field.elt.addEventListener("blur", () => {
        this.field.style("border", defaultBorder);
        this.field.style("box-shadow", "0 4px 6px rgba(0, 0, 0, 0.3)");

      // Restore placeholder if left empty
        if (this.field.value() === "") {
          this.field.value(initText);
        }
    });
  }
  getValue(){
    //return the fields value - user input
    return this.field.value()
  }
  show(){
    //show the field
    this.field.show()
  }
  hide(){
    //hide the field
    this.field.hide()
  }
}
