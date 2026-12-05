//dictionary for how many gold coins user should earn based on goal prioirty
let priorityDict = {"High": 70, "Med": 50, "Low": 30}

class Goal {
  constructor(data, index) {
    //set all data for the goal - with default values in case they are not provided
    this.category = data.category || "General";
    this.cat1 = this.category.slice(0, 1);
    this.cat2 = this.category.slice(1);
    //capitalize category
    this.category = this.cat1.toUpperCase() + this.cat2.toLowerCase();

    this.name = data.name || "Untitled Goal";
    this.date = data.date || "No Date";
    this.priority = data.priority || "Low";
    //archived/completed vars 
    this.archived = false;
    this.completed = false;
    this.index = index;

    //position vars based on index of the list to render as a scrollable list in dashboard/stats
    this.x = 45;
    this.baseY = 280 + this.index * 110;
    this.y = this.baseY;

    this.w = 510;
    this.h = 90;

    // Canvas drawn buttons
    this.completedButton = new Button(
      "Complete",
      this.x + this.w - 88,
      this.y + 10,
      80,
      30,
      () => this.onComplete(),
      12
    );
    this.archiveButton = new Button(
      "Archive",
      this.x + this.w - 88,
      this.y + 50,
      80,
      30,
      () => this.onArchive(),
      12
    );
  }

  draw(scrollOffset, viewY, viewH) {
    //don't draw if archived
    if (this.archived) return;

    //Calculate new Y position using baseY minus the scroll offset
    this.y = this.baseY - scrollOffset;

    //Check if the goal card is inside the viewport window bounds
    let bottomEdge = viewY + viewH;
    let isInsideView = this.y + this.h >= viewY && this.y <= bottomEdge;

    if (!isInsideView) {
      return; 
      // Skip drawing canvas graphics and buttons if outside the viewport window
    }

    //Update button coordinates dynamically to match the scrolled Y position
    this.completedButton.x = this.x + this.w - 88;
    this.completedButton.y = this.y + 10;
    this.archiveButton.x = this.x + this.w - 88;
    this.archiveButton.y = this.y + 50;

    push();
    //draw rect of the goal component 
    fill(greyCol);
    stroke(goldCol);
    strokeWeight(1.5);
    rect(this.x, this.y, this.w, this.h, 12); //rounded corners

    noStroke();
    textAlign(LEFT, TOP);
    textSize(16);

    //get the top y of the goal object
    let topY = this.y + 15;

    //render the name with char based text wrapping (single words get split if too long)
    fill(whiteCol);
    textWrap(CHAR)
    text(this.name, this.x + 15, topY, 135, this.h - 10);

    //render the category with the same text wrapping
    fill(goldCol);
    textStyle(NORMAL);
    textAlign(CENTER);
    text(this.category, this.x + 160, topY + 10, 80, 50);

    //render the priority with word text wrapping (single words don't get broken up)
    textWrap(WORD)
    fill(lightGreyCol);
    text("Priority: " + this.priority, this.x + 250, topY + 10, 70, 80);

    //render the date
    text(this.date, this.x + 330, topY + 10, 75, 50);

    //render all lines that split the categories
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
  //func that runs when user clicks complete button
  onComplete() {
    //switch completed var
    this.completed = !this.completed;
    //render appropriate bg color of the goal based on completion
    this.completedButton.bgColor = this.completed ? greenCol : goldCol;

    //get how much gold user should earn
    let goldEarned = priorityDict[this.priority]
    //check if user exists
    if (currentUser) {
      //if goal is completed - increase user gold
      if (this.completed) {
          currentUser.gold += goldEarned
      } else {
        //if goal was switched back to incomplete - decrease user gold
        currentUser.gold -= goldEarned
        currentUser.gold = max(currentUser.gold, 0)
      }
    }
  }
  //func that runs when user click archive button
  onArchive() {
    //check if user exists
    if (currentUser) {
      //change goal to be archived, increment count vars for user
      this.archived = true;
      currentUser.archiveGoal(this);
      if (this.completed) currentUser.completedCount++;

      // Update indices and baseYs for remaining goals so they shift up cleanly
      let remaining = currentUser.getGoals();
      for (let i = 0; i < remaining.length; i++) {
        remaining[i].index = i;
        remaining[i].baseY = 280 + i * 110;
      }
    }
  }
}
