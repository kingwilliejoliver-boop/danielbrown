import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/d8b77b837c7425ff79fa66d8e9091f3d.jpg"
          alt="Professional photographer"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative z-10 text-center max-w-3xl px-6 text-white">
        <h1 className="text-3xl md:text-4xl mb-4 tracking-tight">
          Capturing Your
          <br />
          Precious Moments
        </h1>
        <p className="text-sm md:text-base opacity-80 max-w-2xl mx-auto mb-6">
          Professional photography services for weddings, portraits, events, and
          more. Creating timeless memories with artistic vision.
        </p>
        <button
          onClick={() =>
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="px-6 py-3 border-2 border-white hover:bg-white hover:text-black transition-all duration-300 text-sm"
        >
          Get In Touch
        </button>
      </div>
    </section>
  );
}
