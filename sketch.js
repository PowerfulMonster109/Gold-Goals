//Array of messages that can be displayed
let messages = [
  "The day is yours to seize!",
  "Small steps lead to big wins.",
  "Progress, not perfection.",
  "Stay focused and make it happen.",
  "Your future self will thank you.",
  "One goal at a time.",
  "Consistency is your superpower.",
  "Turn your plans into action.",
  "Keep pushing forward!",
  "Every completed goal counts."
];

//Colors for the app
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

//global var for mouseClicked
let clicked = false

//page vars
let loginPage
let dashboardPage
let statsPage 
let goalCreationPage
let badgesPage
//current page to render 
let currentPage = "login"

//users and user array
let demoUser;
let tranUser;
let users = []

//currentUser logged in
let currentUser = null

function setup() {
  createCanvas(600, 600);
  //Demo User - email: demo@gmail.com, password: 1234 - Use for testing already made goals and badges
  fillDemo();

  //tran user - email: tran@gmail.com, password: 123 - Use for testing with a blank slate
  tranUser = new User("tran@gmail.com", "123")
  users.push(tranUser)
  //login page for the first thing a user sees
  loginPage = new LoginPage()
  //show current page
  showPages();
}

function draw() {
  //draw whichever page user is on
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
  else if(currentPage === "badges"){
    badgesPage.draw();
  }
}

//mouse func to globally set that user is clicking
function mousePressed(){
  clicked = true
}
//mouse func to globally set that user is not clicking
function mouseReleased(){
  clicked = false
}

//function to check if user is scrolling mouse
function mouseWheel(event){
  //handling this mouse event on the pages that have a scolling feature
  if(currentPage === "dashboard"){
    dashboardPage.handleMouseWheel(event)
  }
  else if(currentPage === "stats"){
    statsPage.handleMouseWheel(event)
  }
}
//hide the current page, then switch to the target page by showing all its elements
function switchPage(targetPage){
  if(currentPage === "login"){
    loginPage.hide()
  }
  else if(currentPage === "dashboard"){
    //check if page exists then if it does hide it
    dashboardPage && dashboardPage.hide()
  }
  else if(currentPage === "stats"){ // Hide stats DOM elements when leaving
    statsPage && statsPage.hide()
  }
  else if(currentPage === "create"){
    goalCreationPage && goalCreationPage.hide();
  }
  else if(currentPage === "badges"){
    badgesPage && badgesPage.hide();
  }
  currentPage = targetPage

  showPages();
}

//show the current pages elements
function showPages(){
  if(currentPage === "login"){
    loginPage.show()
  }
  else if(currentPage === "dashboard"){
    //check if page exists and if it does then show it
    dashboardPage && dashboardPage.show()
  }
  else if(currentPage === "stats"){ // Show stats DOM elements when entering
    statsPage && statsPage.show()
  }
  else if(currentPage === "create"){
    goalCreationPage && goalCreationPage.show()
  }
  else if(currentPage === "badges"){
    badgesPage && badgesPage.show();
  }
}

//function to fill the demo user
function fillDemo(){
  //5 goals of different types
let goal = {
  category: "finance", 
  name: "Save $500 and invest it into stocks", 
  date: "26/11/11", 
  priority: "High"
}

let goal1 = {
  category: "fitness", 
  name: "Get a 6-pack", 
  date: "26/09/12", 
  priority: "Med"
}

let goal2 = {
  category: "education", 
  name: "Learn about AI", 
  date: "27/02/01", 
  priority: "Low"
}

let goal3 = {
  category: "fitness",
  name: "Run a 5k in under 25 minutes",
  date: "26/12/15",
  priority: "Med"
};

let goal4 = {
  category: "career",
  name: "Complete full-stack web dev portfolio",
  date: "27/01/20",
  priority: "High"
};

let goal5 = {
  category: "personal",
  name: "Read 12 non-fiction books this year",
  date: "26/12/31",
  priority: "Low"
};
  //create demo user, set its gold val and push it to users
  demoUser = new User("demo@gmail.com", "1234")
  demoUser.gold = 2000
  users.push(demoUser)
  //add the goals
  demoUser.addGoal(goal, 0)
  demoUser.addGoal(goal1, 1)
  demoUser.addGoal(goal2, 2)
  demoUser.addGoal(goal3, 3)
  demoUser.addGoal(goal4, 4)
  demoUser.addGoal(goal5, 5)
}