type Props = { idx: string; title: string; lead: string; headClass?: string };

export default function SecHead({ idx, title, lead, headClass = "" }: Props) {
  return (
    <div className={`sec-head reveal ${headClass}`}>
      <div>
        <span className="eyebrow">{idx}</span>
        <h2 style={{ marginTop: 18 }}>{title}</h2>
      </div>
      <p className="lead">{lead}</p>
    </div>
  );
}
