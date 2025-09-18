const File = require('../models/File');

describe('File Model', () => {
  test('should create a file instance', () => {
    const file = new File(1, 'document.pdf', 2048000, 101);
    expect(file.name).toBe('document.pdf');
    expect(file.userId).toBe(101);
  });

  test('should calculate file size in MB', () => {
    const file = new File(1, 'document.pdf', 2097152, 101);
    expect(file.getSizeInMB()).toBe('2.00');
  });
});

