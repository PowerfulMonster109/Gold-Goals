class DashboardPage{
  constructor(){
    this.header = createElement("h1", "Dashboard");
    this.header.position(0, 0);
    this.header.size(width, 0);
    this.header.style("text-align", "center");
    this.header.style('color', goldCol)
    this.header.style("font-family", "sans-serif")

    this.logoutButton = new Button("Log Out", 485, 15, 100, 50, () => this.onLogOut())
    this.statsMenuButton = new Button("Statistics & Archives", 5, 20, 170, 40, () => switchPage("stats"));//add menu switching functions

    this.headerLine = createElement("hr");
    this.headerLine.position(20, 70);
    this.headerLine.style("width", width - 40 + "px");
    this.headerLine.style("border", `1px solid ${goldCol}`);

    this.goldBalanceCard = new HeroBox("Gold Coins 🪙", currentUser ? currentUser.gold : 0, 30,100,150,90)
    this.messageCard = new HeroBox("Today's Message", "The day is yours to seize!", 215, 100, 170, 90, 18, 16)
    this.goldMultiplierCard = new HeroBox("Multiplier ✖️", currentUser ? `${currentUser.multiplier}x` : "1x", 420,100,150,90)

    this.goals = currentUser.goals

    
    this.hide()
  }
  draw(){
    background(bgCol)
    this.logoutButton.render()
    this.goldBalanceCard.draw();
    this.messageCard.draw()
    this.goldMultiplierCard.draw();
    
    this.statsMenuButton.render()

    for (let goal of this.goals){
      goal.draw()
    }
  }
  show(){
    this.header.show()
    this.headerLine.show()
  }
  hide(){
    this.header.hide()
    this.headerLine.hide()
  }
  onLogOut(){
    currentUser.isLoggedIn = false
    switchPage("login")
  }
}
