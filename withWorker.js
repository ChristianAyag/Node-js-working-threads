/*const { Worker } = require("worker_threads");
 
console.log("[Main] Starting app (with worker)");
 
const worker = new Worker("./worker.js");
 
worker.postMessage(3_000_000_000); // same heavy task
 
worker.on("message", (result) => {
  console.log(`[Main] ✅ Worker finished. Result: ${result}`);
});
 
worker.on("error", (err) => {
  console.error("[Main] ❌ Worker error:", err);
});
 
 
console.log("other process");*/

const { Worker } = require("worker_threads");

const [, , minStr, maxStr] = process.argv;
const min = Number(minStr);
const max = Number(maxStr);

const worker = new Worker("./worker.js");

worker.postMessage({min,max});

worker.on("message", (result) => {
  console.log(`${result.evenNum} even numbers I found ${min} to ${max}`);
  console.log(`The total sum is: ${result.count}`);
  console.log(`The total time is: ${result.duration} ms`);
});

console.log("other process");
