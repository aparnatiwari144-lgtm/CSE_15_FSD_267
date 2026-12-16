const EventEmitter = require('events');
const button = new EventEmitter();
button.on('click', () => {
    console.log("Button clicked!");
});
button.emit('click');
const form = new EventEmitter();

form.on('submit', () => {
    console.log("Form submitted successfully!");
});

form.emit('submit');