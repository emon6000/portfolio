import useBackgroundLayout from "./useBackgroundLayout";
import { useEffect, useState } from "react";

function searchSteps(values, target, binary) {
  const frames = [];
  let low = 0;
  let high = values.length - 1;
  while (low <= high) {
    const probe = binary ? Math.floor((low + high) / 2) : low;
    const found = values[probe] === target;
    const frame = {
      label: `${binary ? "binary" : "linear"} search · ${found ? "found" : "find"} ${target}`,
      values, low, high, active: [probe],
    };
    frames.push(frame);
    if (found) {
      frames.push(frame, frame);
      break;
    }
    if (binary && values[probe] > target) high = probe - 1;
    else low = probe + 1;
  }
  return frames;
}

function sortSteps(input) {
  const values = [...input];
  const frames = [];
  const record = (action, active) => frames.push({
    label: `bubble sort · ${action}`, values: [...values], active, bars: true,
  });
  for (let end = values.length - 1; end > 0; end--) {
    for (let i = 0; i < end; i++) {
      record("compare", [i, i + 1]);
      if (values[i] > values[i + 1]) {
        [values[i], values[i + 1]] = [values[i + 1], values[i]];
        record("swap", [i, i + 1]);
      }
    }
  }
  record("sorted", []);
  return [...frames, frames.at(-1), frames.at(-1)];
}

function diagramSteps(topic, steps) {
  return steps.map(([action, diagram]) => ({ label: `${topic} · ${action}`, diagram }));
}

const sequences = [
  searchSteps([2, 5, 8, 12, 16, 23, 38], 23, true),
  sortSteps([5, 2, 4, 1, 3]),
  searchSteps([9, 3, 17, 6, 11, 4], 11, false),
  diagramSteps("stack", [
    ["push 4", "top → [4]"],
    ["push 7", "top → [7]\n      [4]"],
    ["push 2", "top → [2]\n      [7]\n      [4]"],
    ["pop 2", "top → [7]\n      [4]"],
    ["pop 7", "top → [4]"],
    ["pop 4", "top → ∅"],
  ]),
  diagramSteps("queue", [
    ["enqueue A", "out ← [A] ← in"],
    ["enqueue B", "out ← [A B] ← in"],
    ["dequeue A", "out ← [B] ← in"],
    ["enqueue C", "out ← [B C] ← in"],
    ["dequeue B", "out ← [C] ← in"],
    ["dequeue C", "out ← [ ] ← in"],
  ]),
  diagramSteps("linked list", [
    ["head", "[A] → B → C → ∅"],
    ["next", " A → [B] → C → ∅"],
    ["next", " A → B → [C] → ∅"],
    ["end", " A → B → C → [∅]"],
  ]),
  diagramSteps("graph", ["A", "B", "C", "D"].map((node, i) => [
    `BFS visit ${node}`, `A ─ B\n│   │\nC ─ D   ${["A", "AB", "ABC", "ABCD"][i]}`,
  ])),
  diagramSteps("BST", [
    ["find 7", "    [8]\n   ╱   ╲\n  5     12\n   ╲\n    7"],
    ["go left", "     8\n   ╱   ╲\n [5]    12\n   ╲\n    7"],
    ["right · found 7", "     8\n   ╱   ╲\n  5     12\n   ╲\n   [7]"],
  ]),
  diagramSteps("hash table", [
    ["insert 8", "8 mod 3 = 2\n[2] → 8"],
    ["insert 5", "5 mod 3 = 2\n[2] → 8 → 5"],
    ["find 5", "[2] → [8] → 5"],
    ["found 5", "[2] → 8 → [5]"],
  ]),
  diagramSteps("min heap", [
    ["insert 2", "    3\n  ╱   ╲\n 6     5\n╱\n2"],
    ["swap 2, 6", "    3\n  ╱   ╲\n 2     5\n╱\n6"],
    ["swap 2, 3", "    2\n  ╱   ╲\n 3     5\n╱\n6"],
  ]),
  diagramSteps("trie", [
    ["find CAT", "      •\n     ╱ ╲\n    C   B\n    A   A\n    T   T"],
    ["prefix C", "      •\n     ╱ ╲\n   [C]  B\n    A   A\n    T   T"],
    ["prefix CA", "      •\n     ╱ ╲\n    C   B\n   [A]  A\n    T   T"],
    ["found CAT", "      •\n     ╱ ╲\n    C   B\n    A   A\n   [T]  T"],
  ]),
  diagramSteps("expression tree", [
    ["3 + 4", "     ×\n   ╱   ╲\n  +     2\n ╱ ╲\n3   4"],
    ["7 × 2", "     ×\n   ╱   ╲\n  7     2"],
    ["result", "    [14]"],
  ]),
];

function AlgorithmLoop({ frames, interval }) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    function sync() {
      window.clearInterval(timer);
      if (!motion.matches && !document.hidden) {
        timer = window.setInterval(() => setTick(t => t + 1), interval);
      }
    }
    sync();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [interval]);
  const frame = frames[tick % frames.length];
  return (
    <div className="algorithm-loop">
      <div>{frame.label}</div>
      {frame.diagram ? <pre>{frame.diagram}</pre> : <div className="algorithm-values">
        {frame.values.map((value, i) => (
          <span key={value} data-active={frame.active.includes(i)}
            data-muted={i < frame.low || i > frame.high}
            style={frame.bars ? { borderTopWidth: value * 3 } : undefined}>
            {value}
          </span>
        ))}
      </div>}
    </div>
  );
}

const bits = Array.from("EMON", letter => letter.charCodeAt(0).toString(2).padStart(8, "0")).join("");
const glyphs = Array.from(bits, (bit, i) => `<text x="1" y="${12 + i * 15}">${bit}</text>`).join("");
const rainTile = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="12" height="540"><g fill="#a09ee9" font-family="monospace" font-size="12">${glyphs}</g></svg>`)}")`;

export default function CodeBackground() {
  const field = useBackgroundLayout();
  return (
    <>
    <div className="binary-rain" aria-hidden="true" style={{ "--rain-tile": rainTile }}>
      {Array.from({ length: 32 }, (_, i) => (
        <i key={i} style={{ left: `${(i + 0.45) * 100 / 32}%`,
          animationDuration: `${11 + i % 7}s`, animationDelay: `-${(i * 7.37) % 13}s` }} />
      ))}
    </div>
    <div ref={field} className="code-background" aria-hidden="true">
      {sequences.map((frames, i) => (
        <div className="algorithm-slot" key={frames[0].label}>
          <AlgorithmLoop frames={frames} interval={1150 + i * 61} />
        </div>
      ))}
    </div>
    </>
  );
}
