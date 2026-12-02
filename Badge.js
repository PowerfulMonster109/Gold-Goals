'use strict'

class Badge {
  constructor(data, x, y, w = 155, h = 155) {
    this.id = data.id;
    this.name = data.name;
    this.icon = data.icon;         // Emoji 
    this.cost = data.cost;
    this.accentColor = data.color; // Color change when unlocked
    this.unlocked = false;

    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;

    this.isHovered = false;
    this.wasClicked = false;
    this.shakeTimer = 0; // Feedback if user lacks enough gold
  }

  update() {
    this.isHovered =
      mouseX > this.x &&
      mouseX < this.x + this.w &&
      mouseY > this.y &&
      mouseY < this.y + this.h;

    if (this.shakeTimer > 0) {
      this.shakeTimer--;
    }

    // Trigger purchase on mouse release 
    if (this.isHovered && clicked) {
      this.wasClicked = true;
    }
    if (!clicked && this.wasClicked) {
      this.wasClicked = false;
      if (this.isHovered && !this.unlocked) {
        this.tryPurchase();
      }
    }
  }

  tryPurchase() {
    if (!currentUser) return;

    if (currentUser.gold >= this.cost) {
      currentUser.gold -= this.cost;
      this.unlocked = true;
    } else {
      // Trigger a shake if not enough coins
      this.shakeTimer = 12;
    }
  }

  draw() {
    push();

    // Vibrate & shake if user tried to buy without enough gold
    let offsetX = 0;
    if (this.shakeTimer > 0) {
      offsetX = sin(this.shakeTimer * 1.5) * 4;
    }

    let drawX = this.x + offsetX;
    let canAfford = currentUser && currentUser.gold >= this.cost;

    // Background & Border
    if (this.unlocked) {
      fill(greyCol);
      stroke(this.accentColor);
      strokeWeight(2.5);
    } else {
      fill("#131B2E"); // Dark grey colour when locked
      stroke(this.isHovered && canAfford ? yellowCol : "#334155");
      strokeWeight(1.5);
    }
    rect(drawX, this.y, this.w, this.h, 14);

    // Icon/badge circle
    let centerX = drawX + this.w / 2;
    let centerY = this.y + 52;

    if (this.unlocked) {
      // Colorful circle
      fill(this.accentColor);
      stroke(goldCol);
      strokeWeight(2);
      circle(centerX, centerY, 62);
    } else {
      // Greyed out circle
      fill("#283246");
      stroke("#475569");
      strokeWeight(1.5);
      circle(centerX, centerY, 62);
    }

    // Icons (Grey colour filter when locked, full color when unlocked)
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(30);

    if (!this.unlocked) {
      // Draw greyed out icon using transparency + tint fallback
      fill(148, 163, 184, 90);
      drawingContext.filter = "grayscale(100%) opacity(45%)";
      text(this.icon, centerX, centerY + 2);
      drawingContext.filter = "none"; // Reset canvas filter
    } else {
      fill(whiteCol);
      text(this.icon, centerX, centerY + 2);
    }

    // Badge Name
    textSize(14);
    textStyle(BOLD);
    fill(this.unlocked ? whiteCol : lightGreyCol);
    text(this.name, drawX + 8, this.y + 92, this.w - 16, 36);

    // "UNLOCKED" Status 
    let pillW = this.w - 30;
    let pillH = 22;
    let pillX = drawX + 15;
    let pillY = this.y + this.h - 30;

    if (this.unlocked) {
      fill(this.accentColor);
      rect(pillX, pillY, pillW, pillH, 6);
      fill(blackCol);
      textSize(11);
      text("UNLOCKED ✨", centerX, pillY + pillH / 2);
    } else {
      fill(canAfford ? goldCol : "#283246");
      rect(pillX, pillY, pillW, pillH, 6);
      fill(canAfford ? blackCol : lightGreyCol);
      textSize(12);
      text(`🪙 ${this.cost}`, centerX, pillY + pillH / 2);
    }

    pop();
  }

  render() {
    this.update();
    this.draw();
  }
}