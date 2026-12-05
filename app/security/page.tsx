import type { Metadata } from "next";
import { Logo } from "@/components/ui";

export const metadata: Metadata = {
  title: "Security - DBMX",
  description:
    "How dbmx encrypts Personal connections and the connections you share with your team, and where the limits are.",
};

const repo = "https://github.com/stardust1420/dbmx/blob/main/app";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

// A static page: how Personal sync and Teams connection sharing are encrypted, and what they do
// not protect against. Keep it in step with the app's sharing code (app/teams_*.go).
export default function Security() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-10 px-6 py-16">
      <Logo />
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">How dbmx shares connections securely</h1>
        <p className="text-neutral-400">
          When you share a connection with your team, it is encrypted on your computer to each
          teammate&apos;s computer. The dbmx server only carries sealed blobs it cannot open.
        </p>
      </header>

      <Section title="What the server stores">
        <ul className="list-disc space-y-1 pl-5 text-neutral-400">
          <li>Your public keys and your devices&apos; public keys, with signed certificates.</li>
          <li>
            Your identity private key, sealed with a recovery code only you hold. The server
            cannot unseal it.
          </li>
          <li>
            Encrypted share blobs, one per recipient device, each signed by the sharer. Names,
            hosts and passwords are inside the encryption.
          </li>
          <li>
            Each team connection&apos;s record (the connection, who it is shared with, and logins
            waiting to be dropped), encrypted with a team key that only the team&apos;s owner holds,
            so any of the owner&apos;s devices can pick it up.
          </li>
        </ul>
        <p className="text-neutral-400">
          It never receives a plaintext connection, a private key, the recovery code or a
          connection name. It does store, unencrypted, the metadata it needs to route shares:
          org and member names and emails, device names, who shares with whom and when, the
          audience, default access, login mode, whether a password is included, and versions
          and timestamps. So the server sees who shares with whom and how (read or write,
          created login or password included), just not what the connection is.
        </p>
      </Section>

      <Section title="Personal connections">
        <p className="text-neutral-400">
          A Personal connection is encrypted on your computer with a key only your identity can
          open, and stored on the server so your other devices can fetch it. The server sees that
          an item exists, its version and when it changed, not its name, host or password. Local
          connections stay on the computer they were made on; they are not synced.
        </p>
      </Section>

      <Section title="How it works">
        <ul className="list-disc space-y-1 pl-5 text-neutral-400">
          <li>
            Each person has one identity (Ed25519 for signing, X25519 for encryption), and each
            install has its own device key. Private keys live in your operating system&apos;s
            keychain.
          </li>
          <li>
            A new device is approved by one you already have: both show a short key code, you
            confirm they match, and the identity is sent sealed to the new device only.
          </li>
          <li>
            Your identity signs each device certificate. A share is encrypted with HPKE
            (X25519, HKDF-SHA256, AES-256-GCM) to every certified device of the recipient, and
            signed by you.
          </li>
          <li>
            Losing every device is survivable: the recovery code unseals your identity (the
            code is stretched with Argon2id first).
          </li>
        </ul>
      </Section>

      <Section title="Fingerprints">
        <p className="text-neutral-400">
          dbmx pins each teammate&apos;s identity the first time it sees it (trust on first use).
          After that, a different key for the same person is flagged as changed, nothing is
          encrypted to it, and nothing signed by it is accepted until you accept the new key.
          Because the first sighting is trusted, compare fingerprints with each teammate once,
          over a channel you trust, and mark them verified.
        </p>
      </Section>

      <Section title="Per-member logins and revocation">
        <p className="text-neutral-400">
          For each member you can have dbmx create a dedicated database login (read-only, or read
          &amp; write) on your database, or share your own credentials, or share the connection
          with no password so they use their own. You see every statement before it runs. Only a
          created login enforces read-only: with your credentials or their own, a member has
          whatever access that login has. A created login has a generated name
          (dbmx_&lt;first name&gt;_&lt;4 random characters&gt;) and a random 32-character
          password, and is dropped when you stop sharing, when you remove the member, or when
          the member leaves or the team is deleted (on your next sync, from any of your devices).
          If your database is unreachable at that moment, the drop is queued and retried, and dbmx
          lists it as pending. A member&apos;s already open database session is not ended, but its
          next statement is refused. Logging out of dbmx revokes nothing.
        </p>
        <p className="text-neutral-400">
          On PostgreSQL, a created login can use only the schemas you pick when sharing (
          <code>public</code> unless you choose others). Read-only gets SELECT on their tables,
          including tables you create later; read &amp; write adds INSERT, UPDATE, DELETE and use of
          sequences. Neither can create tables (but see the PostgreSQL 14 note under the limits). On
          MongoDB the login gets the <code>read</code> or <code>readWrite</code> role on the
          database. dbmx connects with a new login once before sharing it, and drops it if that
          fails.
        </p>
      </Section>

      <Section title="If the server is breached">
        <p className="text-neutral-400">
          An attacker who copies the database gets public keys, sealed identities, encrypted
          blobs and the metadata above: names, emails, devices, and who shares with whom, when
          and how. Without your devices&apos; keys or your recovery code, none of it can be opened.
          They could try to guess a recovery code offline, which is why it is 160 random bits
          behind Argon2id.
        </p>
      </Section>

      <Section title="What a hacked server cannot do">
        <ul className="list-disc space-y-1 pl-5 text-neutral-400">
          <li>Read a share, or learn a connection&apos;s name, host or password.</li>
          <li>Forge a share from a teammate whose key you&apos;ve pinned: it must be signed by their pinned identity.</li>
          <li>
            Add a device that receives shares: device certificates must verify under the
            owner&apos;s pinned identity.
          </li>
        </ul>
      </Section>

      <Section title="The limits">
        <ul className="list-disc space-y-2 pl-5 text-neutral-400">
          <li>
            Membership is the server&apos;s call. A hacked server can add a fake teammate or show
            you an attacker&apos;s key the first time you see a teammate. dbmx asks before sharing
            team-wide connections with a new member and shows their fingerprint; check it with
            them.
          </li>
          <li>
            A hacked server can withhold or delete shares and keys. That is a denial of service,
            not a leak.
          </li>
          <li>
            Approving a device is trust on first use: the device you approve from checks the new
            device&apos;s key code, but the new device only checks that the identity it receives is
            the one the server reports. A hacked server could hand a brand-new device an identity
            of its own making instead of yours. It never gets your keys, and your teammates&apos;
            pins see &quot;key changed&quot;, but compare your fingerprint on both devices after
            approval so you are not the one who is fooled.
          </li>
          <li>
            If you lose every device and your recovery code, your identity cannot be recovered.
            There is no reset, so your Personal connections and the team connections you own stay
            unreadable.
          </li>
          <li>
            Anyone holding your dbmx account session can replace your identity through the server
            by sending new keys. Your devices&apos; certificates are cleared, the shares sent to
            you are deleted, and your teammates see &quot;key changed&quot;. You lose access to
            what was shared with you until you set up and approve your devices again.
          </li>
          <li>
            PostgreSQL grants some rights to everyone by default. On PostgreSQL 14 and older any
            role can create objects in the <code>public</code> schema. dbmx tells you this when
            it previews a login&apos;s statements, but does not revoke it from your database.
          </li>
          <li>
            Without an operating system keychain, sharing is turned off: dbmx will not keep
            private keys in a plain file.
          </li>
          <li>
            &quot;Share my credentials&quot; means the member knows your database password and
            can use it outside dbmx.
          </li>
          <li>
            Once a member has seen a connection, you cannot take back what they saw. Removing
            them drops the login dbmx created for them, but if they know a shared password,
            change it. When a member leaves, the drop runs on your next sync, from any of your
            devices. A member&apos;s already open database session is not ended.
          </li>
          <li>The dbmx app is not code-signed yet, so your system may warn when you open it.</li>
        </ul>
      </Section>

      <Section title="Read the code">
        <p className="text-neutral-400">
          dbmx is open source. The cryptography is in{" "}
          <a className="underline" href={`${repo}/teams_crypto.go`}>
            app/teams_crypto.go
          </a>{" "}
          Personal sync is in{" "}
          <a className="underline" href={`${repo}/vault_crypto.go`}>
            app/vault_crypto.go
          </a>
          , and the sync and trust checks are in{" "}
          <a className="underline" href={`${repo}/teams_sync.go`}>
            app/teams_sync.go
          </a>
          .
        </p>
      </Section>
    </main>
  );
}
