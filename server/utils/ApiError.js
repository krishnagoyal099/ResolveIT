/**
 * Custom Operational Error class for consistent REST API error handling
 */
class ApiError extends Error {
  /**
   * @param {number} statusCode - HTTP Status Code (e.g., 400, 404, 500)
   * @param {string} message - Human-readable error explanation
   * @param {Array|Object|null} errors - Detailed field validation errors if any
   */
  constructor(statusCode, message, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;
    this.errors = errors;

    Error.captureStackTrace(this, this.constructor);
  }
}

export default ApiError;