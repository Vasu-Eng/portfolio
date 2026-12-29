import { Fragment } from "react";
import { marqueeItems } from "../data/portfolio";

export default function Marquee() {
  const repeated = [...marqueeItems, ...marqueeItems];

  return (
    <div
      aria-label="Core technical capabilities"
      className="border-y border-line bg-panel/70 overflow-hidden py-3.5"
    >
      <div className="marquee-track items-center gap-6 px-4">
        {repeated.map((item, idx) => (
          <Fragment key={`${item}-${idx}`}>
            <span className="font-mono text-xs tracking-wider text-mist whitespace-nowrap shrink-0">
              {item}
            </span>
            <span aria-hidden="true" className="text-signal/60 font-mono text-xs">
              ·
            </span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
