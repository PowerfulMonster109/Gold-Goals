let initialAppCategories = ["General", "Finance", "Fitness", "Health/Dietary"];

class GoalCreationPage {
  constructor() {
    this.priorityList = ["Low", "Medium", "High"];

    // Layout measurements matching your 520px dashboard container width
    let startX = 40;
    let fieldW = 520;
    let halfW = 245;
    let fieldH = 40;

    this.header = createElement("h1", "Create New Goal");
    this.header.position(0, 0);
    this.header.size(width, 0);
    this.header.style("text-align", "center");
    this.header.style("color", goldCol);
    this.header.style("font-family", "sans-serif");

    this.headerLine = createElement("hr");
    this.headerLine.position(20, 70);
    this.headerLine.style("width", width - 40 + "px");
    this.headerLine.style("border", `1px solid ${goldCol}`);

    this.nameInvalidText = createElement("h3", "Name Must Be Provided");
    this.nameInvalidText.position(320, 105);
    this.nameInvalidText.style("color", errorCol);
    this.nameInvalidText.style("font-family", "sans-serif");

    // 1. Goal Name Field (Full width)
    this.goalField = new InputField(
      "",
      "goal objective",
      startX,
      145,
      fieldW,
      fieldH
    );
    this.goalField.field.attribute("placeholder", "Enter Goal Name");

    // 2. Category Dropdown & Date Fields (Side by side)
    this.categoryField = new SelectField(
      startX,
      220,
      halfW,
      fieldH,
      initialAppCategories
    );
    this.dateField = new InputField(
      "",
      "date",
      startX + halfW + 30,
      220,
      halfW,
      fieldH
    );
    this.dateField.field.attribute("placeholder", "MM/DD/YY");

    // 3. Custom Category Input & Priority Field (Side by side)
    this.customCatField = new InputField(
      "",
      "custom category",
      startX,
      295,
      halfW,
      fieldH
    );
    this.customCatField.field.attribute(
      "placeholder",
      "Or type new category..."
    );

    this.priorityField = new SelectField(
      startX + halfW + 30,
      295,
      halfW,
      fieldH,
      this.priorityList
    );

    // 4. Action Buttons
    this.MakeGoalButton = new Button(
      "Create Goal",
      startX,
      375,
      fieldW,
      45,
      () => this.makeGoal(),
      14
    );
    this.CancelButton = new Button(
      "Cancel",
      startX,
      430,
      fieldW,
      45,
      () => this.cancelGoal(),
      14
    );

    this.hide();
  }

  draw() {
    background(bgCol);

    // Form Field Labels
    push();
    noStroke();
    fill(whiteCol);
    textSize(13);
    textStyle(BOLD);
    textAlign(LEFT, TOP);
    text("GOAL OBJECTIVE", 40, 125);
    text("CATEGORY", 40, 200);
    text("TARGET DATE", 315, 200);
    text("OR CREATE NEW CATEGORY", 40, 275);
    text("PRIORITY LEVEL", 315, 275);
    pop();

    // Render canvas buttons
    this.MakeGoalButton.render();
    this.CancelButton.render();
  }

  makeGoal() {
    let goalName = this.goalField.getValue().trim();

    if (goalName === "") {
      this.nameInvalidText.show();
      return;
    }

    this.nameInvalidText.hide();

    // Check if user typed a custom category
    let customCategory = this.customCatField.getValue().trim();
    let finalCategory =
      customCategory !== "" ? customCategory : this.categoryField.getValue();

    // If it's a new custom category, store it in our global array for next time
    if (customCategory !== "" && !initialAppCategories.includes(customCategory)) {
      this.categoryField.addOption(customCategory);
    }

    this.goal = {
      category: finalCategory,
      name: goalName,
      date: this.dateField.getValue() ? this.dateField.getValue().slice(2).replaceAll('-', '/') : "No Date",
      priority: this.priorityField.getValue(),
    };

    currentUser.addGoal(this.goal, currentUser.goals.length);

    // Clear custom input field for next time
    this.customCatField.field.value("");
    this.resetFields();
    switchPage("dashboard");
  }

  cancelGoal() {
    this.resetFields();
    switchPage("dashboard");
  }

  hide() {
    this.goalField.hide();
    this.categoryField.hide();
    this.dateField.hide();
    this.customCatField.hide();
    this.priorityField.hide();
    this.header.hide();
    this.headerLine.hide();
    this.nameInvalidText.hide();
  }

  show() {
    this.goalField.show();
    this.categoryField.show();
    this.dateField.show();
    this.customCatField.show();
    this.priorityField.show();
    this.header.show();
    this.headerLine.show();
  }
  resetFields(){
    this.goalField.field.value('');
    this.categoryField.field.elt.selectedIndex = 0;
    this.dateField.field.value('');
    this.customCatField.field.value('');
    this.priorityField.field.elt.selectedIndex = 0;
  }
}
