const EventEmitter = require('events');

// Ek simple "element" class jo browser ke DOM jaisa behave karti hai
class Element extends EventEmitter {
  constructor(tag) {
    super();
    this.tag = tag;
  }

  addEventListener(type, handler) {
    this.on(type, handler);
  }

  removeEventListener(type, handler) {
    this.off(type, handler);
  }

  dispatchEvent(type, data) {
    console.log(`[${this.tag}] event fire hua: ${type}`);
    this.emit(type, data);
  }
}

const button = new Element('button');

const onClick = (data) => {
  console.log('Button click hua!', data);
};

button.addEventListener('click', onClick);
button.addEventListener('mouseover', () => {
  console.log('Mouse button par aaya');
});

button.dispatchEvent('mouseover');
button.dispatchEvent('click', { x: 10, y: 20 });

// Listener hata do
button.removeEventListener('click', onClick);
button.dispatchEvent('click', { x: 5, y: 5 }); // ab koi output nahi aayega