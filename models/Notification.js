class Notification {
  constructor(id, userId, message, type) {
    this.id = id;
    this.userId = userId;
    this.message = message;
    this.type = type;
    this.read = false;
    this.createdAt = new Date();
  }

  markAsRead() {
    this.read = true;
  }

  isUnread() {
    return !this.read;
  }
}

module.exports = Notification;

