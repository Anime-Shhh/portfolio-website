// Cut-out "ransom note" lettering. Each letter gets a deterministic style so
// server and client render the same thing.

const looks = [
  "rn-a", // white box, black letter
  "rn-b", // black box, white letter
  "rn-c", // red box, white letter
  "rn-d", // white box, red serif italic
  "rn-e", // plain white letter, no box
];

const tilts = [-8, 5, -3, 9, -6, 2, -10, 7, -2, 4];

export default function RansomTitle({ text, className = "" }: { text: string; className?: string }) {
  let i = 0;
  return (
    <span className={`ransom ${className}`} aria-label={text} role="text">
      {text.split(" ").map((word, w) => (
        <span className="ransom-word" key={w} aria-hidden="true">
          {[...word].map((ch) => {
            const n = i++;
            const look = looks[(n * 7 + word.length) % looks.length];
            const tilt = tilts[(n * 3) % tilts.length];
            const lift = ((n * 5) % 3) - 1;
            return (
              <span
                key={n}
                className={`rn ${look}`}
                style={{ transform: `rotate(${tilt}deg) translateY(${lift * 0.06}em)` }}
              >
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
