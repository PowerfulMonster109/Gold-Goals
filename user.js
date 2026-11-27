"user strict"
class User {
  constructor( username, password) {
    this.username = username;
    this.password = password;
    this.isLoggedIn = false;
    this.goals = [];
    this.archives = [];
    this.deletedGoals = [];
    this.streak = 0;
    this.LoginHistory = [];
  }
  addGoal(goal) {
    this.goals.push(goal);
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
  incrementStreak() {
    this.streak++;
  }
  resetStreak() {
    this.streak = 0;
  }
  recordLogin() {
    let timestamp = new Date().toLocaleString();
    this.LoginHistory.push(timestamp);
  }
  getLoginHistory() {
    return this.LoginHistory;
  }
  getCurrentDateTime () {
    return new Date().toLocaleString();
  }
}


