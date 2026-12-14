import { useState } from "react";
import Icon from "./Icon";

const stock = { initial: 6, minimum: 10, target: 40 };
const reorder = stock.target - stock.initial;
const rates = { Starter: 350, Growth: 600 };
const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

function Stockroom() {
  const [stage, setStage] = useState("low");
  const received = stage === "received";
  return (
    <div className="demo-console">
      <div className="console-heading"><span className="mono">SKU 014 / Packing cartons</span><Icon name="layers" size={18} /></div>
      <p className="demo-reading"><b>{received ? stock.target : stock.initial}</b> on hand</p>
      <p className="demo-status" role="status">{stage === "low" ? `Below minimum of ${stock.minimum}. Reorder to reach ${stock.target}.` : received ? `Delivery received. All ${stock.target} units are in stock.` : `Purchase order open: ${reorder} units on the way.`}</p>
      <button className="console-action" type="button" onClick={() => setStage(stage === "low" ? "ordered" : received ? "low" : "received")}>
        {stage === "low" ? `Order ${reorder} units` : received ? "Reset stock demo" : "Receive delivery"} <Icon name={received ? "rotate" : "arrow"} size={14} />
      </button>
    </div>
  );
}

function Billing() {
  const [plan, setPlan] = useState("Starter");
  const [seats, setSeats] = useState(4);
  return (
    <div className="demo-console">
      <div className="console-heading"><label htmlFor="demo-plan" className="mono">Workspace plan</label><select id="demo-plan" value={plan} onChange={(e) => setPlan(e.target.value)}>{Object.keys(rates).map((name) => <option key={name}>{name}</option>)}</select></div>
      <p className="demo-reading"><output htmlFor="demo-plan demo-seats">{rupees.format(rates[plan] * seats)}</output> / month</p>
      <div className="seat-line"><label htmlFor="demo-seats">Team seats: {seats}</label><span>{rupees.format(rates[plan])} / seat</span></div>
      <input id="demo-seats" type="range" min="1" max="25" value={seats} onChange={(e) => setSeats(Number(e.target.value))} />
    </div>
  );
}

const demos = [
  { title: "Inventory desk", label: "ERP / Procurement", description: "Follow a low-stock item from a reorder suggestion to a purchase order and a received delivery.", Preview: Stockroom, inquiry: "A custom inventory ERP" },
  { title: "Subscription desk", label: "SaaS / Billing", description: "Change a workspace's plan and team size to see what its next monthly subscription would cost.", Preview: Billing, inquiry: "A subscription management portal" },
];

export default function ProductDemos({ onInquire }) {
  return (
    <div className="product-lab" aria-labelledby="lab-title">
      <p className="eyebrow">Product lab / Interactive demos</p>
      <h3 id="lab-title">Try a business workflow.</h3>
      <p className="description lab-intro">Two original prototypes with sample data, not client deployments. Try them here without an account.</p>
      <div className="project-grid">
        {demos.map(({ title, label, description, Preview, inquiry }) => (
          <article className="demo-card" key={title}>
            <p className="mono amber">{label}</p><h4>{title}</h4>
            <p className="description">{description}</p>
            <Preview />
            <a className="inquiry-link" href="#contactus" onClick={() => onInquire(inquiry)}>Discuss a similar project <Icon name="arrow" size={15} /></a>
          </article>
        ))}
      </div>
    </div>
  );
}
