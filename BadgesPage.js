'use strict'

class BadgesPage {
  constructor() {
    this.header = createElement("h1", "Badges Shop");
    this.header.position(0, 0);
    this.header.size(width, 0);
    this.header.style("text-align", "center");
    this.header.style("color", goldCol);
    this.header.style("font-family", "sans-serif");

    this.headerLine = createElement("hr");
    this.headerLine.position(20, 70);
    this.headerLine.style("width", width - 40 + "px");
    this.headerLine.style("border", `1px solid ${goldCol}`);

    // Top navigation buttons 
    this.dashboardButton = new Button("Dashboard", 5, 20, 140, 40, () => {
      switchPage("dashboard");
    });

    this.logoutButton = new Button("Log Out", 485, 15, 100, 50, () => {
      currentUser.isLoggedIn = false;
      switchPage("login");
    });

    // Status HeroBoxes at top
    this.goldBalanceCard = new HeroBox(
      "Gold Coins 🪙",
      currentUser ? currentUser.gold : 0,
      90,
      100,
      190,
      90
    );
    this.unlockedCountCard = new HeroBox(
      "Unlocked 🏆",
      "0 / 5",
      320,
      100,
      190,
      90
    );

    this.hide();
  }

  draw() {
    background(bgCol);

    this.dashboardButton.render();
    this.logoutButton.render();

    // Update Gold Coins & Unlocked Badge counts 
    let badges = currentUser ? currentUser.badges : [];
    let unlockedCount = badges.filter((b) => b.unlocked).length;

    this.goldBalanceCard.updateSub(currentUser ? currentUser.gold : 0);
    this.unlockedCountCard.updateSub(`${unlockedCount} / ${badges.length}`);

    this.goldBalanceCard.draw();
    this.unlockedCountCard.draw();

    // Instructions 
    push();
    fill(lightGreyCol);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(14);
    text("Click a badge to unlock it with your Gold Coins!", width / 2, 222);
    pop();

    // Render all 5 Badge components belonging to the current user
    for (let i = 0; i < badges.length; i++) {
      badges[i].render();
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