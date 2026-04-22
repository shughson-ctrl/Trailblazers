export default function TrailblazersWebsite() {
  const services = [
    {
      title: "Pilot Escort Coordination & Dispatch",
      description:
        "Centralized coordination of certified pilot escort vehicles aligned with permit and route requirements.",
    },
    {
      title: "Louisiana Compliance-Focused Operations",
      description:
        "Escort coordination aligned with Louisiana DOTD permit and safety requirements.",
    },
    {
      title: "NY-Certified Operator Coordination",
      description:
        "Dispatching New York-certified escort operators in accordance with route and permit requirements.",
    },
    {
      title: "Energy, Infrastructure, and Specialty Moves",
      description:
        "Escort coordination for complex, multi-day, and high-profile transport projects.",
    },
  ];

  const highlights = [
    "National Safety Council (NSC) Defensive Driver Certified leadership",
    "Permit-aligned, compliance-first coordination",
    "Scalable contractor and partner-driver model",
    "Support for carriers, permit services, and route planners",
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-900 opacity-95" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm backdrop-blur">
                Trailblazers Escort Vehicles and Services
              </div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                Compliance-first pilot escort coordination for oversize transport.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
                Based in Virginia and operating with a Louisiana focus, Trailblazers provides reliable, permit-aligned escort coordination for carriers, permit services, route planners, and specialty transport projects.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:scale-[1.02]"
                >
                  Request Escort Support
                </a>
                <a
                  href="#services"
                  className="rounded-2xl border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View Services
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
                <p className="text-sm uppercase tracking-wide text-slate-300">Primary Focus</p>
                <p className="mt-2 text-2xl font-semibold">Louisiana</p>
                <p className="mt-2 text-sm text-slate-300">Permit-aligned coordination for compliant escort coverage.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
                <p className="text-sm uppercase tracking-wide text-slate-300">Leadership</p>
                <p className="mt-2 text-2xl font-semibold">NSC Certified</p>
                <p className="mt-2 text-sm text-slate-300">Safety-driven leadership grounded in defensive driver standards.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur sm:col-span-2">
                <p className="text-sm uppercase tracking-wide text-slate-300">Who We Support</p>
                <p className="mt-2 text-xl font-semibold">Heavy-haul carriers, permit services, route planners, and specialty transport teams</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">About Trailblazers</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              A centralized, compliance-first solution for escort coverage.
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              Trailblazers addresses a common bottleneck in oversize transportation: unavailable or non-compliant escort coverage. We coordinate certified operators, align dispatch with permit requirements, and help reduce costly delays, downtime, and compliance exposure.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
            <h3 className="text-xl font-semibold">Why clients choose Trailblazers</h3>
            <ul className="mt-6 space-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-blue-700" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="services" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">Services</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Built for regulated, high-accountability transport moves.
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <div key={service.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-slate-950 p-8 text-white shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Business Model</p>
            <h3 className="mt-3 text-2xl font-semibold">Scalable and responsive</h3>
            <p className="mt-4 text-slate-300">
              Trailblazers operates with a low-overhead coordination model designed to support repeat carrier relationships and dependable response times.
            </p>
          </div>
          <div className="rounded-3xl bg-blue-700 p-8 text-white shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-blue-100">Safety & Compliance</p>
            <h3 className="mt-3 text-2xl font-semibold">Leadership grounded in safety</h3>
            <p className="mt-4 text-blue-50">
              Coordination is led by NSC Defensive Driver-certified leadership with a strong emphasis on route, permit, and operational compliance.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Service Positioning</p>
            <h3 className="mt-3 text-2xl font-semibold">A trusted coordination partner</h3>
            <p className="mt-4 text-slate-600">
              We support permit services, route planners, heavy-haul carriers, and specialty projects with reliable escort coordination and communication.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Contact</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to coordinate your next move?
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                Reach out to discuss escort coordination needs, Louisiana-focused operations, or specialty transport support.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
              <div className="space-y-5 text-slate-200">
                <div>
                  <p className="text-sm uppercase tracking-wide text-slate-400">Contact Person</p>
                  <p className="mt-1 text-lg font-semibold">Shuna Hughson</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wide text-slate-400">Company</p>
                  <p className="mt-1 text-lg font-semibold">Trailblazers Escort Vehicles and Services</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wide text-slate-400">Email</p>
                  <p className="mt-1 text-lg">[Add your email]</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wide text-slate-400">Phone</p>
                  <p className="mt-1 text-lg">[Add your phone number]</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}