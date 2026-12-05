import { services, steps } from "@/lib/offer";

export function ServicesList() {
  return (
    <ol className="services">
      {services.map((service, index) => (
        <li key={service.name}>
          <p className="index">{String(index + 1).padStart(2, "0")}</p>
          <div>
            <h3>{service.name}</h3>
            <p className="plain">{service.line}</p>
          </div>
          <p>
            <span className="mini">For</span>
            {service.for}
          </p>
          <p>
            <span className="mini">You get</span>
            {service.get}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function ProcessList() {
  return (
    <ol className="process">
      {steps.map((step, index) => (
        <li key={step.name}>
          <span className="step-index">{String(index + 1).padStart(2, "0")}</span>
          <h3>{step.name}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function ReceivesList() {
  return (
    <ul className="receives">
      {services.map((service) => (
        <li key={service.name}>
          <h3>{service.name}</h3>
          <p>{service.get}</p>
        </li>
      ))}
    </ul>
  );
}
