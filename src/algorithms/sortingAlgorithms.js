// Each function returns an array of animation frames
// Frame: { array, comparing: [], swapping: [], sorted: [], pivot: -1, comparisons, swaps }

function frame(arr, comparing = [], swapping = [], sorted = [], pivot = -1, comparisons = 0, swaps = 0) {
  return { array: [...arr], comparing, swapping, sorted, pivot, comparisons, swaps };
}

export function bubbleSort(arr) {
  const a = [...arr];
  const frames = [];
  const n = a.length;
  const sorted = [];
  let c = 0, s = 0;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      c++;
      frames.push(frame(a, [j, j + 1], [], [...sorted], -1, c, s));
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        s++;
        frames.push(frame(a, [], [j, j + 1], [...sorted], -1, c, s));
      }
    }
    sorted.unshift(n - 1 - i);
    frames.push(frame(a, [], [], [...sorted], -1, c, s));
  }
  sorted.unshift(0);
  frames.push(frame(a, [], [], [...sorted], -1, c, s));
  return frames;
}

export function selectionSort(arr) {
  const a = [...arr];
  const frames = [];
  const n = a.length;
  const sorted = [];
  let c = 0, s = 0;

  for (let i = 0; i < n; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      c++;
      frames.push(frame(a, [minIdx, j], [], [...sorted], -1, c, s));
      if (a[j] < a[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      s++;
      frames.push(frame(a, [], [i, minIdx], [...sorted], -1, c, s));
    }
    sorted.push(i);
    frames.push(frame(a, [], [], [...sorted], -1, c, s));
  }
  return frames;
}

export function insertionSort(arr) {
  const a = [...arr];
  const frames = [];
  const n = a.length;
  let c = 0, s = 0;

  for (let i = 1; i < n; i++) {
    let k = i;
    while (k > 0) {
      c++;
      frames.push(frame(a, [k, k - 1], [], [], -1, c, s));
      if (a[k] < a[k - 1]) {
        [a[k], a[k - 1]] = [a[k - 1], a[k]];
        s++;
        frames.push(frame(a, [], [k, k - 1], [], -1, c, s));
        k--;
      } else break;
    }
  }
  const allSorted = Array.from({ length: n }, (_, i) => i);
  frames.push(frame(a, [], [], allSorted, -1, c, s));
  return frames;
}

export function mergeSort(arr) {
  const a = [...arr];
  const frames = [];
  let c = 0, s = 0;

  function merge(left, right, start) {
    const result = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
      c++;
      frames.push(frame(a, [start + i, start + left.length + j], [], [], -1, c, s));
      if (left[i] <= right[j]) result.push(left[i++]);
      else { result.push(right[j++]); s++; }
    }
    return [...result, ...left.slice(i), ...right.slice(j)];
  }

  function sort(arr2, start) {
    if (arr2.length <= 1) return arr2;
    const mid = Math.floor(arr2.length / 2);
    const left = sort(arr2.slice(0, mid), start);
    const right = sort(arr2.slice(mid), start + mid);
    const merged = merge(left, right, start);
    for (let i = 0; i < merged.length; i++) {
      a[start + i] = merged[i];
    }
    const sortedRange = Array.from({ length: merged.length }, (_, i) => start + i);
    frames.push(frame(a, [], sortedRange, [], -1, c, s));
    return merged;
  }

  sort(a, 0);
  const allSorted = Array.from({ length: a.length }, (_, i) => i);
  frames.push(frame(a, [], [], allSorted, -1, c, s));
  return frames;
}

export function quickSort(arr) {
  const a = [...arr];
  const frames = [];
  let c = 0, s = 0;

  function partition(low, high) {
    const pivot = a[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      c++;
      frames.push(frame(a, [j], [], [], high, c, s));
      if (a[j] < pivot) {
        i++;
        [a[i], a[j]] = [a[j], a[i]];
        s++;
        frames.push(frame(a, [], [i, j], [], high, c, s));
      }
    }
    [a[i + 1], a[high]] = [a[high], a[i + 1]];
    s++;
    frames.push(frame(a, [], [i + 1, high], [], -1, c, s));
    return i + 1;
  }

  function sort(low, high) {
    if (low >= high) return;
    const pi = partition(low, high);
    sort(low, pi - 1);
    sort(pi + 1, high);
  }

  sort(0, a.length - 1);
  const allSorted = Array.from({ length: a.length }, (_, i) => i);
  frames.push(frame(a, [], [], allSorted, -1, c, s));
  return frames;
}

export function heapSort(arr) {
  const a = [...arr];
  const frames = [];
  const n = a.length;
  let c = 0, s = 0;
  const sorted = [];

  function heapify(size, root) {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;
    c++;
    frames.push(frame(a, [root, left < size ? left : root], [], [...sorted], -1, c, s));
    if (left < size && a[left] > a[largest]) largest = left;
    if (right < size && a[right] > a[largest]) largest = right;
    if (largest !== root) {
      [a[root], a[largest]] = [a[largest], a[root]];
      s++;
      frames.push(frame(a, [], [root, largest], [...sorted], -1, c, s));
      heapify(size, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);

  for (let i = n - 1; i > 0; i--) {
    [a[0], a[i]] = [a[i], a[0]];
    s++;
    sorted.push(i);
    frames.push(frame(a, [], [0, i], [...sorted], -1, c, s));
    heapify(i, 0);
  }
  sorted.push(0);
  frames.push(frame(a, [], [], [...sorted], -1, c, s));
  return frames;
}
