"use client";

import { useEffect, useRef } from "react";
import { mountClosingsMap } from "@/lib/closings-map";
import s from "./ClosingsMap.module.css";

/** Animated map of closed loans. Pins are approximate (ZIP area) by design. */
export default function ClosingsMap() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => (root.current ? mountClosingsMap(root.current) : undefined), []);

  return (
    <section className={s.map} id="map" ref={root}>
      <div className="wrap">
        <div className={s.head}>
          <div>
            <h2>Every pin is a closing</h2>
            <p>
              From North Raleigh to Fuquay-Varina to the coast. This is what our
              team has closed since 2018, spread across more than 100 towns.
            </p>
          </div>
          <div>
            <div className={s.count} data-m="n" aria-hidden="true">1,456</div>
            <p data-m="nl">closings, 2018 through 2026</p>
          </div>
        </div>
        <div className={s.controls}>
          <button type="button" data-m="play">Replay</button>
          <label>
            <span data-m="y">Through 2026</span>
            <input data-m="yr" type="range" min="2018" max="2026" defaultValue="2026" aria-label="Show closings through year" />
          </label>
          <button type="button" data-m="v0" aria-pressed="true">Triangle</button>
          <button type="button" data-m="v1" aria-pressed="false">All of NC</button>
          <button type="button" data-m="zi" aria-label="Zoom in">+</button>
          <button type="button" data-m="zo" aria-label="Zoom out">&minus;</button>
        </div>
      </div>
      <div className={s.canvas}>
        <canvas data-m="c" role="img" aria-label="Map of 1,456 closings. Most are in Raleigh with 489, Durham 157, Cary 99, Wake Forest 97 and Apex 67." />
        <div className={s.tip} data-m="tip" />
      </div>
      <div className="wrap">
        <p className={s.note}>
          To protect our clients&apos; privacy, each pin is placed at random near
          its ZIP code, not on the actual home. Closed loans only, purchases and
          refinances, January 2018 through December 23, 2026.
        </p>
      </div>
    </section>
  );
}
