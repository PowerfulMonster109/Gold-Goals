class goal{
  constructor(name,catagory,date,x,y,w,h,priority){
    this.catagory = catagory
    this.cat1 = this.catagory.slice(0,1)
    this.cat2 = this.catagory.slice(1)
    this.catagory = this.cat1.toUpperCase() + this.cat2.toLowerCase()
    
    this.name = name
    this.date = date
    this.priority = priority
    if(this.priority == null){
      this.priority = ("Last")
    }
    this.archived = false
    this.completed = false
    this.check = createCheckbox();
    this.button = new Button("Archive",x+(w/5)*5,y+25,60,50,() => print("Archive"))
    this.x = x
    this.y = y
    this.w = w
    this.h = h
    
  }
  draw(){
    this.check.position(this.x+(this.w/5)*4+37, this.y+20);
    this.button.render()
    fill(0) //black
    rect(this.x,this.y,this.w,this.h,25);
    textAlign(LEFT);
    fill(252,221,20)//gold
    textSize(15)
    //draws all text
    strokeWeight(1)
    stroke(0)
    text(this.name,this.x+30,this.y+10,(this.w/5)*1-10,this.h);
    text(this.catagory,this.x+(this.w/5)*1+20,this.y+10,(this.w/5)*1-10,60)
    text("Priority Level: " + this.priority,this.x+(this.w/5)*2+10,this.y+10,(this.w/5)*1-10,60)
    text(this.date,this.x+(this.w/5)*3+10,this.y+10,(this.w/5)*1-10,60)
    text("Completed:",this.x+(this.w/5)*4+5,this.y+20)
    stroke(252,221,20)
    strokeWeight(3)
    //creates the verticle line creating the boxes
    line(this.x+(this.w/5),this.y,this.x+(this.w/5),this.y+100)
    line(this.x+(this.w/5)*2,this.y,this.x+(this.w/5)*2,this.y+100)
    line(this.x+(this.w/5)*3,this.y,this.x+(this.w/5)*3,this.y+100)
    line(this.x+(this.w/5)*4,this.y,this.x+(this.w/5)*4,this.y+100)
    
  }
  
  describe(){
    print(this.catagory)
    print(this.name)
    print(this.date)
    print(this.priority)
    print(this.archived)
    print(this.completed)
  }
}