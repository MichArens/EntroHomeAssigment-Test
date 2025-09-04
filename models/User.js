class User {
  constructor(id, username, email) {
    this.id = id;
    this.username = username;
    this.email = email;
  }

  validate() {
    return this.username && this.email;
  }
}

module.exports = User;

