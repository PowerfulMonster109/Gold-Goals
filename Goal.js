class Goal {
  constructor(data, index) {
    this.category = data.category || "General";
    this.cat1 = this.category.slice(0, 1);
    this.cat2 = this.category.slice(1);
    this.category = this.cat1.toUpperCase() + this.cat2.toLowerCase();

    this.name = data.name || "Untitled Goal";
    this.date = data.date || "No Date";
    this.priority = data.priority || "Low";
    this.archived = false;
    this.completed = false;
    this.index = index;

    this.x = 45;
    this.baseY = 280 + (this.index * 110);
    this.y = this.baseY;
    
    this.w = 510;
    this.h = 90;

    // Canvas-drawn buttons
    this.completedButton = new Button("Complete", this.x + this.w - 88, this.y + 10, 80, 30, () => this.onComplete(), 12);
    this.archiveButton = new Button("Archive", this.x + this.w - 88, this.y + 50, 80, 30, () => this.onArchive(), 12);
  }

  draw(scrollOffset, viewY, viewH) {
    if (this.archived) return;

    // 1. Calculate fresh Y position using baseY minus the scroll offset
    this.y = this.baseY - scrollOffset;

    // 2. Check if the goal card is inside your viewport window bounds
    let bottomEdge = viewY + viewH;
    let isInsideView = (this.y + this.h >= viewY) && (this.y <= bottomEdge);

    if (!isInsideView) {
      return; // Skip drawing canvas graphics and buttons if outside the viewport window
    }

    // 3. Update button coordinates dynamically to match the scrolled Y position
    this.completedButton.x = this.x + this.w - 88;
    this.completedButton.y = this.y + 10;
    this.archiveButton.x = this.x + this.w - 88;
    this.archiveButton.y = this.y + 50;

    push();
    fill(greyCol);
    stroke(goldCol);
    strokeWeight(1.5);
    rect(this.x, this.y, this.w, this.h, 12);

    noStroke();
    textAlign(LEFT, TOP);
    textSize(16);

    let topY = this.y + 15;

    fill(whiteCol);
    text(this.name, this.x + 15, topY, 145, this.h - 30);

    fill(goldCol);
    textStyle(NORMAL);
    textAlign(CENTER);
    text(this.category, this.x + 160, topY + 10, 80, 50);

    fill(lightGreyCol);
    text("Priority: " + this.priority, this.x + 250, topY + 10, 70, 80);

    text(this.date, this.x + 330, topY + 10, 75, 50);

    stroke(blueCol);
    strokeWeight(1);
    line(this.x + 155, this.y + 15, this.x + 155, this.y + this.h - 15);
    line(this.x + 245, this.y + 15, this.x + 245, this.y + this.h - 15);
    line(this.x + 325, this.y + 15, this.x + 325, this.y + this.h - 15);
    line(this.x + 415, this.y + 15, this.x + 415, this.y + this.h - 15);

    // Render canvas buttons
    this.completedButton.render();
    this.archiveButton.render();
    pop();
  }

  describe() {
    print(this.category);
    print(this.name);
    print(this.date);
    print(this.priority);
    print(this.archived);
    print(this.completed);
  }

  onComplete() {
    this.completed = !this.completed;
    this.completedButton.bgColor = this.completed ? greenCol : goldCol;

    if (currentUser) {
      if (this.completed) {
        currentUser.completedCount++;
        currentUser.gold = floor(currentUser.gold + 50 * currentUser.multiplier);
        currentUser.multiplier = round(currentUser.multiplier * 1.1, 1);
      } else {
        currentUser.completedCount = Math.max(0, currentUser.completedCount - 1);
        currentUser.multiplier = round(currentUser.multiplier / 1.1, 1);
        currentUser.gold = floor(currentUser.gold - 50 * currentUser.multiplier);
      }
    }
  }

  onArchive() {
    if (currentUser) {
      this.archived = true;
      currentUser.archiveGoal(this);
      
      // Update indices and baseYs for remaining goals so they shift up cleanly
      let remaining = currentUser.getGoals();
      for (let i = 0; i < remaining.length; i++) {
        remaining[i].index = i;
        remaining[i].baseY = 280 + (i * 110);
      }
    }
  }
}
