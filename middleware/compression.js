const zlib = require('zlib');

const compressionMiddleware = (req, res, next) => {
  const acceptEncoding = req.headers['accept-encoding'] || '';
  
  if (acceptEncoding.includes('gzip')) {
    res.setHeader('Content-Encoding', 'gzip');
    const oldSend = res.send;
    res.send = function(data) {
      zlib.gzip(data, (err, compressed) => {
        if (err) {
          return oldSend.call(res, data);
        }
        oldSend.call(res, compressed);
      });
    };
  }
  
  next();
};

module.exports = compressionMiddleware;

