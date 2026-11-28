class StatsPage {
  constructor() {
    this.header = createElement("h1", "Stats & Archives");
    this.header.position(0, 0);
    this.header.size(width, 0);
    this.header.style("text-align", "center");
    this.header.style("color", goldCol);
    this.header.style("font-family", "sans-serif");

    this.headerLine = createElement("hr");
    this.headerLine.position(20, 70);
    this.headerLine.style("width", width - 40 + "px");
    this.headerLine.style("border", `1px solid ${goldCol}`);

    // Navigation buttons matching DashboardPage positions
    this.dashboardButton = new Button("Dashboard", 5, 20, 140, 40, () => {
      switchPage("dashboard");
    });

    this.logoutButton = new Button("Log Out", 485, 15, 100, 50, () => {
      currentUser.isLoggedIn = false;
      switchPage("login");
    });

    // Top 3 Stats HeroBoxes (mirrors DashboardPage's HeroBox layout)
    this.completedStatCard = new HeroBox("Completed ✅", 0, 30, 100, 150, 90);
    this.archivedStatCard = new HeroBox("Archived 📦", 0, 215, 100, 170, 90);
    this.dailyStatCard = new HeroBox("Daily Rate 📈", "0%", 420, 100, 150, 90);

    // Filter tabs to switch between Completed Archives, Incomplete Archives, and Deleted Goals
    this.activeTab = "completed"; // "completed" | "incomplete" | "deleted"
    this.completedTabBtn = new Button("Completed", 45, 215, 160, 35, () => {
      this.activeTab = "completed";
    }, 13);
    this.incompleteTabBtn = new Button("Incomplete", 220, 215, 160, 35, () => {
      this.activeTab = "incomplete";
    }, 13);
    this.deletedTabBtn = new Button("Deleted", 395, 215, 160, 35, () => {
      this.activeTab = "deleted";
    }, 13);

    // Action buttons for each visible archive/deleted row (up to 3 visible rows)
    this.rowButtons = [];
    for (let i = 0; i < 3; i++) {
      let rowY = 275 + i * 105;
      this.rowButtons.push(
        new Button("Recover", 465, rowY + 30, 80, 30, () => this.handleRowAction(i), 12)
      );
    }

    this.hide();
  }

  getStats() {
    if (!currentUser) {
      return { completed: 0, archived: 0, dailyRate: "0%", completedArchives: [], incompleteArchives: [] };
    }

    let activeGoals = currentUser.getGoals();
    let archives = currentUser.getArchives();

    // Separate archived goals into completed vs. incomplete
    let completedArchives = archives.filter((g) => g.completed);
    let incompleteArchives = archives.filter((g) => !g.completed);

    // Count completed goals across both active dashboard goals and archived goals
    let completedActive = activeGoals.filter((g) => g.completed).length;
    let totalCompleted = completedActive + completedArchives.length;

    // Daily stats: goals matching today's MM/DD/YY date string
    let todayStr = new Date().toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "2-digit",
    });
    let allGoals = [...activeGoals, ...archives];
    let todaysGoals = allGoals.filter((g) => g.date === todayStr);
    let todaysCompleted = todaysGoals.filter((g) => g.completed).length;
    let dailyRate =
      todaysGoals.length > 0
        ? Math.round((todaysCompleted / todaysGoals.length) * 100) + "%"
        : totalCompleted > 0
        ? "100%"
        : "0%";

    return {
      completed: totalCompleted,
      archived: archives.length,
      dailyRate: dailyRate,
      completedArchives: completedArchives,
      incompleteArchives: incompleteArchives,
    };
  }

  getFilteredList() {
    if (!currentUser) return [];
    let stats = this.getStats();

    if (this.activeTab === "completed") {
      return stats.completedArchives;
    } else if (this.activeTab === "incomplete") {
      return stats.incompleteArchives;
    } else {
      return currentUser.getDeletedGoals();
    }
  }

  handleRowAction(rowIndex) {
    let list = this.getFilteredList();
    let targetGoal = list[rowIndex];
    if (!targetGoal || !currentUser) return;

    if (this.activeTab === "deleted") {
      // Restores deleted goal back to active goals and recalculates card Y-positions
      currentUser.restoreDeletedGoal(targetGoal);
      targetGoal.archived = false;
      this.repositionActiveGoals();
    } else {
      // Unarchives goal back to active dashboard list
      let archiveIdx = currentUser.archives.indexOf(targetGoal);
      if (archiveIdx !== -1) {
        currentUser.archives.splice(archiveIdx, 1);
        targetGoal.archived = false;
        currentUser.goals.push(targetGoal);
        this.repositionActiveGoals();
      }
    }
  }

  repositionActiveGoals() {
    let goals = currentUser.getGoals();
    for (let i = 0; i < goals.length; i++) {
      goals[i].index = i;
      goals[i].y = 280 + i * 110;
      goals[i].completedButton.y = goals[i].y + 10;
      goals[i].archiveButton.y = goals[i].y + 50;
    }
  }

  draw() {
    background(bgCol);

    this.dashboardButton.render();
    this.logoutButton.render();

    // Update HeroBox values dynamically from User/Goal data
    let stats = this.getStats();
    this.completedStatCard.value = stats.completed;
    this.archivedStatCard.value = stats.archived;
    this.dailyStatCard.value = stats.dailyRate;

    this.completedStatCard.draw();
    this.archivedStatCard.draw();
    this.dailyStatCard.draw();

    // Highlight active tab button
    this.completedTabBtn.bgColor = this.activeTab === "completed" ? yellowCol : goldCol;
    this.incompleteTabBtn.bgColor = this.activeTab === "incomplete" ? yellowCol : goldCol;
    this.deletedTabBtn.bgColor = this.activeTab === "deleted" ? yellowCol : goldCol;

    this.completedTabBtn.render();
    this.incompleteTabBtn.render();
    this.deletedTabBtn.render();

    // Render list of archived or deleted Goal cards
    let list = this.getFilteredList();
    if (list.length === 0) {
      push();
      fill(lightGreyCol);
      noStroke();
      textAlign(CENTER, CENTER);
      textSize(16);
      text(`No ${this.activeTab} goals to display.`, width / 2, 390);
      pop();
      return;
    }

    for (let i = 0; i < Math.min(list.length, 3); i++) {
      let goal = list[i];
      let cardX = 45;
      let cardY = 275 + i * 105;
      let cardW = 510;
      let cardH = 90;

      // Card container matching Goal.js styling
      push();
      fill(greyCol);
      stroke(goal.completed ? greenCol : goldCol);
      strokeWeight(1.5);
      rect(cardX, cardY, cardW, cardH, 12);

      noStroke();
      textAlign(LEFT, TOP);
      textSize(16);
      fill(whiteCol);
      text(goal.name, cardX + 15, cardY + 15, 145, cardH - 30);

      fill(goldCol);
      textAlign(CENTER);
      text(goal.category, cardX + 160, cardY + 25, 80, 50);

      fill(lightGreyCol);
      text("Priority: " + goal.priority, cardX + 250, cardY + 25, 70, 80);
      text(goal.date, cardX + 330, cardY + 25, 75, 50);

      stroke(blueCol);
      strokeWeight(1);
      line(cardX + 155, cardY + 15, cardX + 155, cardY + cardH - 15);
      line(cardX + 245, cardY + 15, cardX + 245, cardY + cardH - 15);
      line(cardX + 325, cardY + 15, cardX + 325, cardY + cardH - 15);
      line(cardX + 415, cardY + 15, cardX + 415, cardY + cardH - 15);
      pop();

      // Render Recover / Unarchive button
      this.rowButtons[i].label = this.activeTab === "deleted" ? "Restore" : "Unarchive";
      this.rowButtons[i].render();
    }
  }

  show() {
    this.header.show();
    this.headerLine.show();
  }

  hide() {
    this.header.hide();
    this.headerLine.hide();
  }
}