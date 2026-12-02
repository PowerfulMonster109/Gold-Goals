"use strict"
class User {
  constructor(email, password) {
    this.email = email;
    this.password = password;
    this.isLoggedIn = false;
    this.goals = [];
    this.archives = [];
    this.gold = 0;
    this.multiplier = 1;
    this.completedCount = 0;
    this.archivedCount = 0;
    this.badges = [
      new Badge({ id: 1, name: "Bronze Starter", icon: "🥉", cost: 50,  color: "#CD7F32" }, 55,  260),
      new Badge({ id: 2, name: "Goal Crusher",   icon: "🔥", cost: 150, color: "#F97316" }, 222, 260),
      new Badge({ id: 3, name: "Iron Discipline",icon: "🛡️", cost: 300, color: "#38BDF8" }, 390, 260),
      new Badge({ id: 4, name: "Golden Hustler", icon: "👑", cost: 500, color: "#FACC15" }, 135, 430),
      new Badge({ id: 5, name: "Legend Status",  icon: "💎", cost: 1000,color: "#A855F7" }, 310, 430)
    ];
  }

  addGoal(data, index) {
    this.goals.push(new Goal(data, index));
  }

  getGoals() {
    return this.goals;
  }

  archiveGoal(goal) {
    let index = this.goals.indexOf(goal);
    if (index !== -1) {
      this.goals.splice(index, 1);
      this.archives.push(goal);
      this.archivedCount++;
    }
  }

  unarchiveGoal(goal) {
    let index = this.archives.indexOf(goal);
    if (index !== -1) {
      this.archives.splice(index, 1);
      this.goals.push(goal);
      this.archivedCount = Math.max(0, this.archivedCount - 1);
    }
  }

  getArchives() {
    return this.archives;
  }

  // Permanent deletion (no recovery list)
  deleteGoal(goal) {
    let goalIndex = this.goals.indexOf(goal);
    if (goalIndex !== -1) {
      this.goals.splice(goalIndex, 1);
    }
    let archiveIndex = this.archives.indexOf(goal);
    if (archiveIndex !== -1) {
      this.archives.splice(archiveIndex, 1);
    }
  }
}
