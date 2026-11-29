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
