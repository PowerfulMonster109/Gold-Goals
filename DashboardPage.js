class DashboardPage{
  constructor(){
    this.header = createElement("h1", "Dashboard");
    this.header.position(0, 0);
    this.header.size(width, 0);
    this.header.style("text-align", "center");
    this.header.style('color', goldCol)
    this.header.style("font-family", "sans-serif")

    this.logoutButton = new Button("Log Out", 485, 15, 100, 50, () => this.onLogOut())
    this.statsMenuButton = new Button("Statistics & Archives", 5, 20, 170, 40, () => switchPage("stats"));
    this.newGoalButton = new Button("Create Goal + ", 45, 205, 180, 60, () => switchPage("create"))

    this.headerLine = createElement("hr");
    this.headerLine.position(20, 70);
    this.headerLine.style("width", width - 40 + "px");
    this.headerLine.style("border", `1px solid ${goldCol}`);

    this.goldBalanceCard = new HeroBox("Gold Coins 🪙", currentUser ? currentUser.gold : 0, 30,100,150,90)
    this.messageCard = new HeroBox("Today's Message", "The day is yours to seize!", 215, 100, 170, 90, 18, 16)
    this.goldMultiplierCard = new HeroBox("Multiplier ✖️", currentUser ? `${currentUser.multiplier}x` : "1x", 420,100,150,90)

    this.goals = currentUser.goals

    this.scrollOffset = 0
    this.viewportY = 280;
    this.viewportHeight = 380
    
    this.hide()
  }
  handleMouseWheel(event){
    this.scrollOffset += event.deltaY * 0.4;

    // Calculate total height of all goals (each goal is ~115px tall)
    let totalGoalsHeight = this.goals.length * 115;
    
    // Max scroll limit: don't let them scroll past the bottom of the list
    let maxOffset = Math.max(0, totalGoalsHeight - this.viewportHeight);

    // Constrain scroll between 0 (top) and maxOffset (bottom)
    this.scrollOffset = constrain(this.scrollOffset, 0, maxOffset);
    console.log(this.scrollOffset)
  }
  draw(){
    background(bgCol)
    this.logoutButton.render()
    this.goldBalanceCard.draw();
    this.messageCard.draw()
    this.goldMultiplierCard.draw();

    this.goldBalanceCard.updateSub(currentUser ? currentUser.gold : 0);
    this.goldMultiplierCard.updateSub(currentUser ? `${currentUser.multiplier}x` : "1x");
    
    this.statsMenuButton.render()
    this.newGoalButton.render();

    push();
    // 1. CLIP FUNCTION: This creates an invisible window mask on the canvas.
    // Anything drawn outside this rectangle (like above Y: 280) is automatically hidden!
    clip(() => {
      rect(30, this.viewportY, 540, this.viewportHeight);
    });

    // 2. Draw each goal inside the clipped viewport area
    for (let i = 0; i < this.goals.length; i++) {
      this.goals[i].draw(this.scrollOffset, this.viewportY, this.viewportHeight);
    }
    pop();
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
