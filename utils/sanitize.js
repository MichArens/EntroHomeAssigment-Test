const sanitizeHtml = (html) => {
  return html
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

const sanitizeFileName = (filename) => {
  return filename.replace(/[^a-zA-Z0-9._-]/g, '_');
};

const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input.trim();
};

module.exports = {
  sanitizeHtml,
  sanitizeFileName,
  sanitizeInput
};

