import { Link } from "react-router";

export function Navigation() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="border-b border-black/10">
      <div className="max-w-6xl mx-auto px-6 py-2 flex items-center justify-between">
        <Link to="/">
          <img
            src="/Daniel Brown Logo.png"
            alt="Daniel Brown"
            className="h-40 w-auto"
          />
        </Link>
        <div className="flex gap-8">
          <button
            onClick={() => scrollToSection("services")}
            className="hover:opacity-60 transition-opacity"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="hover:opacity-60 transition-opacity"
          >
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
}
