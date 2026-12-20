import FadeUp from "@/components/article/FadeUp";
import { PROGRAMMES, type Programme } from "./data";

/**
 * Six lived-programme stories as a ruled vertical list: sector and region
 * tag, a categorisation chip (the dot colour carries the category), then
 * the title and body. An accent bar marks the row under the pointer.
 */

function Row({ p }: { p: Programme }) {
  return (
    <div className="nd-programme">
      <div className="meta">
        <span className="sector">{p.sectorRegion}</span>
      </div>
      <h3>{p.title}</h3>
      {p.body.map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </div>
  );
}

export default function ProgrammesList() {
  return (
    <FadeUp as="section" className="not-prose nd-block nd-programmes">
      {PROGRAMMES.map((p) => (
        <Row key={p.title} p={p} />
      ))}
    </FadeUp>
  );
}
