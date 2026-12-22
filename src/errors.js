/** An error with an HTTP status and a stable code that clients can rely on. */
export class AppError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = new.target.name;
    this.status = status;
    this.code = code;
  }
}

export class NotFoundError extends AppError {
  constructor(what) {
    super(404, 'not_found', `${what} not found`);
  }
}

export class ValidationError extends AppError {
  constructor(message) {
    super(400, 'validation_error', message);
  }
}

export class PaymentDeclinedError extends AppError {
  constructor(reason) {
    super(402, 'card_declined', `Card declined by the issuing bank: ${reason}`);
    this.reason = reason;
  }
}
