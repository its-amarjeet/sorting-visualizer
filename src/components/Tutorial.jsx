const steps = [
  {
    num: 1,
    title: "Generate Array",
    desc: 'Click "Generate New Array" to create a random array of elements. Use the size slider to adjust the number of elements.',
  },
  {
    num: 2,
    title: "Choose Algorithm",
    desc: "Select one of the available sorting algorithms: Merge Sort, Quick Sort, Heap Sort, or Bubble Sort.",
  },
  {
    num: 3,
    title: "Adjust Settings",
    desc: "Use the speed slider to control the visualization speed. Faster speeds are great for large datasets, slower for learning.",
  },
];

const colorGuide = [
  { color: "#3b82f6", label: "Default unsorted elements" },
  { color: "#22c55e", label: "Sorted elements" },
  { color: "#f59e0b", label: "Elements being compared" },
  { color: "#ef4444", label: "Elements being swapped" },
];

const proTips = [
  "Start with smaller arrays to understand the sorting process",
  "Use slower speeds initially to observe the algorithm's behavior",
  "Compare different algorithms with same array size",
  "Watch for patterns in how each algorithm approaches sorting",
];

export default function Tutorial({ onStart }) {
  return (
    <div className="bg-[#0f0f1a] min-h-screen py-16 px-6 border-t border-[#1e1e38]">
      <h2 className="text-3xl font-bold text-white text-center mb-8">
        How to Use the Visualizer
      </h2>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Steps */}
        <div className="space-y-3">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl p-4 flex gap-3 items-start"
            >
              <div className="bg-blue-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                {step.num}
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Color guide + tips */}
        <div className="space-y-4">
          <div className="bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl p-5">
            <h3 className="text-white font-semibold text-sm mb-3">Color Guide</h3>
            {colorGuide.map((c, i) => (
              <div key={i} className="flex items-center gap-3 mb-2">
                <div
                  className="w-5 h-5 rounded"
                  style={{ backgroundColor: c.color }}
                />
                <span className="text-gray-400 text-sm">{c.label}</span>
              </div>
            ))}
          </div>

          <div className="bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl p-5">
            <h3 className="text-white font-semibold text-sm mb-3">Pro Tips</h3>
            <ul className="space-y-1.5">
              {proTips.map((tip, i) => (
                <li key={i} className="text-gray-400 text-sm flex gap-2">
                  <span className="text-blue-400">•</span>
                  {tip}
                </li>
              ))}
            </ul>
            <button
              onClick={onStart}
              className="w-full mt-4 bg-blue-500 hover:bg-blue-400 text-white py-2.5 rounded-lg font-medium text-sm transition-colors"
            >
              Watch Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
