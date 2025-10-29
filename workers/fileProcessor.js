const { dequeue } = require('../services/queueService');

const processFileQueue = async () => {
  console.log('Starting file processor worker...');
  
  while (true) {
    const task = await dequeue('file-processing');
    
    if (task) {
      console.log(`Processing file: ${task.id}`);
      // TODO: Implement file processing
      await new Promise(resolve => setTimeout(resolve, 1000));
    } else {
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
};

module.exports = { processFileQueue };

