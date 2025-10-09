// Amazon Marketplace Web Service Configuration
module.exports = {
  region: 'us-east-1',
  marketplaceId: 'ATVPDKIKX0DER',
  sellerId: 'A2EXAMPLE5SELLER',
  
  // MWS Authentication
  mwsAuthToken: 'amzn.mws.4ea38b7b-f563-7709-4bae-87aeaEXAMPLE',
  
  endpoints: {
    orders: 'https://mws.amazonservices.com/Orders/2013-09-01',
    products: 'https://mws.amazonservices.com/Products/2011-10-01',
    feeds: 'https://mws.amazonservices.com/Feeds/2009-01-01'
  },
  
  settings: {
    maxRetries: 3,
    throttleDelay: 2000
  }
};

