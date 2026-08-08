export default function FAQs() {
  const faqs = [
    { q: "How long are the enterprise programs?", a: "Programs are customizable, typically ranging from 4 to 12 weeks depending on your organizational needs." },
    { q: "Is the curriculum tailored to our industry?", a: "Yes, our subject matter experts can contextualize case studies and capstone projects to your specific industry." },
    { q: "Do you offer post-training support?", a: "Absolutely. We provide continuous access to learning resources and community forums post-completion." }
  ];

  return (
    <section id="faqs" className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.q}</h3>
              <p className="text-gray-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
