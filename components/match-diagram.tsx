const nodes = [
  {
    index: "01",
    title: "Product",
    text: "What the company actually sells, including the limit.",
  },
  {
    index: "02",
    title: "Creator",
    text: "Someone who can explain it in public, in their own words.",
  },
  {
    index: "03",
    title: "Audience",
    text: "The people who can use it, and who will notice a false claim.",
  },
];

export function MatchDiagram() {
  return (
    <figure className="schematic">
      <span className="tick tick-bl" aria-hidden="true" />
      <span className="tick tick-br" aria-hidden="true" />
      <p className="schematic-label">The match</p>
      <ol className="diagram-list">
        {nodes.map((node) => (
          <li key={node.index}>
            <p className="diagram-index">{node.index}</p>
            <p className="diagram-title">{node.title}</p>
            <p>{node.text}</p>
          </li>
        ))}
      </ol>
      <figcaption>A creator who can teach the product to the people who have to understand it.</figcaption>
    </figure>
  );
}
