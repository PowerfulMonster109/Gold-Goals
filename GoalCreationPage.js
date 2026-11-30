class GoalCreationPage{
  constructor(){
    this.catagories = ["cat1","cat3"]
    
    this.goalField = new InputField("","goal objective",50,50,200,100)
    this.goalField.field.attribute("placeholder", "Enter Goal");
    
    this.categoryField = new SelectField(50,200,200,100,this.catagories)
    this.categoryField.field.attribute("placeholder", "Enter Catagory");
    
    this.dateField = new InputField("","goal objective",300,50,200,100)
    this.dateField.field.attribute("placeholder", "Enter Date(y/m/d)");
    
    this.priorityField = new InputField("","goal Objective",300,200,200,100)
    this.priorityField.field.attribute("placeholder", "Enter Priority");

    this.cancelButton = new Button("Cancel Goal Creation", 300,450,200,100,() => print("Archive"))
    
    this.makeGoalButton = new Button("Create Goal",50,450,200,100,() => print("Archive"))
    
    this.makeCategoryField = new InputField("","goal Objective",50,325,200,100)
    this.makeCategoryField.field.attribute("placeholder", "New Catagory");
    
    this.makeCategoryButton = new Button("Create New Catagory",300,325,200,100, () => this.addCategory())
  }  
  draw(){
    background(bgCol)
    this.cancelButton.render()
    this.makeCategoryButton.render()
    this.makeGoalButton.render()
    //print(this.catagoryField.getValue())
    //print(this.catagories)
  }
  addCategory(){
    this.catagories.push("cat4")

    
    /*
  for(let x = 0; x > this.catagories; x = x + 1){
    if(this.catagories[x] == this.MakeCatagoryField.getValue){
      print("no")
    }
  }
    */
  }
  
  makeGoal(){
    goal1 = new goal()
  }
  cancelGoal(){
  
  }
  hide(){
    this.goalField.hide()
    this.categoryField.hide()
    this.dateField.hide()
    this.priorityField.hide()
    this.makeCategoryField.hide();
  }
  show(){
    this.goalField.show()
    this.categoryField.show()
    this.dateField.show()
    this.priorityField.show()
    this.makeCategoryField.show();
  }
}