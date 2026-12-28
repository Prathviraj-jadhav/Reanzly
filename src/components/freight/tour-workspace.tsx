"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Calculator, Check, ChevronRight, EyeOff, Plus, RotateCcw, Save, Snowflake, Truck } from "lucide-react";
import { useRef, useState } from "react";
import { usePanelMotion } from "./motion";
import { assignment, initialPlans, lanes, type Plan, type Lane } from "./tour-dispatch";
import { TripSummary } from "./tour-map";
import t from "./tour-workspace.module.css";

const steps = [
  {
    name: "Trips toolbar",
    text: "Choose Plan Trip to assign a load, or Cost Planner to estimate a route.",
  },
  {
    name: "Plan Trip",
    text: "Assign a vehicle and confirm the pickup location. Check refrigeration and the previous odometer reading where needed.",
  },
  {
    name: "Choose a lane",
    text: "Set the pickup and delivery locations. This example uses Mumbai and Pune.",
  },
  {
    name: "Review the estimate",
    text: "Review distance, tolls and driver allowance before saving. The demo masks commercial amounts.",
  },
];

type EditPlan = (values: Partial<Plan>) => void;
type Booking = { lane: Lane; plan: Plan; edit: EditPlan };

function TripList({ index, select, plans }: { index: number; select: (i: number) => void; plans: Plan[] }) {
  return (
    <div className={t.list} role="group" aria-label="Select a trip">
      <div className={t.columns} aria-hidden="true"><span>Trip &amp; lane</span><span>Vehicle</span><span>Status</span></div>
      {lanes.map((lane, i) => (
        <button key={lane.id} type="button" aria-pressed={index === i} onClick={() => select(i)}>
          <span className={t.reference}>
            <b>{lane.from} <ArrowRight size={14} aria-label="to" /> {lane.to}</b>
            <span>{lane.id}</span>
          </span>
          <span className={t.plate}>{assignment(lane, plans[i]).plate}</span>
          <span className={t.status} data-state={i}>{lane.status}</span>
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

function AssignTrip({ lane, plan, edit }: Booking) {
  const vehicle = assignment(lane, plan);
  return (
    <div className={t.fields}>
      <label>Vehicle
        <select value={vehicle.plate} onChange={e => edit({ useSpare: e.target.value !== lane.plate })}>
          {[lane, lane.spare].map(v => <option key={v.plate}>{v.plate}</option>)}
        </select>
      </label>
      <label>Pickup location
        <select value={plan.pickup} onChange={e => edit({ pickup: e.target.value })}>
          {["Gate 1", "Gate 2"].map(gate => <option key={gate} value={gate}>{lane.from} · {gate}</option>)}
        </select>
      </label>
      <div>Previous odometer <strong>{vehicle.odometer} km</strong></div>
      <div>Assigned driver <strong>{vehicle.driver}</strong></div>
      <button className={t.chill} type="button" role="switch" aria-label="Refrigeration" aria-checked={plan.refrigerated}
        onClick={() => edit({ refrigerated: !plan.refrigerated })}>
        <Snowflake size={17} /> Refrigeration <span>{plan.refrigerated ? "Reefer" : "Non-Reefer"}</span>
        <i aria-hidden="true" />
      </button>
    </div>
  );
}

function ChooseLane({ lane, plan, edit, select }: Booking & { select: (i: number) => void }) {
  return (
    <>
      <div className={t.lanes} role="group" aria-label="Choose a route">
        {lanes.map((item, i) => (
          <button type="button" key={item.id} aria-pressed={lane.id === item.id} onClick={() => select(i)}>
            <i aria-hidden="true" />{item.from} <ArrowRight aria-label="to" size={15} /> {item.to}
            <span>{item.distance} km</span>
          </button>
        ))}
      </div>
      <div className={t.load} role="group" aria-label="Load type">
        Load type
        {["Full", "Part"].map(load => (
          <button type="button" key={load} aria-pressed={plan.load === load} onClick={() => edit({ load })}>{load}</button>
        ))}
      </div>
    </>
  );
}

function Estimate({ lane, plan, edit }: Booking) {
  return (
    <div className={t.estimate}>
      <div className={t.summaryLine}><span>{lane.from} · {plan.pickup}</span><ArrowRight size={15} /><span>{lane.to}</span><b>{lane.distance} km</b></div>
      <div className={t.meta}>Via {lane.via} · {plan.refrigerated ? "Reefer" : "Non-Reefer"} · {plan.load} load</div>
      <dl>
        {["Movement", "Tolls", "Driver allowance", "Estimated freight"].map(item => (
          <div key={item}><dt>{item}</dt><dd aria-label="Amount masked" title="Amount masked">₹ ••••</dd></div>
        ))}
      </dl>
      <div className={t.save}>
        <span role="status">{plan.saved ? "Saved in this demo only." : <><EyeOff size={14} /> Sample rates hidden</>}</span>
        <button type="button" className={t.primary} disabled={plan.saved} onClick={() => edit({ saved: true })}>
          {plan.saved ? <><Check size={16} /> Saved</> : <><Save size={16} /> Save estimate</>}
        </button>
      </div>
    </div>
  );
}

export default function TourWorkspace() {
  const [step, setStep] = useState(0);
  const [index, select] = useState(0);
  const [plans, setPlans] = useState(initialPlans);
  const content = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const workspace = useRef<HTMLDivElement>(null);
  usePanelMotion(content, step);
  const lane = lanes[index];
  const plan = plans[index];
  const last = step === steps.length - 1;

  function edit(values: Partial<Plan>) {
    setPlans(current => current.map((p, i) => i === index ? { ...p, saved: false, ...values } : p));
  }

  function navigate(next: number, keepFocus = false) {
    if (next === step) return;
    setStep(next);
    requestAnimationFrame(() => {
      if (!keepFocus) title.current?.focus({ preventScroll: true });
      if (workspace.current && workspace.current.getBoundingClientRect().top < -16) {
        workspace.current.scrollIntoView({ block: "start" });
      }
    });
  }

  function advance() {
    if (last) {
      setPlans(initialPlans());
      select(0);
    }
    navigate(last ? 0 : step + 1);
  }

  return (
    <div className={t.workspace} ref={workspace}>
      <div className={t.steps} role="group" aria-label="Product screens">
        {steps.map(({ name }, i) => (
          <button type="button" key={name} aria-pressed={step === i} onClick={() => navigate(i, true)}>
            <span aria-hidden="true">0{i + 1}</span>{name}
          </button>
        ))}
      </div>
      <div className={t.frame}>
        <div className={t.split}>
          <div className={t.desk} data-panel>
            <div className={t.eyebrow}>
              {step < 2 ? <Truck size={17} /> : <Calculator size={17} />}
              {step < 2 ? "Dispatch" : "Route cost planner"}
              <span>Step {step + 1} of {steps.length}</span>
            </div>
            <div className={t.heading}>
              <h3 tabIndex={-1} ref={title}>{steps[step].name}</h3>
              {step === 0 && (
                <div className={t.tools}>
                  <button type="button" onClick={() => navigate(2)}><Calculator size={15} /> Cost Planner</button>
                  <button className={t.primary} type="button" onClick={() => navigate(1)}><Plus size={16} /> Plan Trip</button>
                </div>
              )}
            </div>
            <p>{step === 2 && index !== 0
              ? `Set the pickup and delivery locations. This example uses ${lane.from} and ${lane.to}.`
              : steps[step].text}</p>
            <div ref={content}>
              {step === 0 && <TripList index={index} select={select} plans={plans} />}
              {step === 1 && <AssignTrip lane={lane} plan={plan} edit={edit} />}
              {step === 2 && <ChooseLane lane={lane} plan={plan} edit={edit} select={select} />}
              {step === 3 && <Estimate lane={lane} plan={plan} edit={edit} />}
            </div>
          </div>
          <TripSummary lane={lane} plan={plan} />
        </div>
        <div className={t.footer}>
          <span><Image src="/freight/figma-lotus.png" alt="" width={27} height={20} /> Reanzly <i /> Sample workspace</span>
          <button type="button" disabled={!step} onClick={() => navigate(step - 1)}><ArrowLeft size={16} /> Previous</button>
          <button type="button" className={t.primary} onClick={advance}>
            {last ? <>Start again <RotateCcw size={15} /></> : <>Next step <ArrowRight size={16} /></>}
          </button>
        </div>
      </div>
    </div>
  );
}
