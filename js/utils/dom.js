import { DomElementNotFoundError } from '../errors.js';

/** Returns the element or throws a clear error if it is missing from the markup. */
export function requireElement(selector, root = document) {
  const element = root.querySelector(selector);
  if (!element) {
    throw new DomElementNotFoundError(`Element "${selector}" not found in the DOM`);
  }
  return element;
}
