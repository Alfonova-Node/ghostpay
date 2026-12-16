// ghostpay-core: shielded payment layer untuk AI agents (AnomaPay v2 protocol)
// BNB Smart Chain mainnet — USDC 18 decimals
import "./patch_fetch.mjs";
import {
  createUserKeyringFromIkm,
  createUserKeyring,
  getPayAddressFromKeyring,
  isValidPayAddress,
  TransferBuilder,
} from "@anomaorg/anoma-app-sdk";

export const BSC = {
  chainId: 56,
  network: "bsc",
  transferLogicVK: "bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3",
  protocolAdapter: "0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b",
  forwarder: "0x4902fdf89caa9f5957892367fe6ef2fa65daa607",
  genericCallForwarder: "0xd6809e7fee86a353986ddda268d081559b722bcc",
  usdc: "0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",
  usdcDecimals: 18,
};

export const PAY_BACKEND = "https://pay.v2.prod.heliax.app";
export const INDEXER = "https://galileo.v2.prod.heliax.app";

const hex0x = (u8) => "0x" + Buffer.from(u8).toString("hex");

let builderPromise = null;
function getBuilder() {
  if (!builderPromise) builderPromise = TransferBuilder.init(BSC.transferLogicVK);
  return builderPromise;
}

/** Buat agent identity — keyring deterministik dari secret (string/bytes). */
export async function createAgent(secret) {
  const ikm = typeof secret === "string"
    ? new TextEncoder().encode(secret)
    : secret;
  const keyring = createUserKeyringFromIkm(ikm);
  await getBuilder(); // warm WASM
  return {
    keyring,
    payAddress: getPayAddressFromKeyring(keyring),
  };
}

/** Daftarkan discovery key ke indexer — WAJIB sebelum baca balance. */
export async function registerAgent(agent) {
  const r = await fetch(`${INDEXER}/add_key`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      public_key: hex0x(agent.keyring.discoveryKeyPair.publicKey),
      secret_key: hex0x(agent.keyring.discoveryKeyPair.privateKey),
    }),
  });
  if (!r.ok) throw new Error(`add_key failed: ${r.status}`);
  return true;
}

/** Fetch encrypted resource blobs milik agent (perlu decrypt → next step). */
export async function fetchEncryptedResources(agent) {
  const r = await fetch(`${INDEXER}/tags`, {
    headers: { "x-discovery-key": hex0x(agent.keyring.discoveryKeyPair.privateKey) },
  });
  if (!r.ok) throw new Error(`tags failed: ${r.status}`);
  return (await r.json()).resources ?? [];
}

/** Balance EVM wallet (transparent) via backend. */
export async function evmBalance(address) {
  const r = await fetch(`${PAY_BACKEND}/tokens/${BSC.network}/${address}/balances`);
  if (!r.ok) throw new Error(`balances failed: ${r.status}`);
  return r.json();
}

export { isValidPayAddress };
