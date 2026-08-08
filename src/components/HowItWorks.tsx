export default function HowItWorks() {
  const steps = [
    { num: "01", title: "Assess", desc: "Evaluate your team's current skill levels and identify critical gaps." },
    { num: "02", title: "Customize", desc: "Design a tailored curriculum that aligns with your business goals." },
    { num: "03", title: "Learn", desc: "Engage employees in cohort-based, expert-led training sessions." },
    { num: "04", title: "Measure", desc: "Track progress and ROI through our comprehensive analytics dashboard." }
  ];

  return (
    <section id="howItWorks" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">A seamless four-step process to transform your workforce.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-200 transition-colors">
              <span className="text-5xl font-black text-blue-100 absolute top-4 right-4">{step.num}</span>
              <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">{step.title}</h3>
              <p className="text-gray-600 relative z-10">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
