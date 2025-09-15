// src/utils/errors.js
function badRequest(message = 'Bad Request') {
  return { statusCode: 400, error: 'Bad Request', message };
}

function unauthorized(message = 'Unauthorized') {
  return { statusCode: 401, error: 'Unauthorized', message };
}

function forbidden(message = 'Forbidden') {
  return { statusCode: 403, error: 'Forbidden', message };
}

function notFound(message = 'Not Found') {
  return { statusCode: 404, error: 'Not Found', message };
}

function internal(message = 'Internal Server Error') {
  return { statusCode: 500, error: 'Internal Server Error', message };
}

module.exports = { badRequest, unauthorized, forbidden, notFound, internal };
