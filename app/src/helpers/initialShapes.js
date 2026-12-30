/*
  Some painted letters have a tail or stem that drops below the rest, like the A
  of the confession. The lines under the letter come in to the left, beside the
  tail. Where each picture narrows was found by scripts/make-initial-shapes.py.
*/
import shapes from '@/data/initialShapes.json';

/**
 * A picture's outline for the text beside it, as a CSS shape-outside; null for
 * a picture that is about as wide all the way down. `folder` is "prayers" or
 * "psalms". The space between picture and text is --initial-gap (book.css).
 */
export function initialShape(folder, name) {
  const steps = shapes[folder]?.[name];
  if (!steps) return null;
  const points = [];
  let right = 100;
  const at = (y) => points.push(`calc(${right}% + var(--initial-gap)) ${y}%`);
  at(0);
  steps.forEach(([y, x]) => {
    at(y);
    right = x;
    at(y);
  });
  at(100);
  return `polygon(0% 0%, ${points.join(', ')}, 0% 100%) border-box`;
}
