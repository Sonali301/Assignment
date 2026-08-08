import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      content: "Partnering with Accredian transformed our product team. The customized curriculum aligned perfectly with our internal goals, and we've seen a 40% increase in feature delivery speed.",
      author: "Sarah Jenkins",
      role: "VP of Product, FinTech Global",
      rating: 5,
    },
    {
      content: "The Data Science upskilling program was exceptional. Our engineers were able to apply machine learning concepts to our pipeline within weeks of starting the cohort.",
      author: "Michael Chang",
      role: "CTO, RetailNext",
      rating: 5,
    },
    {
      content: "We needed a scalable way to build AI fluency across our organization. Accredian delivered a world-class experience with measurable ROI.",
      author: "Elena Rodriguez",
      role: "Chief Learning Officer, HealthCorp",
      rating: 5,
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-blue-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Hear From Our Partners
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover how leading organizations are driving transformation through our enterprise programs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-8 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-lg">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.author}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
