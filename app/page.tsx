"use client";

import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [buttonHover, setButtonHover] = useState("");
  const [pHover, setPHover] = useState("");

  const handleHover = () => {
    setButtonHover("scale-2");
    setPHover("opacity-100");
  };

  const handleExit = () => {
    setButtonHover("");
    setPHover("");
  };

  return (
    <main>
      <h1 className="text-9xl text-blue-700">Will you be my Valentine?</h1>
      <div className="flex place-content-around pt-8">
        <Link href="/yes">
          <button className="bg-neutral-300 text-violet-800 w-60 p-8 rounded-3xl text-3xl hover:scale-[105%]">
            Yes, of course
          </button>
        </Link>
        <div onMouseEnter={handleHover} onMouseLeave={handleExit}>
          <button
            className={`bg-neutral-300 text-violet-800 w-60 p-8 rounded-3xl text-3xl ${buttonHover}`}
          >
            Ew, No
          </button>
          <p className={`opacity-0 text-red-500 justify-self-center ${pHover}`}>
            you don't mean it
          </p>
        </div>
      </div>
    </main>
  );
}
