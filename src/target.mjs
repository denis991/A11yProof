import { A11yProofError } from "./errors.mjs";

export function validateTarget(value) {
  let url;
  try { url = new URL(value); }
  catch (error) { throw new A11yProofError("Target must be an absolute URL.", "INVALID_TARGET", { cause: error }); }
  if (!["http:", "https:"].includes(url.protocol)) {
    throw new A11yProofError("Only HTTP and HTTPS targets are supported.", "UNSUPPORTED_PROTOCOL");
  }
  if (url.username || url.password) {
    throw new A11yProofError("Target URLs must not contain embedded credentials.", "URL_CREDENTIALS");
  }
  url.hash = "";
  return url.toString();
}
