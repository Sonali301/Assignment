export default function Stats() {
  const stats = [
    { label: "Active Learners", value: "10,000+" },
    { label: "Enterprise Partners", value: "500+" },
    { label: "Completion Rate", value: "94%" },
    { label: "Avg. Salary Hike", value: "45%" },
  ];

  return (
    <section id="stats" className="py-16 bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col gap-2">
              <span className="text-4xl md:text-5xl font-extrabold">{stat.value}</span>
              <span className="text-blue-200 font-medium">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
