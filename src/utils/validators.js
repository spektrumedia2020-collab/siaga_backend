export const requireFields = (body, fields) => {
  const missing = fields.filter((field) => body[field] === undefined || body[field] === null || body[field] === '');
  if (missing.length > 0) {
    return `Field wajib diisi: ${missing.join(', ')}`;
  }
  return null;
};

export const requireNumeric = (body, fields) => {
  const invalid = fields.filter((field) => body[field] !== undefined && body[field] !== null && typeof body[field] !== 'number');
  if (invalid.length > 0) {
    return `Field numerik tidak valid: ${invalid.join(', ')}`;
  }
  return null;
};
