import { SectionHeading } from "@/components/ui";

const plans = [
  {
    name: "Free",
    price: "$0",
    body: "The whole client: PostgreSQL and MongoDB, the editor, the data grid, the schema editor, export. No account needed.",
    extra: "With a free account: Personal connections that sync end-to-end encrypted.",
  },
  {
    name: "Pro",
    price: "See current prices in the app",
    body: "Stardust AI for one person, with our models or your own provider key. Starts with a 14-day free trial.",
  },
  {
    name: "Team",
    price: "See current prices in the app",
    body: "Stardust AI for every member, billed per member. Starts with a 14-day trial for up to 6 people.",
    extra: "Share connections with your team, end-to-end encrypted.",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl scroll-mt-24 border-x border-divide px-6 py-14 md:px-10">
      <SectionHeading title="Pricing" description="The client is free. You pay for Stardust AI." />
      <ul className="mt-10 grid gap-3 md:grid-cols-3">
        {plans.map((p) => (
          <li key={p.name} className="flex flex-col rounded-xl bg-neutral-900 p-6">
            <p className="text-sm text-coral">{p.name}</p>
            <p className="mt-3 text-xl font-medium tracking-[-0.02em] text-neutral-50">{p.price}</p>
            <p className="mt-3 text-sm text-neutral-400">{p.body}</p>
            {p.extra && <p className="mt-3 text-sm text-neutral-400">{p.extra}</p>}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-sm text-neutral-400">
        Pay monthly or yearly; the app shows the current prices. Plans are bought and managed inside the app, under Plan &amp; Team. Stardust AI on our models
        has a monthly allowance that depends on your plan; requests made with your own provider key don&apos;t count
        toward it.
      </p>
    </section>
  );
}
