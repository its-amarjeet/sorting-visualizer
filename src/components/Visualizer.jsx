import { useState, useEffect, useRef, useCallback } from "react";
import {
  bubbleSort, selectionSort, insertionSort,
  mergeSort, quickSort, heapSort,
} from "../algorithms/sortingAlgorithms";

const ALGORITHMS = [
  { key: "merge",     label: "Merge Sort",     color: "bg-purple-600 hover:bg-purple-500" },
  { key: "quick",     label: "Quick Sort",     color: "bg-green-600 hover:bg-green-500" },
  { key: "insertion", label: "Insertion Sort", color: "bg-yellow-500 hover:bg-yellow-400" },
  { key: "bubble",    label: "Bubble Sort",    color: "bg-red-600 hover:bg-red-500" },
  { key: "selection", label: "Selection Sort", color: "bg-blue-600 hover:bg-blue-500" },
  { key: "heap",      label: "Heap Sort",      color: "bg-teal-600 hover:bg-teal-500" },
];

function generateRandomArray(size) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
}

function getBarColor(i, comparing, swapping, sorted, pivot) {
  if (sorted.includes(i)) return "#22c55e";
  if (swapping.includes(i)) return "#ef4444";
  if (i === pivot) return "#a855f7";
  if (comparing.includes(i)) return "#f59e0b";
  return "#3b82f6";
}

export default function Visualizer() {
  const [arraySize, setArraySize] = useState(40);
  const [speed, setSpeed] = useState(60);
  const [array, setArray] = useState(() => generateRandomArray(40));
  const [comparing, setComparing] = useState([]);
  const [swapping, setSwapping] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [pivot, setPivot] = useState(-1);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [activeAlgo, setActiveAlgo] = useState(null);
  const [isSorting, setIsSorting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const framesRef = useRef([]);
  const frameIdxRef = useRef(0);
  const timerRef = useRef(null);
  const pausedRef = useRef(false);

  const getDelay = useCallback(() => {
    return Math.max(5, Math.round(300 * (1 - speed / 100) + 5));
  }, [speed]);

  const stopSort = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsSorting(false);
    setIsPaused(false);
    pausedRef.current = false;
  }, []);

  const runFrames = useCallback(() => {
    if (pausedRef.current) return;
    const frames = framesRef.current;
    const idx = frameIdxRef.current;
    if (idx >= frames.length) {
      setIsSorting(false);
      setIsPaused(false);
      return;
    }
    const f = frames[idx];
    frameIdxRef.current = idx + 1;
    setArray(f.array);
    setComparing(f.comparing);
    setSwapping(f.swapping);
    setSorted(f.sorted);
    setPivot(f.pivot);
    setComparisons(f.comparisons);
    setSwaps(f.swaps);
    timerRef.current = setTimeout(runFrames, getDelay());
  }, [getDelay]);

  const startSort = useCallback((algoKey) => {
    stopSort();
    setComparisons(0);
    setSwaps(0);
    setSorted([]);
    setComparing([]);
    setSwapping([]);
    setPivot(-1);
    setActiveAlgo(algoKey);

    const sorters = {
      bubble: bubbleSort, selection: selectionSort, insertion: insertionSort,
      merge: mergeSort, quick: quickSort, heap: heapSort,
    };

    const frames = sorters[algoKey](array);
    framesRef.current = frames;
    frameIdxRef.current = 0;
    pausedRef.current = false;
    setIsSorting(true);
    setIsPaused(false);
    timerRef.current = setTimeout(runFrames, getDelay());
  }, [array, stopSort, runFrames, getDelay]);

  const togglePause = useCallback(() => {
    if (!isSorting) return;
    if (isPaused) {
      pausedRef.current = false;
      setIsPaused(false);
      runFrames();
    } else {
      pausedRef.current = true;
      setIsPaused(true);
      if (timerRef.current) clearTimeout(timerRef.current);
    }
  }, [isSorting, isPaused, runFrames]);

  const handleGenerate = useCallback(() => {
    stopSort();
    const a = generateRandomArray(arraySize);
    setArray(a);
    setComparing([]); setSwapping([]); setSorted([]); setPivot(-1);
    setComparisons(0); setSwaps(0); setActiveAlgo(null);
  }, [arraySize, stopSort]);

  const handleSizeChange = useCallback((val) => {
    setArraySize(val);
    stopSort();
    const a = generateRandomArray(val);
    setArray(a);
    setComparing([]); setSwapping([]); setSorted([]); setPivot(-1);
    setComparisons(0); setSwaps(0); setActiveAlgo(null);
  }, [stopSort]);

  useEffect(() => () => stopSort(), [stopSort]);

  const maxVal = Math.max(...array);

  return (
    <div className="bg-[#0f0f1a] min-h-screen">
      {/* Hero */}
      <div className="text-center pt-12 pb-6 px-4">
        <h1 className="text-5xl font-bold text-white">
          Sorting Algorithm <span className="text-blue-400">Visualizer</span>
        </h1>
        <p className="text-gray-400 mt-3 max-w-lg mx-auto text-base leading-relaxed">
          Watch sorting algorithms come to life through interactive visualizations.
          Understanding algorithms has never been more intuitive and engaging.
        </p>
        <div className="flex gap-3 justify-center mt-5">
          <button
            onClick={() => document.getElementById("viz-bars").scrollIntoView({ behavior: "smooth" })}
            className="bg-blue-500 hover:bg-blue-400 text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-colors"
          >
            Start Visualizing
          </button>
          <button className="border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-colors">
            Learn More
          </button>
        </div>
        <div className="flex gap-2 justify-center mt-4 flex-wrap">
          {ALGORITHMS.map((a) => (
            <span key={a.key} className="border border-gray-700 text-gray-400 text-xs px-3 py-1 rounded-full">
              {a.label}
            </span>
          ))}
        </div>
      </div>

      {/* Bars */}
      <div id="viz-bars" className="px-6 pt-2">
        <div
          className="flex items-end gap-0.5 bg-[#0f0f1a] rounded-lg"
          style={{ height: "280px" }}
        >
          {array.map((val, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm transition-all duration-75"
              style={{
                height: `${(val / maxVal) * 100}%`,
                backgroundColor: getBarColor(i, comparing, swapping, sorted, pivot),
                minWidth: "2px",
              }}
            />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-4 py-5 px-4">
        {/* Algorithm buttons */}
        <div className="flex flex-wrap gap-2 justify-center">
          <button
            onClick={handleGenerate}
            disabled={isSorting}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Generate New Array
          </button>
          {ALGORITHMS.map((algo) => (
            <button
              key={algo.key}
              onClick={() => startSort(algo.key)}
              disabled={isSorting}
              className={`${algo.color} disabled:opacity-40 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium transition-all`}
            >
              {algo.label}
            </button>
          ))}
        </div>

        {/* Sliders + Pause */}
        <div className="flex flex-wrap gap-6 items-center justify-center">
          <div className="flex items-center gap-2">
            <label className="text-gray-400 text-sm">Array Size:</label>
            <input
              type="range" min="10" max="80" step="1"
              value={arraySize}
              onChange={(e) => handleSizeChange(Number(e.target.value))}
              disabled={isSorting}
              className="w-28 accent-blue-500"
            />
            <span className="text-white text-sm w-6">{arraySize}</span>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-gray-400 text-sm">Speed:</label>
            <input
              type="range" min="1" max="100" step="1"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-28 accent-blue-500"
            />
            <span className="text-white text-sm w-8">{speed}%</span>
          </div>
          {isSorting && (
            <button
              onClick={togglePause}
              className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-1.5 rounded-lg text-sm transition-colors"
            >
              {isPaused ? "Resume" : "Pause"}
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="flex gap-8">
          <div className="text-center">
            <span className="block text-gray-500 text-xs uppercase tracking-widest">Comparisons</span>
            <span className="text-white text-xl font-semibold">{comparisons}</span>
          </div>
          <div className="text-center">
            <span className="block text-gray-500 text-xs uppercase tracking-widest">Swaps</span>
            <span className="text-white text-xl font-semibold">{swaps}</span>
          </div>
          <div className="text-center">
            <span className="block text-gray-500 text-xs uppercase tracking-widest">Algorithm</span>
            <span className="text-white text-xl font-semibold">
              {activeAlgo ? ALGORITHMS.find((a) => a.key === activeAlgo)?.label : "—"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
