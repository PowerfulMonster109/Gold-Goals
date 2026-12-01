class GoalCreationPage{
  constructor(){
    
   this.catagories = ["General", "Finance","Fitness","Health/Dietary"]
    this.priorityList = ["Low","Medium","High"]
    
    this.goalField = new InputField("","goal objective",50,50,200,100)
    this.goalField.field.attribute("placeholder", "Enter Goal");
    
    this.categoryField = new SelectField(50,200,200,100,this.catagories)
    this.categoryField.field.attribute("placeholder", "Enter Catagory");
    
    this.dateField = new InputField("","goal objective",300,50,200,100)
    this.dateField.field.attribute("placeholder", "Enter Date(y/m/d)");
    
    this.priorityField = new SelectField(300,200,200,100,this.priorityList)
    this.priorityField.field.attribute("placeholder", "Enter Priority");

    this.CancelButton = new Button("Cancel Goal Creation", 50,450,450,100,this.cancelGoal)
    
    this.MakeGoalButton = new Button("Create Goal",50,325,450,100,() => this.makeGoal())
    
    
  }  
  draw(){
    background(bgCol)
    this.goalField.show()
    this.categoryField.show()
    this.dateField.show()
    this.priorityField.show()
    this.CancelButton.render()
    this.MakeGoalButton.render()
  }

  makeGoal(){
    print(this.dateField.getValue())
    this.goal={
    category: this.categoryField.getValue(), 
    name: this.goalField.getValue(), 
    date:this.dateField.getValue(), 
    priority:this.priorityField.getValue()
    }
    currentUser.addGoal(this.goal, currentUser.goals.length)
    print(this.goal)

    
    switchPage("dashboard")
  }
  cancelGoal(){
    switchPage("dashboard")
  }
  hide(){
    this.goalField.hide()
    this.categoryField.hide()
    this.dateField.hide()
    this.priorityField.hide()
    //this.makeCategoryField.hide();
  }
  show(){
    this.goalField.show()
    this.categoryField.show()
    this.dateField.show()
    this.priorityField.show()
    //this.makecatagoryField.show();
  }
}