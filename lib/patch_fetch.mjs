// Node patch: fetch() untuk file:// — dipakai loader WASM arm-bindings
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const realFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = typeof input === "string" ? input : input?.url ?? String(input);
  if (url.startsWith("file://")) {
    const data = readFileSync(fileURLToPath(url));
    return new Response(data, { status: 200 });
  }
  return realFetch(input, init);
};
