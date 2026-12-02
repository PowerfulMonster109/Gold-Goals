class GoalCreationPage{
  constructor(){
    this.catagories = ["Finance","Fittness","Health/Dietary"]
    this.priorityList = ["Low","Medium","High"]
    
    this.goalField = new InputField("","goal objective",50,50,200,100)
    this.goalField.field.attribute("placeholder", "Enter Goal");
    
    this.catagoryField = new SelectField(50,200,200,100,this.catagories)
    this.catagoryField.field.attribute("placeholder", "Enter Catagory");
    
    this.dateField = new InputField("","goal objective",300,50,200,100)
    this.dateField.field.attribute("placeholder", "Enter Date(y/m/d)");
    
    this.priorityField = new SelectField(300,200,200,100,this.priorityList)
    this.priorityField.field.attribute("placeholder", "Enter Priority");

    this.CancelButton = new Button("Cancel Goal Creation", 50,450,450,100,this.cancelGoal)
    
    this.MakeGoalButton = new Button("Create Goal",50,325,450,100,this.makeGoal)
    
    
  }  
  draw(){
    this.goalField.render()
    this.catagoryField.show()
    this.dateField.render()
    this.priorityField.show()
    this.CancelButton.render()
    this.MakeGoalButton.render()

  }

  
  
  makeGoal(){
    print("hello1")
    this.goal={
    category: this.catagoryField.getValue(), 
    name: this.goalField.getValue(), 
    date:this.dateField.getValue(), 
    priority:this.priorityField.getValue()}
  }
  cancelGoal(){
  print("hello2")
  }
}
