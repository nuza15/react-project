import { useState, useEffect, useMemo } from "react";
import Counter from "../components/Counter";
import useWindowWidth from "../hooks/useWindowWidth";

export default function Home() {
  const [value, setValue] = useState(0);
  const width = useWindowWidth();

  useEffect(() => {}, []);

  const result = useMemo(() => value * 1000, [value]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Home</h1>
        <p className="text-gray-500">Width: {width}px</p>
      </div>

      <Counter />

      <div className="bg-white border rounded-xl p-6 space-y-3">
        <button
          onClick={() => setValue(value + 1)}
          className="px-4 py-2 bg-black text-white rounded-md"
        >
          Increase
        </button>
        <p>Value: {value}</p>
        <p>Result: {result}</p>
      </div>
    </div>
  );
}
