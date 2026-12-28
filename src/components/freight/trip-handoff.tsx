"use client";

import { useRef, useState } from "react";
import { Check, ClipboardList, FileText, MessagesSquare, ReceiptText, Truck, UsersRound } from "lucide-react";
import { usePanelMotion } from "./motion";
import x from "./examples.module.css";

const views = [
  { label: "Dispatch", icon: ClipboardList, fields: [["Vehicle", "MH 04 AB 2841"], ["Driver", "Ravi Patil"], ["Delivery slot", "2:00 pm"]], note: "Confirm who has the load and when the receiver expects it." },
  { label: "Driver", icon: Truck, fields: [["Drop", "Pune"], ["Load", "12 tonnes"], ["To collect", "Signed receipt"]], note: "Check the receiving location and collect proof against the assigned trip." },
  { label: "Customer", icon: UsersRound, fields: [["Delivered", "1:40 pm"], ["Received", "12 tonnes"], ["Receipt", "Signed"]], note: "Check the delivery and the proof shared with this account. Internal costs stay with the operator." },
  { label: "Accounts", icon: ReceiptText, fields: [["Invoice", "INV-1042"], ["Freight", "₹24,000"], ["Terms", "30 days"]], note: "Match the rate and signed proof to the invoice before following up on payment." },
];

export function RoleViews() {
  const [index, select] = useState(0);
  const { label, icon: Icon, fields, note } = views[index];
  const card = useRef<HTMLDivElement>(null);
  usePanelMotion(card, index);
  return (
    <>
      <div className={x.visual}>
        <div className={x.stamp}><span>RZ-1042</span> Mumbai to Pune</div>
        <div ref={card} className={x.paper} aria-live="polite" aria-atomic="true">
          <div><Icon size={22} />{label} copy</div>
          <dl>{fields.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
        </div>
      </div>
      <div className={x.desk}>
        <span className={x.label}>Choose a role</span>
        <div className={x.roles} role="group" aria-label="Sample role">
          {views.map(({ label: name, icon: Symbol }, i) => (
            <button type="button" key={name} onClick={() => select(i)} aria-pressed={index === i}>
              <Symbol size={19} />{name}
            </button>
          ))}
        </div>
        <div className={x.note} role="status">{note}</div>
      </div>
    </>
  );
}

const checks = [
  {
    title: "Arrival", from: "Dispatch", time: "11:10 am", source: "Last report at Lonavala. The Pune delivery slot is 2 pm.",
    choices: ["The truck will arrive at 2 pm.", "Last seen at Lonavala at 11:10. We’re checking the arrival time."],
    answer: 1, reason: "A delivery slot is a plan. Only the Lonavala report is confirmed.",
  },
  {
    title: "Delivery", from: "Receiving", time: "1:40 pm", source: "The receiver signed for 12 tonnes in Pune. Accounts still needs to review the bill.",
    choices: ["All 12 tonnes were received and signed for.", "Delivery and billing are complete."],
    answer: 0, reason: "The receipt confirms delivery. The invoice is still under review.",
  },
  {
    title: "Payment", from: "Accounts", time: "After delivery", source: "Invoice INV-1042 is prepared for ₹24,000. Terms are 30 days. No receipt has been matched yet.",
    choices: ["We’ve received your payment of ₹24,000.", "The invoice is ready. We’ll confirm payment once we match the receipt."],
    answer: 1, reason: "A prepared invoice tells you what is due. Confirm the receipt before acknowledging payment.",
  },
];

export function ReviewUpdate() {
  const [stage, setStage] = useState(0);
  const [answer, choose] = useState<number | null>(null);
  const sample = checks[stage];
  return (
    <>
      <div className={x.visual}>
        <div className={x.stamp}><span>RZ-1042</span> Internal note</div>
        <div className={x.chat}>
          <div><FileText size={17} /> {sample.from} <span>{sample.time}</span></div>
          <p>{sample.source}</p>
          <div><MessagesSquare size={17} /> Customer</div>
          <p>Could you send me an update?</p>
        </div>
      </div>
      <div className={x.desk}>
        <div className={x.tabs} role="group" aria-label="Update topic">
          {checks.map(({title}, i) => <button type="button" key={title} aria-pressed={stage === i} onClick={() => { setStage(i); choose(null); }}>{title}</button>)}
        </div>
        <span className={x.label}>Choose a reply</span>
        {sample.choices.map((choice, i) => (
          <button type="button" key={choice} className={x.reply} aria-pressed={answer === i} onClick={() => choose(i)}>
            <span aria-hidden="true">{answer === i ? <Check size={15} /> : i === 0 ? "A" : "B"}</span>{choice}
          </button>
        ))}
        <div className={x.note} role="status">{answer === null ? "Compare each reply with the internal note." : <><strong>{answer === sample.answer ? "That matches." : "Check again."}</strong> {sample.reason}</>}</div>
      </div>
    </>
  );
}
