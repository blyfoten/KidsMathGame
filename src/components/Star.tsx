/** A star inside an SVG drawing, centred on x and y. */
const Star = ({ x, y, size, fill = '#ffc93c' }: { x: number; y: number; size: number; fill?: string }) => (
  <path
    transform={`translate(${x} ${y}) scale(${size})`}
    d="M0-10 3-3 10-3 4 2 6 10 0 5-6 10-4 2-10-3-3-3Z"
    fill={fill}
  />
);

export default Star;
