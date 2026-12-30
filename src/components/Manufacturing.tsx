import Image from "next/image";

// Fictional two-unit order. One unit has already been allocated from stock.
// A scheduled build covers demand, but only an allocated unit counts for shipping.
const scenarios = [
  {
    id: "unplanned",
    label: "Not yet scheduled",
    toPlan: 1,
    assigned: 1,
    reason: "One unit is set aside. The shop still needs to schedule a build or assign another unit from stock.",
  },
  {
    id: "building",
    label: "In production",
    toPlan: 0,
    assigned: 1,
    reason: "The shop has work underway for the second unit. Scheduling another build would give us three units for a two-unit order.",
  },
  {
    id: "held",
    label: "On quality hold",
    toPlan: 0,
    assigned: 1,
    reason: "The second unit has a serial number, but it can’t be assigned to this order while it’s on hold.",
  },
  {
    id: "inspected",
    label: "Passed inspection",
    toPlan: 0,
    assigned: 1,
    reason: "The second unit passed inspection. The shop still needs to assign that specific unit to this order.",
  },
  {
    id: "allocated",
    label: "Assigned after inspection",
    toPlan: 0,
    assigned: 2,
    reason: "Both units have passed inspection and are assigned. The team can now mark the order ready to ship.",
  },
];

function SampleOrder() {
  return (
    <aside className="order-sheet" aria-labelledby="order-label">
      <div className="order-letterhead">
        <Image src="/sierra-mark.webp" width={400} height={400} alt="Sierra" unoptimized />
        <span id="order-label">Sample order</span>
      </div>
      <h3>Two condensing units</h3>
      <p className="order-prompt">
        We’ve assigned one unit from stock. <span>Change the status of the
        second unit to see what the shop can ship.</span>
      </p>
      <div className="order-picker">
        <label htmlFor="unit-state">Second unit</label>
        <select id="unit-state" defaultValue="building" aria-controls="order-result">
          {scenarios.map(({ id, label }) => (
            <option key={id} value={id}>{label}</option>
          ))}
        </select>
      </div>
      <div id="order-result" aria-live="polite" aria-atomic="true">
        {scenarios.map(({ id, toPlan, assigned, reason }) => (
          <div key={id} data-scenario={id}>
            <dl>
              <div><dt>Units left to schedule</dt><dd>{toPlan}</dd></div>
              <div><dt>Units assigned</dt><dd>{assigned} of 2</dd></div>
            </dl>
            <p className="order-verdict">{assigned === 2 ? "Ready to ship" : "Not ready to ship"}</p>
            <p className="order-reason">{reason}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}

// The public asset has permanent redactions, including when shown at full size.
function OverviewImage() {
  return (
    <Image
      src="/sierra-overview.webp"
      width={2048}
      height={1044}
      alt="Sierra’s test dashboard showing the attention queue, quotes, sales orders, invoices, production and finished units. Private details are redacted."
      unoptimized
    />
  );
}

// Nested native popovers return to the fitted view when the viewer closes.
function DashboardViewer({ actualSize = false }: { actualSize?: boolean }) {
  const id = actualSize ? "overview-zoom" : "overview-large";
  return (
    <div popover="auto" id={id} className="overview-viewer" role="dialog" aria-labelledby={id + "-label"}>
      <div className="overview-controls">
        <p id={id + "-label"}>Sierra ERP <span>Test environment</span></p>
        <button type="button" className="overview-zoom" popoverTarget="overview-zoom"
          popoverTargetAction={actualSize ? "hide" : "show"}>
          {actualSize ? "Fit image" : "Zoom in"}
        </button>
        <button type="button" className="overview-close" popoverTarget="overview-large"
          popoverTargetAction="hide" aria-label="Close dashboard screenshot">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l14 14M5 19 19 5" />
          </svg>
        </button>
      </div>
      <div className="overview-scroll" role="region" tabIndex={actualSize ? 0 : undefined}
        aria-label="Dashboard screenshot">
        <OverviewImage />
      </div>
      {!actualSize && <DashboardViewer actualSize />}
    </div>
  );
}

function DashboardFigure() {
  return (
    <figure className="wrap erp-overview">
      <figcaption>
        <p className="eyebrow">Test environment</p>
        <h3>Sierra’s ERP dashboard</h3>
        <p>
          When a contractor accepts a quote, someone on our team still needs to
          create the sales order. I designed this view to flag any accepted
          quotes waiting on that step.
        </p>
        <button type="button" className="overview-open text-link" popoverTarget="overview-large"
          aria-label="Enlarge Sierra dashboard screenshot" aria-haspopup="dialog">
          <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <circle cx="8" cy="8" r="6" />
            <path d="M12.5 12.5 18 18 M5.5 8h5 M8 5.5v5" />
          </svg>
          Enlarge screenshot
        </button>
      </figcaption>
      <OverviewImage />
      <DashboardViewer />
    </figure>
  );
}

export default function Manufacturing() {
  return (
    <section id="erp" className="manufacturing" aria-labelledby="erp-title">
      <div className="wrap erp-layout">
        <div className="erp-story">
          <p className="eyebrow">Sierra’s manufacturing ERP</p>
          <h2 id="erp-title">From quote to shipment</h2>
          <p className="erp-lead">
            I used to prepare quotes by hand. I worked with our staff to design
            a better way to handle orders, then led development of Sierra’s ERP
            and customer portal. We automated quoting and bookkeeping and
            replaced manual inventory logs for roughly 400 components.
          </p>
          <h3>Keeping the price we agreed on</h3>
          <p>
            I use the contractor’s refrigerant, voltage, operating temperature,
            and capacity requirements to select a unit. If the specs change, I
            issue a revised quote. The sales order takes its prices and quantities
            from the version the contractor accepted, even if our costs change later.
          </p>
          <h3>Knowing what the shop still needs to build</h3>
          <p>
            I designed the system to count a scheduled build toward the order
            right away. That keeps us from scheduling the same unit twice. When
            work starts, the ERP reserves the parts on the bill of materials.
            Canceling the build releases them. Finishing it records them as used.
          </p>
          <p>
            Shipping has a stricter rule. Each unit has to pass inspection and
            be assigned to the order before we can mark it ready. Once we ship,
            the contractor can see the serial numbers and tracking details in
            the portal.
          </p>
        </div>
        <SampleOrder />
      </div>
      <DashboardFigure />
    </section>
  );
}
