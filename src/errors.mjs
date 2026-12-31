export class A11yProofError extends Error {
  constructor(message, code, options = {}) {
    super(message, options);
    this.name = "A11yProofError";
    this.code = code;
  }
}
