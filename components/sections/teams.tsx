import { EyeOff, ScrollText, UserCog } from "lucide-react";

// Keep each point in step with app/security/page.tsx.
const points = [
  {
    icon: UserCog,
    title: "A login for each teammate",
    body: "Have DBMX create a dedicated database login per member, read-only or read & write, and drop it when they leave. You see every statement before it runs.",
  },
  {
    icon: EyeOff,
    title: "We see who, not what",
    body: "The server knows who shares with whom and when. It does not receive a connection's name, host or password.",
  },
  {
    icon: ScrollText,
    title: "Limits, written down",
    body: "Keys are trusted the first time they are seen, so compare fingerprints with each teammate once. Removing a member cannot take back what they already saw, and only a team's owner can share.",
  },
];

export function Teams() {
  return (
    <div
      id="teams"
      className="mx-auto grid max-w-7xl scroll-mt-24 gap-10 border-x border-divide px-6 py-14 md:grid-cols-2 md:px-10"
    >
      <div>
        <h2 className="text-2xl font-medium tracking-[-0.025em] text-neutral-50 md:text-3xl">
          Share a connection, not a password in chat
        </h2>
        <p className="mt-3 max-w-md text-neutral-400">
          Invite your team and share a connection end-to-end encrypted. It is sealed on your machine for each
          teammate&apos;s devices; our servers carry copies they cannot open.
        </p>
        <a href="/security" className="mt-4 inline-block text-sm text-coral hover:underline">
          How it works, and where the limits are
        </a>
      </div>
      <ul className="grid gap-3">
        {points.map((p) => (
          <li key={p.title} className="flex gap-4 rounded-xl bg-neutral-900 p-5">
            <p.icon className="mt-0.5 size-5 shrink-0 text-neutral-400" />
            <div>
              <p className="text-sm font-medium text-neutral-50">{p.title}</p>
              <p className="mt-1 text-sm text-neutral-400">{p.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
