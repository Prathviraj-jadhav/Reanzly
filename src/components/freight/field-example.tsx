import { ArrowUpRight } from "lucide-react";
import { examples, type Example } from "./example-data";
import { FreightLink } from "./link";
import { RouteReplay } from "./route-replay";
import { ReviewUpdate, RoleViews } from "./trip-handoff";
import { Contribution, LoadingBay } from "./trip-math";
import x from "./examples.module.css";

const panels = {
  route: RouteReplay,
  costs: Contribution,
  load: LoadingBay,
  roles: RoleViews,
  review: ReviewUpdate,
};

export function FieldExample({ kind }: { kind: Example }) {
  const Panel = panels[kind];
  const { title, intro, link, href } = examples[kind];
  return (
    <section id="working-example" className={x.section} aria-labelledby="example-title" data-reveal>
      <div className={x.heading}>
        <div>
          <small>Sample trip · RZ-1042</small>
          <h2 id="example-title">{title}</h2>
        </div>
        <div>
          <p>{intro}</p>
          <FreightLink href={href}>{link} <ArrowUpRight size={17} aria-hidden="true" /></FreightLink>
        </div>
      </div>
      <div className={x.stage} data-motion-item><Panel /></div>
    </section>
  );
}
