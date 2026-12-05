"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Button, DownloadButton } from "@/components/ui";
import { cn } from "@/lib/utils";
import { INSTALL_COMMAND_WINDOWS } from "@/lib/links";

const faqs = [
  {
    q: "What is DBMX, in one sentence?",
    a: "A desktop database client with a schema-aware SQL editor, an editable data grid and Stardust, an AI assistant that knows your schema.",
  },
  {
    q: "Which databases does it support?",
    a: "PostgreSQL and MongoDB, wherever they run: your laptop, a VM, Amazon RDS, Supabase, Neon and the like. MongoDB connections have no SSH tunnel or TLS certificate options and no Stardust AI yet. MySQL is not supported.",
  },
  {
    q: "Do I need an account?",
    a: "No. Connecting, querying, editing and exporting work without one. An account is needed for Stardust AI, Personal connections and teams.",
  },
  {
    q: "Which platforms can I use it on?",
    a: "macOS, Windows and Linux (a .deb, or a tarball for other distributions; Linux needs WebKitGTK 4.1).",
  },
  {
    q: "Why do I install it from Terminal?",
    a: `DBMX isn't code-signed or notarised yet, so macOS and Windows block a build downloaded in a browser. The install command downloads the same release, checks it against the release's SHA256SUMS and installs it; a download that doesn't match is not installed. You can read the script at https://github.com/stardust1420/dbmx/blob/main/scripts/install/install.sh first. On Windows, run this in PowerShell: ${INSTALL_COMMAND_WINDOWS}`,
  },
  {
    q: "What does Stardust AI see?",
    a: "Your table definitions (names, columns, types and constraints) and the messages you send. It never sees the rows in your tables, and it never runs queries on its own. Your question and table definitions pass through dbmx's server to the model provider.",
  },
  {
    q: "Can I use my own AI provider key?",
    a: "Yes, on a Pro or Team plan or during the 14-day trial. Use the models that come with Stardust, or add a key for Anthropic, OpenAI, Gemini, DeepSeek, Mistral or Groq. Your key is held by dbmx's AI service, and requests still pass through it.",
  },
  {
    q: "Where are my connection details stored?",
    a: "On your machine by default, with passwords and keys encrypted by a key in your system keychain. If you sign in, Personal connections and connections shared with a team are also stored on our servers, end-to-end encrypted, so we cannot read them. You can reach private databases over SSH tunnels and SSL.",
  },
  {
    q: "What does it cost?",
    a: "The client is free. Stardust AI needs a Pro or Team plan, and both start with a 14-day trial. See Pricing above.",
  },
  {
    q: "Is it ready for production databases?",
    a: "DBMX is young and under active development. We'd love you to try it, and we'd suggest a read replica or a staging database before you point it at production.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-7xl scroll-mt-24 border-x border-divide">
      <div className="flex flex-col items-center px-4 pt-12 text-center">
        <h2 className="text-3xl font-medium tracking-[-0.03em] text-neutral-50 md:text-4xl">Questions, answered</h2>
        <p className="mt-4 max-w-lg text-neutral-400">
          Can&apos;t find what you need? We&apos;re a message away.
        </p>
        <div className="mt-8 flex gap-3">
          <DownloadButton variant="quiet" />
          <Button href="mailto:hello@dbmx.dev" variant="secondary">
            Contact us
          </Button>
        </div>
      </div>

      <ul className="mt-12 border-t border-divide">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <li key={f.q} className="border-b border-divide last:border-b-0">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={cn(
                    "flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-sm transition-colors hover:bg-neutral-900/60 md:px-8 md:text-base",
                    isOpen ? "text-neutral-50" : "text-neutral-300",
                  )}
                >
                  {f.q}
                  <ChevronDown
                    className={cn(
                      "size-4 shrink-0 transition-transform duration-300",
                      isOpen ? "rotate-180 text-coral" : "text-neutral-500",
                    )}
                  />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-3xl px-6 pb-6 text-sm text-neutral-400 md:px-8">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
