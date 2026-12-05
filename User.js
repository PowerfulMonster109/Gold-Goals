"use strict"
class User {
  constructor(email, password) {
    this.email = email;
    this.password = password;
    this.isLoggedIn = false;
    //arrays for where user goals are (completed, archived)
    this.goals = [];
    this.archives = [];
    this.gold = 0;
    //how many goals completed
    this.completedCount = 0;
    //how many goals archived
    this.archivedCount = 0;
    //which message to display
    this.message = ""
    //badges that the user has (locked vs unlocked tracked in badge class)
    this.badges = [
      new Badge({ id: 1, name: "Bronze Starter", icon: "🥉", cost: 50,  color: "#CD7F32" }, 55,  260),
      new Badge({ id: 2, name: "Goal Crusher",   icon: "🔥", cost: 150, color: "#F97316" }, 222, 260),
      new Badge({ id: 3, name: "Iron Discipline",icon: "🛡️", cost: 300, color: "#38BDF8" }, 390, 260),
      new Badge({ id: 4, name: "Golden Hustler", icon: "👑", cost: 500, color: "#FACC15" }, 135, 430),
      new Badge({ id: 5, name: "Legend Status",  icon: "💎", cost: 1000,color: "#A855F7" }, 310, 430)
    ];
  }

  //add a goal with its data and its position in the list of goals
  addGoal(data, index) {
    this.goals.push(new Goal(data, index));
  }

  //return the users goals
  getGoals() {
    return this.goals;
  }

  //remove the goal from the main list and add it to archives - inc archive count
  archiveGoal(goal) {
    let index = this.goals.indexOf(goal);
    if (index !== -1) {
      this.goals.splice(index, 1);
      this.archives.push(goal);
      this.archivedCount++;
    }
  }
  //remove the goal from the archive list and add it back to the main list - dec archive count
  unarchiveGoal(goal) {
    let index = this.archives.indexOf(goal);
    if (index !== -1) {
      this.archives.splice(index, 1);
      this.goals.push(goal);
      this.archivedCount = Math.max(0, this.archivedCount - 1);
    }
  }
  //return the users archives list
  getArchives() {
    return this.archives;
  }
}
