const { enqueue, dequeue, getQueueSize } = require('../services/queueService');

describe('Queue Service', () => {
  test('should enqueue tasks', async () => {
    const result = await enqueue('test-queue', { action: 'process' });
    expect(result.success).toBe(true);
  });

  test('should dequeue tasks', async () => {
    await enqueue('test-queue', { action: 'process' });
    const task = await dequeue('test-queue');
    expect(task).toBeDefined();
    expect(task.task.action).toBe('process');
  });

  test('should get queue size', async () => {
    await enqueue('test-queue', { action: 'process' });
    const size = getQueueSize('test-queue');
    expect(size).toBeGreaterThan(0);
  });
});

