class File {
  constructor(id, name, size, userId) {
    this.id = id;
    this.name = name;
    this.size = size;
    this.userId = userId;
  }

  getSizeInMB() {
    return (this.size / (1024 * 1024)).toFixed(2);
  }
}

module.exports = File;

