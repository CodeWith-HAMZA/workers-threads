const { parentPort, workerData } = require('node:worker_threads');

const { limit } = workerData;
let sum = 0;

// Heavy computation
for (let i = 0; i < limit; i++) {
  sum += i;
}

parentPort.postMessage(sum);
