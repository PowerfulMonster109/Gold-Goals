class StatsPage {
  constructor() {
    //header for the page
    this.header = createElement("h1", "Stats & Archives");
    this.header.position(0, 0);
    this.header.size(width, 0);
    this.header.style("text-align", "center");
    this.header.style("color", goldCol);
    this.header.style("font-family", "sans-serif");

    //seperating line between the header and content
    this.headerLine = createElement("hr");
    this.headerLine.position(20, 70);
    this.headerLine.style("width", width - 40 + "px");
    this.headerLine.style("border", `1px solid ${goldCol}`);

    // Navigation buttons
    this.dashboardButton = new Button("Dashboard", 5, 20, 140, 40, () => {
      switchPage("dashboard");
    });

    this.logoutButton = new Button("Log Out", 485, 15, 100, 50, () => {
      currentUser.isLoggedIn = false;
      switchPage("login");
    });

    // Stats HeroBoxes: completed, archived, and completion percentage
    this.completedStatCard = new HeroBox("Completed ✅", 0, 30, 100, 150, 90);
    this.archivedStatCard = new HeroBox("Archived 📦", 0, 215, 100, 170, 90);
    this.rateStatCard = new HeroBox("Rate 📈", "0%", 420, 100, 150, 90);

    // Filter tabs: Completed Archives vs. Incomplete Archives
    this.activeTab = "completed"; // "completed" , "incomplete"
    this.completedTabBtn = new Button("Completed Archives", 45, 215, 245, 35, () => {
      this.activeTab = "completed";
      this.scrollOffset = 0;
    }, 14);
    this.incompleteTabBtn = new Button("Incomplete Archives", 310, 215, 245, 35, () => {
      this.activeTab = "incomplete";
      this.scrollOffset = 0;
    }, 14);

    // Viewport & scroll state for the archived lists
    this.scrollOffset = 0;
    this.viewportY = 270;
    this.viewportHeight = 310;

    // Reusable action buttons for visible rows (up to 4 cards visible in viewport)
    this.rowButtons = [];
    for (let i = 0; i < 4; i++) {
      this.rowButtons.push(new Button("Unarchive", 465, 0, 80, 30, () => {}, 12));
    }

    this.hide();
  }

  //get goals that are archived AND completed/incomplete based on the tab the user is on
  getFilteredList() {
    if (!currentUser) return [];
    let archives = currentUser.getArchives();

    if (this.activeTab === "completed") {
      return archives.filter((g) => g.completed);
    } else {
      return archives.filter((g) => !g.completed);
    }
  }

  //increase scrolloffset to render boxes based on how far the user has scrolled with the mousewheel - use this var to render boxes in the view area
  handleMouseWheel(event) {
    let list = this.getFilteredList();
    this.scrollOffset += event.deltaY * 0.4;

    let totalListHeight = list.length * 105;
    let maxOffset = Math.max(0, totalListHeight - this.viewportHeight);
    this.scrollOffset = constrain(this.scrollOffset, 0, maxOffset);
  }

  //check if user/goal exists, then if goal is completed/incomplete, decrease the relevant user vars (completed and archived counts), put the goal back in the main list (readjusting its position vars), and readjust the archived goal position vars. 
  unarchiveGoalItem(targetGoal) {
    if (!targetGoal || !currentUser) return;
    currentUser.unarchiveGoal(targetGoal);
    if(targetGoal.completed) currentUser.completedCount--
    targetGoal.archived = false;

    // Reposition active goals on the dashboard
    let goals = currentUser.getGoals();
    for (let i = 0; i < goals.length; i++) {
      goals[i].index = i;
      goals[i].baseY = 280 + i * 110;
    }

    // Scroll offset in case the list became shorter
    let list = this.getFilteredList();
    let maxOffset = Math.max(0, list.length * 105 - this.viewportHeight);
    this.scrollOffset = constrain(this.scrollOffset, 0, maxOffset);
  }

  draw() {
    background(bgCol);

    // Calculate stats from User fields

    //completed and archived are grabbed from user stored vars
    //rate is calculuated by dividing completed by archived to find what percentage of goals archived are completed. Avoids a div by 0 error by checking if archived > 0, if not then just rendering 0%
    let completed = currentUser ? currentUser.completedCount : 0;
    let archived = currentUser ? currentUser.archivedCount : 0;
    let rate = archived > 0 ? Math.round((completed / archived) * 100) + "%" : "0%";

    // Update HeroBox subheaders dynamically with the calculations/changed count vars
    this.completedStatCard.updateSub(completed);
    this.archivedStatCard.updateSub(archived);
    this.rateStatCard.updateSub(rate);

    //draw the cards
    this.completedStatCard.draw();
    this.archivedStatCard.draw();
    this.rateStatCard.draw();

    // Render scrollable archive list inside viewport bounds
    let list = this.getFilteredList();
    let bottomEdge = this.viewportY + this.viewportHeight;

    if (list.length === 0) {
      //render a message if there are no goals
      push();
      fill(lightGreyCol);
      noStroke();
      textAlign(CENTER, CENTER);
      textSize(16);
      text(`No ${this.activeTab} archived goals.`, width / 2, 400);
      pop();
    } else {
      //create the card position vars to draw based on scrollOffset
      let btnSlot = 0;
      for (let i = 0; i < list.length; i++) {
        let goal = list[i];
        let cardX = 45;
        let cardY = 275 + i * 105 - this.scrollOffset;
        let cardW = 510;
        let cardH = 90;

        // Only draw cards within the scrollable viewport
        if (cardY + cardH < this.viewportY || cardY > bottomEdge) {
          continue;
        }

        //draw the card with the appropriate border color
        push();
        fill(greyCol);
        stroke(goal.completed ? greenCol : goldCol);
        strokeWeight(1.5);
        rect(cardX, cardY, cardW, cardH, 12);

        //render the name, wrapped around the bound by character (splits single words if too long)
        noStroke();
        textAlign(LEFT, TOP);
        textSize(16);
        textWrap(CHAR)
        fill(whiteCol);
        text(goal.name, cardX + 15, cardY + 15, 135, cardH - 30);

        //render the category with the same wrapping
        fill(goldCol);
        textStyle(NORMAL);
        textAlign(CENTER);
        text(goal.category, cardX + 160, cardY + 25, 80, 50);

        //render the priority with word wrapping (doesn't split single words)
        fill(lightGreyCol);
        textWrap(WORD)
        text("Priority: " + goal.priority, cardX + 250, cardY + 25, 70, 80);
        //render the date
        text(goal.date, cardX + 330, cardY + 25, 75, 50);

        //render the lines that divide all the categories visually
        stroke(blueCol);
        strokeWeight(1);
        line(cardX + 155, cardY + 15, cardX + 155, cardY + cardH - 15);
        line(cardX + 245, cardY + 15, cardX + 245, cardY + cardH - 15);
        line(cardX + 325, cardY + 15, cardX + 325, cardY + cardH - 15);
        line(cardX + 415, cardY + 15, cardX + 415, cardY + cardH - 15);
        pop();

        // Position and render Unarchive button for this visible row
        if (btnSlot < this.rowButtons.length) {
          let btn = this.rowButtons[btnSlot];
          btn.x = cardX + cardW - 88;
          btn.y = cardY + 30;
          btn.onPress = () => this.unarchiveGoalItem(goal);
          btn.render();
          btnSlot++;
        }
      }
    }

    // Mask top/bottom overflow cleanly behind header and tabs
    push();
    noStroke();
    fill(bgCol);
    rect(0, 0, width, 265);
    rect(0, bottomEdge, width, height - bottomEdge);
    pop();

    // Redraw top header elements & tabs above the scroll mask
    this.dashboardButton.render();
    this.logoutButton.render();
    this.completedStatCard.draw();
    this.archivedStatCard.draw();
    this.rateStatCard.draw();

    //choose the color for the selected tab in stats and archives
    this.completedTabBtn.bgColor = this.activeTab === "completed" ? yellowCol : goldCol;
    this.incompleteTabBtn.bgColor = this.activeTab === "incomplete" ? yellowCol : goldCol;
    //render the tab buttons
    this.completedTabBtn.render();
    this.incompleteTabBtn.render();
  }

  show() {
    //show all DOM elements
    this.header.show();
    this.headerLine.show();
  }

  hide() {
    //hide all DOM elements
    this.header.hide();
    this.headerLine.hide();
  }
}
