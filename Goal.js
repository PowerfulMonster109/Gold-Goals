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
    this.y = 280 + this.index * 110;
    this.w = 510;
    this.h = 90;
    this.completedButton = new Button("Complete", this.x + this.w - 88, this.y + 10, 80, 30, () => this.onComplete(), 12)
this.archiveButton = new Button(
  "Archive",
  this.x + this.w - 88,
  this.y + 50,
  80,
  30,
  () => {
    if (currentUser) {
      this.archived = true;
      currentUser.archiveGoal(this);
      let remaining = currentUser.getGoals();
      for (let i = 0; i < remaining.length; i++) {
        remaining[i].index = i;
        remaining[i].y = 280 + i * 110;
        remaining[i].completedButton.y = remaining[i].y + 10;
        remaining[i].archiveButton.y = remaining[i].y + 50;
      }
    }
  },
  12
);
  }
  draw() {
    push();
    fill(greyCol);
    stroke(goldCol);
    strokeWeight(1.5);
    rect(this.x, this.y, this.w, this.h, 12);

    noStroke();
    textAlign(LEFT, TOP); // Top-aligns text so multi-line wrapping starts cleanly from the top
    textSize(16);

    let topY = this.y + 15; // Consistent top padding inside the card

    // 1. Goal Name gets a wider box (e.g., 150px) so it has room to wrap if long
    fill(whiteCol);
    text(this.name, this.x + 15, topY, 145, this.h - 30);

    // 2. Shift other columns right to accommodate the wider name column
    fill(goldCol);
    textStyle(NORMAL);
    textAlign(CENTER)
    text(this.category, this.x + 160, topY + 10, 80, 50);

    fill(lightGreyCol);
    text("Priority: " + this.priority, this.x + 250, topY + 10, 70, 80);

    text(this.date, this.x + 330, topY + 10, 75, 50);

    // Update divider lines to match the new column positions
    stroke(blueCol);
    strokeWeight(1);
    line(this.x + 155, this.y + 15, this.x + 155, this.y + this.h - 15);
    line(this.x + 245, this.y + 15, this.x + 245, this.y + this.h - 15);
    line(this.x + 325, this.y + 15, this.x + 325, this.y + this.h - 15);
    line(this.x + 415, this.y + 15, this.x + 415, this.y + this.h - 15);

    this.completedButton.render()
    this.archiveButton.render()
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
  onComplete(){
    this.completed = !this.completed
    this.completedButton.bgColor = this.completed ? greenCol : goldCol
  }
}
