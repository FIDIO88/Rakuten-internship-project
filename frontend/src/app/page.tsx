"use client";
import { useState } from "react";
import { Switch } from "@chakra-ui/react";

async function fetchTest() {
  const url = new URL("/api/v1", window.location.origin);
  const res = await fetch(url.toString());
  const json = await res.json();
  console.log(json);
}

export default function Home() {
  const [count, setCount] = useState<number>(0);

  return (
    <main>
      <div>
        <h1>count: {count}</h1>
        <button
          onClick={() => {
            setCount((prevCount) => prevCount + 1);
          }}
        >
          increment
        </button>
        <button
          onClick={() => {
            fetchTest();
          }}
        >
          Fetch Test
        </button>
      </div>
      <div>
        <Switch.Root>
          <Switch.HiddenInput />
          <Switch.Control bg={"gray.200"} _checked={{ bg: "rakuten.500" }} />
          <Switch.Label>Activate Chakra</Switch.Label>
        </Switch.Root>
      </div>
    </main>
  );
}
