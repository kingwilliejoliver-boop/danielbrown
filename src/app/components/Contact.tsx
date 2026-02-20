import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
    <section id="contact" className="py-28 px-6 bg-neutral-50">
      <div className="max-w-6xl mx-auto">
        {/* How to Book */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] opacity-40 mb-4">
            Simple Process
          </p>
          <h2 className="text-4xl tracking-tight">How to Book</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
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

        <div className="mb-24 bg-white border border-black/5 rounded-lg p-10 max-w-4xl mx-auto">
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

        {/* Get In Touch */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Get In Touch</h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">
            Ready to capture your special moments? Contact us to discuss your
            photography needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 mt-1" />
                <div>
                  <p className="opacity-70 text-sm mb-1">Email</p>
                  <p>shotbydbrown@yahoo.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 mt-1" />
                <div>
                  <p className="opacity-70 text-sm mb-1">Phone</p>
                  <p>303-848-1179</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 mt-1" />
                <div>
                  <p className="opacity-70 text-sm mb-1">Location</p>
                  <p>Denver, Colorado & surrounding areas (up to 40 mi)</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block mb-2 text-sm opacity-70">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-black/20 focus:outline-none focus:border-black transition-colors bg-white"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm opacity-70"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-black/20 focus:outline-none focus:border-black transition-colors bg-white"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block mb-2 text-sm opacity-70"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-black/20 focus:outline-none focus:border-black transition-colors resize-none bg-white"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-black text-white hover:bg-black/80 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
