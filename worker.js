const { parentPort } = require("worker_threads");

const { performance } = require(`perf_hooks`);

parentPort.on("message", (data) => {
  const { min, max } = data;

  let count = 0;
  let evenNum = 0;

  const start = performance.now();

  for (let i = min; i <= max; i++) {
    if (i % 2 == 0){
        evenNum+=1;
    }
    count+=i;
  }
  const end = performance.now();

  const duration = (end - start);
  parentPort.postMessage({evenNum, count, duration});
});

/*
console.log(evenNum + " even numbers I found nigger between " + minStr + " and " + maxStr);
console.log("Total sum: " + count);

const end = performance.now();
console.log("other process");
*/