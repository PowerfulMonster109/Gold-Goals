let button
let goalSelect

const yellowCol = '#ebf55b'
const goldCol = '#D4AF37'
const bgCol = '#0F172A'
const greyCol = '#1E293B'
const blueCol = '#1c3573'
const whiteCol = '#FFFFFF'
const blackCol = '#090D16'
const errorCol = '#910715'
let clicked = false

let loginPage
let dashboardPage


let currentPage = "test"

let users = [{'email': 'abc123@gmail.com', 'password': '1234'}, {'email': 'xyz123@gmail.com', 'password': 'password'}]

function setup() {
  createCanvas(600, 600);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
  colour = '#0000FF'
  button = new Button('MyButton',50,50,200,100)
  field = new InputField('My Text', 'email',300,100,200,100)

  loginPage = new LoginPage()
  dashboardPage = new DashboardPage()
  goalSelect = new SelectField(100,100,100,40,["finance", "fitness"])
}

function draw() {
  if(currentPage === "login"){
    loginPage.draw()
  }
  else if(currentPage === "dashboard"){
    dashboardPage.draw()
  } 
  else if(currentPage === "test"){
    background(bgCol)
    noLoop();
  }
}
function mousePressed(){
  clicked = true
}
function mouseReleased(){
  clicked = false
}
function switchPage(targetPage){
  if(currentPage === "login"){
    loginPage.hide()
  }
  currentPage = targetPage
}
