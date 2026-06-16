const features = [
  {
    icon: "⚡",
    iconBg: "bg-blue-900",
    title: "Real-time Visualization",
    desc: "Watch sorting algorithms in action with smooth animations and color-coded states.",
  },
  {
    icon: "🎛",
    iconBg: "bg-purple-900",
    title: "Customizable Input",
    desc: "Adjust array size and speed to understand how algorithms perform under different conditions.",
  },
  {
    icon: "📊",
    iconBg: "bg-green-900",
    title: "Performance Metrics",
    desc: "Track sorting time and comparisons in real-time for algorithm comparison.",
  },
  {
    icon: "📋",
    iconBg: "bg-orange-900",
    title: "Multiple Algorithms",
    desc: "Choose from various sorting algorithms including Merge, Quick, Heap, and Bubble Sort.",
  },
  {
    icon: "👁",
    iconBg: "bg-yellow-900",
    title: "Step-by-Step View",
    desc: "Understand each step of the sorting process with detailed visual feedback.",
  },
  {
    icon: "▶",
    iconBg: "bg-gray-700",
    title: "Interactive Controls",
    desc: "Pause, resume, and reset the visualization at any point during the sorting process.",
  },
];

export default function Features() {
  return (
    <div className="bg-[#0f0f1a] min-h-screen py-16 px-6 border-t border-[#1e1e38]">
      <h2 className="text-3xl font-bold text-white text-center mb-8">Key Features</h2>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <div key={i} className="bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl p-5">
            <div className={`${f.iconBg} w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3`}>
              {f.icon}
            </div>
            <h3 className="text-white font-semibold text-base mb-2">{f.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
