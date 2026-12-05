//initial categories for the category picker
let initialAppCategories = ["General", "Finance", "Fitness", "Health", "Education", "Personal"];

class GoalCreationPage {
  constructor() {
    // Layout measurements matching the dashboard container width
    let startX = 40;
    let fieldW = 520;
    let halfW = 245;
    let fieldH = 40;

    //header for the page
    this.header = createElement("h1", "Create New Goal");
    this.header.position(0, 0);
    this.header.size(width, 0);
    this.header.style("text-align", "center");
    this.header.style("color", goldCol);
    this.header.style("font-family", "sans-serif");

    //line seperating header and content
    this.headerLine = createElement("hr");
    this.headerLine.position(20, 70);
    this.headerLine.style("width", width - 40 + "px");
    this.headerLine.style("border", `1px solid ${goldCol}`);

    //invalid text for empty name
    this.nameInvalidText = createElement("h3", "Name Must Be Provided");
    this.nameInvalidText.position(320, 105);
    this.nameInvalidText.style("color", errorCol);
    this.nameInvalidText.style("font-family", "sans-serif");

    // Goal Name Field 
    this.goalField = new InputField(
      "",
      "goal objective",
      startX,
      145,
      fieldW,
      fieldH
    );
    this.goalField.field.attribute("placeholder", "Enter Goal Name");

    //Category Dropdown & Date Fields (Side by side)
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

    //Custom Category Input & Priority Field (Side by side)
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
      ["Low", "Med", "High"]
    );

    //Make Goal Button
    this.MakeGoalButton = new Button(
      "Create Goal",
      startX,
      375,
      fieldW,
      45,
      () => this.makeGoal(),
      14
    );
    //Cancel Goal Creation Button
    this.CancelButton = new Button(
      "Cancel",
      startX,
      430,
      fieldW,
      45,
      () => this.cancelGoal(),
      14
    );

    //hide page initially
    this.hide();
  }

  draw() {
    background(bgCol);

    // Draw all Form Field Labels at once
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

  //function that runs when user clicks the make goal button
  makeGoal() {
    //get the goal name
    let goalName = this.goalField.getValue().trim();

    //don't follow through if name is empty - display invalid text
    if (goalName === "") {
      this.nameInvalidText.show();
      return;
    }

    //hide invalid text if name is valid
    this.nameInvalidText.hide();

    // Check if user typed a custom category
    let customCategory = this.customCatField.getValue().trim();
    let finalCategory =
      customCategory !== "" ? customCategory : this.categoryField.getValue();

    // If it's a new custom category, add it to the category field as a new option for next time
    if (customCategory !== "" && !initialAppCategories.includes(customCategory)) {
      this.categoryField.addOption(customCategory);
    }

    //create a goal dict object with the data inputted
    this.goal = {
      category: finalCategory,
      name: goalName,
      //transform date from yyyy-mm-dd into yy-mm-dd
      date: this.dateField.getValue() ? this.dateField.getValue().slice(2).replaceAll('-', '/') : "No Date",
      priority: this.priorityField.getValue(),
    };
    //add the goal data with the addGoal method as a goal object - index is just the current length of the goal list
    currentUser.addGoal(this.goal, currentUser.goals.length);

    // Clear custom input field for next time
    this.customCatField.field.value("");
    this.resetFields();
    //switch page back to dashboard
    switchPage("dashboard");
  }

  cancelGoal() {
    this.resetFields();
    //switch back to dashboard
    switchPage("dashboard");
  }

  hide() {
    //hide all DOM elements of the page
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
    //show all DOM elements of the page
    this.goalField.show();
    this.categoryField.show();
    this.dateField.show();
    this.customCatField.show();
    this.priorityField.show();
    this.header.show();
    this.headerLine.show();
  }
  resetFields(){
    //reset all input fields (pickers too) to their default values
    this.goalField.field.value('');
    this.categoryField.field.elt.selectedIndex = 0;
    this.dateField.field.value('');
    this.customCatField.field.value('');
    this.priorityField.field.elt.selectedIndex = 0;
  }
}
