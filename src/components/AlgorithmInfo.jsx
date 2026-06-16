const algorithms = [
  {
    key: "merge",
    name: "Merge Sort",
    color: "text-purple-400",
    desc: "A divide-and-conquer algorithm that recursively breaks down a problem into smaller, more manageable subproblems until they become simple enough to solve directly.",
    best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)",
  },
  {
    key: "quick",
    name: "Quick Sort",
    color: "text-green-400",
    desc: "Uses a divide-and-conquer strategy to sort the array. It works by selecting a 'pivot' element and partitioning the array around it.",
    best: "O(n log n)", avg: "O(n log n)", worst: "O(n²)", space: "O(log n)",
  },
  {
    key: "insertion",
    name: "Insertion Sort",
    color: "text-yellow-400",
    desc: "A simple comparison-based sorting algorithm that builds the final sorted array one element at a time by repeatedly picking the next element and placing it in its correct position in the sorted portion of the array.",
    best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)",
  },
  {
    key: "bubble",
    name: "Bubble Sort",
    color: "text-red-400",
    desc: "A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
    best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)",
  },
  {
    key: "selection",
    name: "Selection Sort",
    color: "text-blue-400",
    desc: "Divides the array into a sorted and unsorted region, repeatedly selecting the minimum element from the unsorted region and placing it at the end of the sorted region.",
    best: "O(n²)", avg: "O(n²)", worst: "O(n²)", space: "O(1)",
  },
  {
    key: "heap",
    name: "Heap Sort",
    color: "text-teal-400",
    desc: "Converts the array into a max-heap data structure, then repeatedly extracts the maximum element to build a sorted array in-place from right to left.",
    best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(1)",
  },
];

export default function AlgorithmInfo() {
  return (
    <div className="bg-[#0f0f1a] min-h-screen py-16 px-6 border-t border-[#1e1e38]">
      <h2 className="text-3xl font-bold text-white text-center mb-8">
        Understanding Sorting Algorithms
      </h2>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        {algorithms.map((algo) => (
          <div
            key={algo.key}
            className="bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl p-5"
          >
            <h3 className={`text-base font-semibold mb-2 ${algo.color}`}>
              {algo.name}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">{algo.desc}</p>
            <div className="text-sm">
              <p className="text-gray-300 font-medium mb-1">Time Complexity:</p>
              <ul className="text-gray-400 space-y-0.5 text-xs">
                <li>• Best: {algo.best}</li>
                <li>• Average: {algo.avg}</li>
                <li>• Worst: {algo.worst}</li>
              </ul>
              <p className="text-gray-500 text-xs mt-2">Space Complexity: {algo.space}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <button className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-3 rounded-lg font-medium transition-colors">
          Compare All Algorithms
        </button>
      </div>
    </div>
  );
}
