export function HowToBook() {
  const steps = [
    {
      number: "01",
      title: "Choose Your Package",
      description: "Browse our services and pick the one that suits your vision.",
    },
    {
      number: "02",
      title: "Secure Your Date",
      description:
        "Contact us with your preferred date. A 20% non-refundable deposit is required to confirm your booking.",
    },
    {
      number: "03",
      title: "Show Up & Shine",
      description:
        "We take care of everything else — just bring your best self and enjoy the experience.",
    },
  ];

  return (
    <section className="py-32 px-6 bg-neutral-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-sm uppercase tracking-[0.3em] opacity-40 mb-4">
            Simple Process
          </p>
          <h2 className="text-4xl tracking-tight">How to Book</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="relative bg-white border border-black/5 rounded-lg p-12 text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-black text-white text-lg mb-6">
                {i + 1}
              </div>
              <h3 className="text-xl font-medium mb-3">{step.title}</h3>
              <p className="text-base leading-relaxed opacity-60">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white border border-black/5 rounded-lg p-10 max-w-4xl mx-auto">
          <h4 className="text-lg font-medium mb-6 text-center">
            Good to Know
          </h4>
          <div className="flex flex-col sm:flex-row sm:divide-x divide-black/10 gap-6 sm:gap-0">
            <div className="flex-1 sm:px-8 text-center">
              <p className="text-base leading-relaxed opacity-60">
                Shoots take place at your preferred location.
              </p>
            </div>
            <div className="flex-1 sm:px-8 text-center">
              <p className="text-base leading-relaxed opacity-60">
                Need a studio? We can recommend trusted spaces — we do not own
                or operate any studios.
              </p>
            </div>
            <div className="flex-1 sm:px-8 text-center">
              <p className="text-base leading-relaxed opacity-60">
                A 20% deposit of the total project cost is required to book and
                is non-refundable.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
