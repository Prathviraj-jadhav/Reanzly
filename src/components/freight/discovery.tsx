"use client";

import { useId, useState } from "react";
import { discoveryGroups, shipmentStages } from "./discovery-data";
import { FreightLink } from "./link";
import s from "./site.module.css";

export function BusinessDiscovery() {
  const [selection, setSelection] = useState({ group: 0, option: 0 });
  const selectId = useId();
  const group = discoveryGroups[selection.group];
  const option = group.options[selection.option];

  return (
    <div className={s.discovery}>
      <div className={s.tabs} role="group" aria-label="Explore workflows by">
        {discoveryGroups.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={index === selection.group} onClick={() => setSelection({ group: index, option: 0 })}>
            {label}
          </button>
        ))}
      </div>
      <div className={s.discoverySelect}>
        <label htmlFor={selectId}>Choose a {group.label.toLowerCase()}</label>
        <select id={selectId} value={selection.option} onChange={(event) => setSelection({ group: selection.group, option: Number(event.target.value) })}>
          {group.options.map((item, index) => <option key={item.label} value={index}>{item.label}</option>)}
        </select>
      </div>
      <article className={s.card} aria-live="polite">
        <h3>{option.label}</h3>
        <p>{option.detail}</p>
        <FreightLink href={option.href}>{option.action ?? "Explore this workflow"}</FreightLink>
      </article>
    </div>
  );
}

export function ShipmentJourney() {
  const [active, setActive] = useState(0);
  const stage = shipmentStages[active];

  return (
    <div className={s.discovery}>
      <div className={s.tabs} role="group" aria-label="Choose a shipment stage">
        {shipmentStages.map(({ title }, index) => (
          <button key={title} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>{title}</button>
        ))}
      </div>
      <article className={s.card} aria-live="polite">
        <h3>{stage.title}</h3>
        <dl className={s.stageDetails}>
          <div><dt>Who handles it</dt><dd>{stage.lead}</dd></div>
          <div><dt>What’s shared</dt><dd>{stage.shared}</dd></div>
          <div><dt>Next action</dt><dd>{stage.task}</dd></div>
          <div><dt>If something goes wrong</dt><dd>{stage.exception}</dd></div>
        </dl>
      </article>
    </div>
  );
}
