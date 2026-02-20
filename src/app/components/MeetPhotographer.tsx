export function MeetPhotographer() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="w-64 h-64 flex-shrink-0 rounded-full overflow-hidden">
          <img
            src="/ChatGPT Image Feb 20, 2026, 09_50_09 AM.png"
            alt="Daniel Brown"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="text-center md:text-left">
          <p className="text-sm uppercase tracking-[0.3em] opacity-40 mb-3">
            Behind the Lens
          </p>
          <h2 className="text-3xl tracking-tight mb-4">
            Meet Your Photographer
          </h2>
          <p className="text-base leading-relaxed opacity-60 max-w-lg">
            Hi, I'm Daniel Brown — a passionate photographer dedicated to
            capturing authentic moments and telling your story through my lens.
            Every session is a collaboration, and I'm here to make the
            experience as natural and enjoyable as possible.
          </p>
        </div>
      </div>
    </section>
  );
}
