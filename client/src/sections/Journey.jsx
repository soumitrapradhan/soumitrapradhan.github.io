import { ExternalLink } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import Reveal from "../components/Reveal.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { platforms, challenges } from "../data/journey.js";

export default function Journey() {
  return (
    <section id="journey" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Practical learning"
          title="Hands-on Cybersecurity Journey"
          subtitle="Labs, CTFs and wargames where I practise real security skills."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 0.08}>
              <div className="glass glass-hover h-full p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-semibold">{p.name}</h3>
                  <StatusBadge status={p.status} />
                </div>
                <p className="mt-2 text-sm text-muted">{p.detail}</p>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm text-secondary hover:underline"
                  >
                    View profile <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="glass mt-10 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-muted">
                <tr>
                  {["Challenge", "Platform", "Skills learned"].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {challenges.map((c) => (
                  <tr key={c.name + c.platform} className="border-b border-white/5 last:border-0">
                    <td className="px-4 py-3 font-medium">{c.name}</td>
                    <td className="px-4 py-3 text-muted">{c.platform}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        {c.skills.map((s) => (
                          <span key={s} className="chip">
                            {s}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
