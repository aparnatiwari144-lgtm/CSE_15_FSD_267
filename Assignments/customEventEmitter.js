const EventEmitter = require('events');

const event = new EventEmitter();

event.on('greet', () => {
    console.log('Hello Aparna!');
});

event.on('exit', () => {
    console.log('Exiting the program...');
});

event.emit('greet');
event.emit('exit');