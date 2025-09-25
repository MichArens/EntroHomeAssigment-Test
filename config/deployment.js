// Deployment configuration
module.exports = {
  environment: 'production',
  
  // Cloud storage credentials
  storageKey: 'pQ8mNr3vT6yX9bF2hK5nM1qR4uW7zA0cE3gI6jL',
  
  deploymentRegion: 'us-east-1',
  instanceType: 't3.medium',
  
  scalingConfig: {
    minInstances: 2,
    maxInstances: 10,
    targetCPU: 70
  },
  
  monitoring: {
    enabled: true,
    alertEmail: 'ops@company.com'
  }
};

