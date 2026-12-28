const EventEmitter = require('events');
const readline = require('readline');

class MyEmitter extends EventEmitter {}
const emitter = new MyEmitter();

// Event listeners
emitter.on('greet', () => {
  console.log('Hello! Welcome to Node.js events.');
});

emitter.on('exit', () => {
  console.log('Goodbye! Program band ho raha hai.');
  process.exit(0);
});

// User se input lena
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Type "greet" ya "exit": ', (answer) => {
  if (answer === 'greet') {
    emitter.emit('greet');
  } else if (answer === 'exit') {
    emitter.emit('exit');
  } else {
    console.log('Galat command!');
  }
  rl.close();
});