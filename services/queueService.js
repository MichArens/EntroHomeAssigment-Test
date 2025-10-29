const queues = new Map();

const enqueue = async (queueName, task) => {
  if (!queues.has(queueName)) {
    queues.set(queueName, []);
  }
  
  queues.get(queueName).push({
    id: Date.now(),
    task,
    status: 'pending',
    createdAt: new Date()
  });
  
  return { success: true };
};

const dequeue = async (queueName) => {
  if (!queues.has(queueName)) {
    return null;
  }
  
  const queue = queues.get(queueName);
  return queue.shift();
};

const getQueueSize = (queueName) => {
  if (!queues.has(queueName)) {
    return 0;
  }
  return queues.get(queueName).length;
};

module.exports = {
  enqueue,
  dequeue,
  getQueueSize
};

