class LoginPage {
  constructor() {
    //input fields for the user to enter email/password with html classifications (email/password) - ie. hide password text
    this.emailField = new InputField("", "email", 150, 120, 300, 50);
    //text that displays when field is empty
    this.emailField.field.attribute("placeholder", "Enter Email");
    this.passwordField = new InputField("", "password", 150, 200, 300, 50);
    //text that displays when field is empty
    this.passwordField.field.attribute("placeholder", "Enter Password");

    //login button that handles login
    this.loginButton = new Button("Login", 200, 350, 200, 50, () => this.onLogin());


    //header of the screen
    this.header = createElement("h1", "Gold Goals");
    this.header.position(0, 0);
    this.header.size(width, 0);
    this.header.style("text-align", "center");
    this.header.style('color', goldCol)
    this.header.style("font-family", "sans-serif")

    //line that seperates header and content
    this.headerLine = createElement("hr");
    this.headerLine.position(20, 70);
    this.headerLine.style("width", width - 40 + "px");
    this.headerLine.style("border", `1px solid ${goldCol}`);

    //line that seperates fields with login button
    this.emailLine = createElement("hr");
    this.emailLine.position(20, 280);
    this.emailLine.style("width", width - 40 + "px");
    this.emailLine.style("border", `1px solid ${goldCol}`);

    //text that displays if one or more of the fields is invalid
    this.passwordInvalidText = createElement(
      "h2",
      "Email and/or password is incorrect"
    );
    this.passwordInvalidText.position(118, 450);
    this.passwordInvalidText.style("color", errorCol);
    this.passwordInvalidText.style("font-family", "sans-serif")

    //hide the screen intially
    this.hide()
  }
  show(){
    //show all DOM elements
    this.header.show()
    this.emailField.show();
    this.passwordField.show();
    this.headerLine.show();
    this.emailLine.show();
  }
  draw() {
    //draw the screen and its non-DOM elements
    background(bgCol);
    this.loginButton.render();
  }
  hide() {
    //hide all DOM elements
    this.emailField.hide();
    this.passwordField.hide();
    this.header.hide();
    this.headerLine.hide();
    this.emailLine.hide();
    this.passwordInvalidText.hide()
  }
  onLogin() {
    //get values from input fields
    let email = this.emailField.getValue();
    let password = this.passwordField.getValue();
    let matches = false;

    //search through all users to see if both email and password match
    for (let user of users) {
      if (email === user.email && password === user.password) {
        //set current user to be the logged in user
        currentUser = user
        //set logged in to be true
        currentUser.isLoggedIn = true
        //set message
        currentUser.message = random(messages)
        matches = true;

        //reset input fields
        this.emailField.field.value('')
        this.passwordField.field.value('')
        break
      }
    }

    //if correct, create all pages with the logged in user
    if (matches) {
      dashboardPage = new DashboardPage()
      statsPage = new StatsPage() 
      goalCreationPage = new GoalCreationPage()
      badgesPage = new BadgesPage()
      
      switchPage("dashboard")
    } else {
      //show invalid text and don't log the user in
      this.passwordInvalidText.show();
    }
  }
}
