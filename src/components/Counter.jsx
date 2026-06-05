import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-white border rounded-xl p-6 flex items-center justify-between">
      <p className="text-lg font-medium">{count}</p>

      <div className="flex gap-2">
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-black text-white rounded-md"
        >
          +
        </button>

        <button
          onClick={() => setCount(0)}
          className="px-3 py-1 bg-red-500 text-white rounded-md"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
