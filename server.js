const net = require('net');
const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');
const readline = require('readline');
const os = require('os');
const { getTestReceipt } = require('./mockData');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const TCP_PORT = 9100;
const HTTP_PORT = 3333;

app.use(express.static(path.join(__dirname, 'public')));

// WebSocket connection handling
wss.on('connection', (ws) => {
  console.log('Frontend client connected via WebSocket');
  ws.send(JSON.stringify({ type: 'status', message: 'Connected to Printer Server' }));
});

// TCP Server for receiving printer data
const tcpServer = net.createServer((socket) => {
  console.log('Source connected to TCP port', TCP_PORT);

  socket.on('data', (data) => {
    const rawContent = data.toString('utf-8');
    console.log('Received data size:', data.length);
    
    // Broadcast to all connected WebSocket clients
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({ 
          type: 'print', 
          content: rawContent,
          timestamp: new Date().toISOString()
        }));
      }
    });

    // Option to send acknowledgment if needed
    // socket.write('OK');
  });

  socket.on('end', () => {
    console.log('TCP Source disconnected');
  });

  socket.on('error', (err) => {
    console.error('TCP Error:', err);
  });
});

tcpServer.listen(TCP_PORT, '0.0.0.0', () => {
  console.log(`TCP Printer listining on port ${TCP_PORT}`);
});

server.listen(HTTP_PORT, () => {
  const nets = os.networkInterfaces();
  let localIp = '127.0.0.1';
  
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        localIp = net.address;
        break;
      }
    }
  }

  console.log(`\n===========================================`);
  console.log(`VIRTUAL PRINTER BRIDGE READY`);
  console.log(`===========================================`);
  console.log(`Web Interface: http://localhost:${HTTP_PORT}`);
  console.log(`Printer IP:    ${localIp}`);
  console.log(`Printer Port:  ${TCP_PORT} (TCP/RAW)`);
  console.log(`-------------------------------------------`);
  console.log(`HOTKEYS:`);
  console.log(`[P] Send Test Print`);
  console.log(`[Q] Quit`);
  console.log(`-------------------------------------------`);
});

// Terminal input handling (Hotkeys)
readline.emitKeypressEvents(process.stdin);
if (process.stdin.isTTY) {
  process.stdin.setRawMode(true);
}

process.stdin.on('keypress', (str, key) => {
  if (key.ctrl && key.name === 'c') {
    process.exit();
  }
  
  const cmd = key.name;
  if (cmd === 'p') {
    console.log('--- Hotkey Trigger: Sending Test Print ---');
    triggerTestPrint();
  } else if (cmd === 'q') {
    process.exit();
  }
});

function triggerTestPrint() {
  const testData = getTestReceipt();
  
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({ 
        type: 'print', 
        content: testData,
        timestamp: new Date().toISOString()
      }));
    }
  });
}
