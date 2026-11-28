class LoginPage {
  constructor() {
    this.emailField = new InputField("", "email", 150, 120, 300, 50);
    this.emailField.field.attribute("placeholder", "Enter Email");
    this.passwordField = new InputField("", "password", 150, 200, 300, 50);
    this.passwordField.field.attribute("placeholder", "Enter Password");

    this.loginButton = new Button("Login", 200, 350, 200, 50, () => this.onLogin());

    this.header = createElement("h1", "Gold Goals");
    this.header.position(0, 0);
    this.header.size(width, 0);
    this.header.style("text-align", "center");
    this.header.style('color', goldCol)
    this.header.style("font-family", "sans-serif")

    this.headerLine = createElement("hr");
    this.headerLine.position(20, 70);
    this.headerLine.style("width", width - 40 + "px");
    this.headerLine.style("border", `1px solid ${goldCol}`);

    this.emailLine = createElement("hr");
    this.emailLine.position(20, 280);
    this.emailLine.style("width", width - 40 + "px");
    this.emailLine.style("border", `1px solid ${goldCol}`);

    this.passwordInvalidText = createElement(
      "h2",
      "Email and/or password is incorrect"
    );
    this.passwordInvalidText.position(118, 450);
    this.passwordInvalidText.style("color", errorCol);
    this.passwordInvalidText.style("font-family", "sans-serif")

    this.hide()
  }
  show(){
    this.header.show()
    this.emailField.render();
    this.passwordField.render();
    this.headerLine.show();
    this.emailLine.show();
  }
  draw() {
    background(bgCol);
    this.loginButton.render();
  }
  hide() {
    this.emailField.hide();
    this.passwordField.hide();
    this.header.hide();
    this.headerLine.hide();
    this.emailLine.hide();
    this.passwordInvalidText.hide()
  }
  onLogin() {
    let email = this.emailField.getValue();
    let password = this.passwordField.getValue();
    let matches = false;

    for (let user of users) {
      if (email === user.email && password === user.password) {
        currentUser = user
        currentUser.isLoggedIn = true
        matches = true;

        this.emailField.field.value('')
        this.passwordField.field.value('')
        break
      }
    }
    if (matches) {
      switchPage("dashboard")
    } else {
      this.passwordInvalidText.show();
    }
  }
}
