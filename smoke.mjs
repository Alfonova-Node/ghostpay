// Smoke test v2 — sesuai SDK 2.0.1 exports
import {
  createUserKeyringFromIkm,
  getPayAddressFromKeyring,
  isValidPayAddress,
  initSdk,
  findTokenBySymbol,
} from "@anomaorg/anoma-app-sdk";

// 1) keyring deterministik dari IKM
const ikm = new TextEncoder().encode("ghostpay-agent-seed-demo");
const keyring = createUserKeyringFromIkm(ikm);
console.log("keyring ok =", !!keyring.authorityKeyPair.privateKey);

// 2) pay address
const payAddress = getPayAddressFromKeyring(keyring);
console.log("payAddress.len =", payAddress.length, "valid =", isValidPayAddress(payAddress));
console.log("payAddress =", payAddress);

// 3) initSdk — kemungkinan muat config chain
try {
  const sdk = await initSdk();
  console.log("initSdk ok, keys:", Object.keys(sdk).slice(0, 30).join(","));
} catch (e) {
  console.log("initSdk err:", e.message);
}

// 4) token registry
try {
  console.log("USDC token =", JSON.stringify(findTokenBySymbol("USDC")));
} catch (e) {
  console.log("findTokenBySymbol err:", e.message);
}
