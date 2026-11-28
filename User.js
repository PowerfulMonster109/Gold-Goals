"use strict"
class User {
  constructor(email, password) {
    this.email = email;
    this.password = password;
    this.isLoggedIn = false;
    this.goals = [];
    this.archives = [];
    this.deletedGoals = [];
    this.gold = 0;
    this.multiplier = 1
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
    }
  }
  getArchives() {
    return this.archives;
  }
  deleteGoal(goal) {
    let goalIndex = this.goals.indexOf(goal);
    if (goalIndex != -1) {
      this.goals.splice(goalIndex, 1);
    }
    let archiveIndex = this.archives.indexOf(goal);
    if (archiveIndex != -1) {
      this.archives.splice(archiveIndex, 1);
    }
    if (!this.deletedGoals.includes(goal)) {
      this.deletedGoals.push(goal);
    }
  }
  restoreDeletedGoal(goal) {
    let index = this.deletedGoals.indexOf(goal);
    if (index !== -1) {
      this.deletedGoals.splice(index, 1);
      this.goals.push(goal);
    }
  }
  getDeletedGoals() {
    return this.deletedGoals;
  }
}