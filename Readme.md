# 🧵 Node.js Worker Threads Example

This project demonstrates how to use **Worker Threads** in Node.js for handling **CPU-intensive tasks** without blocking the main thread.

It includes:
- Comparison between main thread and worker thread execution time.
- Multi-threaded computation using multiple workers.
- Code examples with timing benchmarks.

---

## 📚 What Are Worker Threads?

Node.js runs JavaScript in a **single thread** by default (the event loop).  
This means CPU-heavy tasks can **block** the main thread and make apps slow or unresponsive.

**Worker Threads** allow you to run JavaScript in **parallel threads**, each with:
- Its own event loop
- Its own memory
- Its own Node.js runtime

They help you offload CPU-heavy tasks to background threads — keeping the main event loop free.

---

## ⚙️ 1. Single Worker Example

### **main.js**
```js
const { Worker } = require('node:worker_threads');
const { performance } = require('node:perf_hooks');

// ---- Run heavy computation on main thread ----
const startMain = performance.now();

let sum = 0;
for (let i = 0; i < 1e9; i++) sum += i;

const endMain = performance.now();
console.log(`Main thread result: ${sum}`);
console.log(`Main thread time: ${(endMain - startMain).toFixed(2)} ms`);

// ---- Now run the same computation in a worker ----
const workerStart = performance.now();

const worker = new Worker('./worker.js', {
  workerData: { limit: 1e9 }
});

worker.on('message', (result) => {
  const workerEnd = performance.now();
  console.log(`Worker thread result: ${result}`);
  console.log(`Worker thread time: ${(workerEnd - workerStart).toFixed(2)} ms`);
});

worker.on('error', (err) => console.error('Worker error:', err));
worker.on('exit', (code) => {
  if (code !== 0) console.error(`Worker stopped with exit code ${code}`);
});
