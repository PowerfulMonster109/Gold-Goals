class DashboardPage {
  constructor() {
    //header for the page
    this.header = createElement("h1", "Dashboard");
    this.header.position(0, 0);
    this.header.size(width, 0);
    this.header.style("text-align", "center");
    this.header.style("color", goldCol);
    this.header.style("font-family", "sans-serif");

    //goal list gotten from current User
    this.goals = currentUser ? currentUser.goals : [];
    //logout button
    this.logoutButton = new Button("Log Out", 485, 15, 100, 50, () =>
      this.onLogOut()
    );
    //stats page button to take user there
    this.statsMenuButton = new Button(
      "Statistics & Archives",
      5,
      20,
      170,
      40,
      () => switchPage("stats")
    );
    //create goal button
    this.newGoalButton = new Button("Create Goal + ", 45, 205, 180, 60, () =>
      switchPage("create")
    );
    //button to take users to badge page
    this.badgesButton = new Button("Badges 🏆", 390, 205, 160, 60, () =>
      switchPage("badges")
    );

    //line to seperate header and content
    this.headerLine = createElement("hr");
    this.headerLine.position(20, 70);
    this.headerLine.style("width", width - 40 + "px");
    this.headerLine.style("border", `1px solid ${goldCol}`);

    //Hero boxes displaying user gold, motivational message, and goal gold earning information data
    this.goldBalanceCard = new HeroBox(
      "Gold Coins 🪙",
      currentUser ? currentUser.gold : 0,
      30,
      100,
      150,
      90
    );
    this.messageCard = new HeroBox(
      "Today's Message",
      currentUser ? currentUser.message : "",
      215,
      100,
      170,
      90,
      18,
      16
    );
    this.goldBreakdownCard = new HeroBox(
      "Priority Levels 🪙",
      "Low - 30, Med - 50, High - 70",
      420,
      100,
      150,
      90,
      16,
      16
    );

    //scroll position vars
    this.scrollOffset = 0;
    this.viewportY = 280;
    this.viewportHeight = 380;

    //hide page intially
    this.hide();
  }
  //increase the scroll based vars if user scrolls
  handleMouseWheel(event) {
    this.scrollOffset += event.deltaY * 0.4;

    let totalGoalsHeight = this.goals.length * 115;
    let maxOffset = Math.max(0, totalGoalsHeight - this.viewportHeight);

    this.scrollOffset = constrain(this.scrollOffset, 0, maxOffset);
  }
  draw() {
    //draw all non-DOM elements 
    background(bgCol);
    this.logoutButton.render();
    this.goldBalanceCard.draw();
    this.messageCard.draw();
    this.goldBreakdownCard.draw();

    //update hero box with new user gold
    this.goldBalanceCard.updateSub(currentUser ? currentUser.gold : 0);
    
    this.statsMenuButton.render();
    this.newGoalButton.render();
    this.badgesButton.render();

    //sort goals by priority to render
    this.sortGoalsByPriority();

    

    push();
    //clip goals if they are passed the vertical view line so they don't render above into the hero boxes
    clip(() => {
      rect(30, this.viewportY, 540, this.viewportHeight);
    });
    //draw all goals in the list
    for (let i = 0; i < this.goals.length; i++) {
      this.goals[i].draw(
        this.scrollOffset,
        this.viewportY,
        this.viewportHeight
      );
    }
    pop();
  }
  show() {
    //show all DOM elements in the page
    this.header.show();
    this.headerLine.show();
  }
  hide() {
    //hide all DOM elements in the page
    this.header.hide();
    this.headerLine.hide();
  }
  onLogOut() {
    //change user logged in var and switch page to the login screen
    currentUser.isLoggedIn = false;
    switchPage("login");
  }
  sortGoalsByPriority() {
    //create numbers for goal sorting based on priority
    const priorityRank = {
      High: 1,
      Med: 2,
      Low: 3,
    };

    //sorts the goals by comparing pairs of goals. The different between the priority shows which goal should be rendered before the other. Ie. if goal A has priority 3 (Low) and goal B has priority 2 (Med), the difference is positive and B is placed before A. 
    this.goals.sort((a, b) => {
      let rankA = priorityRank[a.priority] || 4;
      let rankB = priorityRank[b.priority] || 4;
      return rankA - rankB;
    });

    // Re-index and recalculate baseY so cards render in their new sorted vertical order
    let visibleIndex = 0;
    for (let i = 0; i < this.goals.length; i++) {
      if (!this.goals[i].archived) {
        this.goals[i].index = visibleIndex;
        this.goals[i].baseY = 280 + visibleIndex * 110;
        visibleIndex++;
      }
    }
  }
}
