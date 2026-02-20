import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Camera, Heart, Users, Sparkles } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "Wedding Photography",
      description:
        "Capturing the magic of your special day with elegant, timeless photographs that tell your unique love story.",
      image: "/c91c2ef5b38baad687078d56856c5f54.jpg",
      icon: Heart,
    },
    {
      title: "Brand & Commercial",
      description:
        "Elevate your brand with striking visuals. From lookbooks to product launches, we help bring your brand's story to life.",
      image: "/9e60d7fc467ceb6f8f037abe90903e72.jpg",
      icon: Camera,
    },
    {
      title: "Event Photography",
      description:
        "From corporate events to celebrations, we document every important moment with precision and creativity.",
      image: "/977959ac74db6929cb8065fc6cc8e30d.jpg",
      icon: Users,
    },
    {
      title: "Custom Projects",
      description:
        "Unique photography services tailored to your specific needs. Let's bring your creative vision to life.",
      image:
        "https://images.unsplash.com/photo-1696273338595-178a113ead5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwaG90b2dyYXBoZXIlMjBjYW1lcmF8ZW58MXx8fHwxNzcxNTA4ODIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      icon: Sparkles,
    },
  ];

  return (
    <section id="services" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Our Services</h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">
            We offer a comprehensive range of photography services to meet all
            your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group cursor-pointer"
              >
                <div className="mb-6 overflow-hidden aspect-[4/3]">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl mb-3">{service.title}</h3>
                    <p className="opacity-70 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
