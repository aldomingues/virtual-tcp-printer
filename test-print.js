const net = require('net');

const { getTestReceipt } = require('./mockData');

const client = new net.Socket();
const port = 9100;
const host = '127.0.0.1';

const testData = getTestReceipt('TCP SCRIPT');

client.connect(port, host, () => {
    console.log('Connected to Virtual Printer');
    client.write(testData);
    client.end();
});

client.on('close', () => {
    console.log('Connection closed');
});

client.on('error', (err) => {
    console.error('Error:', err.message);
});
