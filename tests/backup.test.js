const { createBackup, restoreBackup } = require('../services/backupService');

describe('Backup Service', () => {
  test('should create a backup', async () => {
    const result = await createBackup({ data: 'test' });
    expect(result.success).toBe(true);
    expect(result.backupId).toBeDefined();
  });

  test('should restore a backup', async () => {
    const result = await restoreBackup('backup_123');
    expect(result.success).toBe(true);
  });
});

