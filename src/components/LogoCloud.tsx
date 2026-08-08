export default function LogoCloud() {
  // Using generic placeholder logos
  const logos = [
    { name: "Acme Corp", short: "ACME" },
    { name: "Global Tech", short: "GLOBAL" },
    { name: "Innovate Inc", short: "INNOVATE" },
    { name: "Nexus Systems", short: "NEXUS" },
    { name: "Quantum Data", short: "QUANTUM" },
  ];

  return (
    <section id="clients" className="py-12 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wide mb-8">
          Trusted by innovative enterprises worldwide
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo) => (
            <div key={logo.name} className="flex items-center gap-2 text-xl font-bold text-gray-800">
              {/* Fake logo icon */}
              <div className="w-8 h-8 bg-gray-800 rounded-md rotate-45 flex items-center justify-center opacity-80" />
              <span>{logo.short}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
