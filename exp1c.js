console.log('1. Start (main script)');

setTimeout(() => {
  console.log('5. setTimeout callback');
}, 0);

setImmediate(() => {
  console.log('6. setImmediate callback');
});

process.nextTick(() => {
  console.log('3. process.nextTick callback');
});

Promise.resolve().then(() => {
  console.log('4. Promise microtask');
});

console.log('2. End (main script)');