/*
  Some painted letters have a tail or stem that drops below the rest, like the A
  of the confession. The lines under the letter come in to the left, beside the
  tail. What stands to the left of the letter itself, such as that tail, hangs
  in the margin, so that the letter lines up with the text. Where each picture
  narrows, and where its letter starts, was found by
  scripts/make-initial-shapes.py.
*/
import shapes from '@/data/initialShapes.json';

/**
 * A picture's outline for the text beside it, as a CSS shape-outside; null for
 * a picture that is about as wide all the way down. `folder` is "lessons",
 * "prayers" or "psalms". The space between picture and text is --initial-gap (book.css).
 */
export function initialShape(folder, name) {
  const { edge = 0, steps } = shapes[folder]?.[name] || {};
  if (!steps) return null;
  const points = [];
  let right = 100;
  // Half the space beside a tail that hangs in the margin: with all of it, the
  // lines there would start a little to the right of the margin.
  const gap = () => `var(--initial-gap)${right < edge ? ' / 2' : ''}`;
  const at = (y) => points.push(`calc(${right}% + ${gap()}) ${y}%`);
  at(0);
  steps.forEach(([y, x]) => {
    at(y);
    right = x;
    at(y);
  });
  at(100);
  return `polygon(0% 0%, ${points.join(', ')}, 0% 100%) border-box`;
}

/** How far down a psalm's picture its letter starts, as a part of the height. */
export const initialTop = (name) => (shapes.psalms[name]?.top || 0) / 100;

/**
 * How far into a picture its letter starts, as a part of the picture's height;
 * 0 for a picture with nothing much before the letter. book.css moves the
 * picture so far into the margin (--edge).
 */
export function initialEdge(folder, name, { width, height }) {
  const edge = shapes[folder]?.[name]?.edge || 0;
  return (edge / 100) * (width / height);
}
