class SelectField{
  constructor(x, y, w, h, categories){
    this.field = createSelect();
    this.field.position(x,y)
    this.field.size(w,h)

    for (let category of categories) {
      this.field.option(category)
    }
    
    this.field.style("background-color", greyCol);
    this.field.style("color", whiteCol); 
    this.field.style("font-size", "16px"); 
    this.field.style("font-family", "sans-serif"); 
    this.field.style("outline", "none"); 
    this.field.style("box-shadow", "0 4px 6px rgba(0, 0, 0, 0.3)");
    this.field.style('box-sizing', 'border-box')
    this.field.style("border-radius", "10px"); 
    this.field.style("padding", "0 8px"); 

    this.field.hide()

    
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
    this.field.show()
  }
  hide(){
    this.field.hide()
  }
  getValue(){
    this.field.value()
  }
}