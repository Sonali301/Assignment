import { BookOpen, Users, Trophy, Target, PieChart, ShieldCheck } from "lucide-react";

export default function Features() {
  const features = [
    {
      name: "Expert-Led Curriculum",
      description: "Our programs are designed by industry leaders from top tech companies to ensure practical, real-world applicability.",
      icon: BookOpen,
    },
    {
      name: "Cohort-Based Learning",
      description: "Drive completion rates and foster internal networking through collaborative, synchronous learning experiences.",
      icon: Users,
    },
    {
      name: "Measurable Outcomes",
      description: "Track your team's progress with comprehensive analytics and capstone project assessments.",
      icon: Target,
    },
    {
      name: "Data & AI Fluency",
      description: "Upskill your workforce with the latest methodologies in Generative AI, Machine Learning, and Data Science.",
      icon: PieChart,
    },
    {
      name: "Enterprise Security",
      description: "Enterprise-grade platform security with SSO, strict data governance, and compliance standards.",
      icon: ShieldCheck,
    },
    {
      name: "Industry Certification",
      description: "Employees earn globally recognized certifications upon completion, boosting morale and retention.",
      icon: Trophy,
    },
  ];

  return (
    <section id="accredianEdge" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Accredian Enterprise?
          </h2>
          <p className="text-lg text-gray-600">
            We provide a comprehensive learning ecosystem tailored for organizational growth. Equip your teams with the skills they need to stay ahead.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.name} 
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg hover:border-blue-100 transition-all group"
            >
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.name}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
