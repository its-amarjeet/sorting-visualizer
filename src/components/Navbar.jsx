// ORIGINAL Navbar — only change: prop name stays setActiveSection (same as original)
export default function Navbar({ activeSection, setActiveSection }) {
  const links = [
    { id: "visualizer",     label: "Visualizer" },
    { id: "algorithm-info", label: "Algorithm Info" },
    { id: "features",       label: "Features" },
    { id: "tutorial",       label: "Tutorial" },
  ];

  return (
    <nav className="bg-[#13132b] border-b border-[#2a2a4a] px-8 py-4 flex items-center justify-between sticky top-0 z-50">
      <div className="text-white font-bold text-xl tracking-wide">
        AlgoViz <span className="text-blue-400">✦</span>
      </div>
      <div className="flex gap-8">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => setActiveSection(link.id)}
            className={`text-sm font-medium transition-colors duration-200 ${
              activeSection === link.id
                ? "text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
