let button
let goalSelect

const yellowCol = '#ebf55b'
const goldCol = '#D4AF37'
const bgCol = '#0F172A'
const greyCol = '#1E293B'
const lightGreyCol = "#94A3B8"
const blueCol = '#1c3573'
const whiteCol = '#FFFFFF'
const blackCol = '#090D16'
const errorCol = '#910715'
const greenCol = '#4cf514'
let clicked = false

let loginPage
let dashboardPage
let statsPage 
let goalCreationPage
let badgesPage

let currentPage = "login"
let demoUser;
let users = []

let currentUser

function setup() {
  createCanvas(600, 600);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
  colour = '#0000FF'
  button = new Button('MyButton',50,50,200,100)
  field = new InputField('My Text', 'email',300,100,200,100)
  
  fillDemo();
  users.push(demoUser)
  
  loginPage = new LoginPage()
  dashboardPage = new DashboardPage()
  statsPage = new StatsPage() 
  goalCreationPage = new GoalCreationPage()
  badgesPage = new BadgesPage()
  goalSelect = new SelectField(100,100,100,40,["finance", "fitness"])

  showPages();
}

function draw() {
  if(currentPage === "login"){
    loginPage.draw()
  }
  else if(currentPage === "dashboard"){
    dashboardPage.draw()
  } 
  else if(currentPage === "stats"){ 
    statsPage.draw()
  }
  else if(currentPage === "create"){
    goalCreationPage.draw();
  }
  else if(currentPage === "test"){
    background(bgCol)
    noLoop();
    this.field.show()
    this.goalSelect.show();
  }
  else if(currentPage === "badges"){
    badgesPage.draw();
  }
}

function mousePressed(){
  clicked = true
}

function mouseReleased(){
  clicked = false
}
function mouseWheel(event){
  if(currentPage === "dashboard"){
    dashboardPage.handleMouseWheel(event)
  }
  else if(currentPage === "stats"){
    statsPage.handleMouseWheel(event)
  }
}
function switchPage(targetPage){
  if(currentPage === "login"){
    loginPage.hide()
  }
  else if(currentPage === "dashboard"){
    dashboardPage.hide()
  }
  else if(currentPage === "stats"){ // Hide stats DOM elements when leaving
    statsPage.hide()
  }
  else if(currentPage === "badges"){
    badgesPage.hide();
  }
  else if(currentPage === "create"){
    goalCreationPage.hide();
  }
  currentPage = targetPage

  showPages();
}

function showPages(){
  if(currentPage === "login"){
    loginPage.show()
  }
  else if(currentPage === "dashboard"){
    dashboardPage.show()
  }
  else if(currentPage === "stats"){ // Show stats DOM elements when entering
    statsPage.show()
  }
  else if(currentPage === "create"){
    goalCreationPage.show()
  }
  else if(currentPage === "badges"){
    badgesPage.show();
  }
}

function fillDemo(){
  let goal = {
    category: "finance", 
    name: "Save $500 and invest it into stocks", 
    date:"11/11/26", 
    priority: "High"
  }
  let goal1 = {
    category: "fitness", 
    name: "Get a 6-pack", 
    date:"09/12/26", 
    priority: "Med"
  }
  let goal2 = {
    category: "education", 
    name: "Learn about AI", 
    date:"02/01/27", 
    priority: "Low"
  }
  let goal3 = {
  category: "fitness",
  name: "Run a 5k in under 25 minutes",
  date: "12/15/26",
  priority: "Med"
};

let goal4 = {
  category: "career",
  name: "Complete full-stack web dev portfolio",
  date: "01/20/27",
  priority: "High"
};

let goal5 = {
  category: "personal",
  name: "Read 12 non-fiction books this year",
  date: "12/31/26",
  priority: "Low"
};
  demoUser = new User("demo@gmail.com", "1234")
  currentUser = demoUser
  demoUser.addGoal(goal, 0)
  demoUser.addGoal(goal1, 1)
  demoUser.addGoal(goal2, 2)
  demoUser.addGoal(goal3, 3)
  demoUser.addGoal(goal4, 4)
  demoUser.addGoal(goal5, 5)
}
