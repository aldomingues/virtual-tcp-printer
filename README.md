# Virtual TCP Printer Emulator

A lightweight, real-time thermal printer emulator that bridges raw TCP print data to a beautiful web interface. Designed specifically for testing POS (Point of Sale) systems that use the Epson ESC/POS protocol or generic RAW text printing over network.

## 🚀 Features

- **TCP Bridge**: Listens on port `9100` (standard for network printers) and captures raw data.
- **WebSocket Feed**: Instantly streams captured data to any connected browser window.
- **Adjustable Paper Width**: Real-time slider to simulate various thermal rolls (from 40mm to 120mm).
- **Auto IP Discovery**: Automatically detects and displays your local network IP to simplify remote printer configuration.
- **Minimalist Dark UI**: A professional, high-contrast interface designed for long-duration monitoring.
- **Terminal Hotkeys**: 
  - `[P]`: Trigger a quick test print to verify the bridge.
  - `[Q]`: Safely shut down the server.

## 🛠️ Installation

1. Clone or copy the project folder.
2. Ensure you have [Node.js](https://nodejs.org/) installed.
3. Install dependencies:
   ```bash
   npm install
   ```

## 📋 Usage

1. **Start the server**:
   ```bash
   npm start
   ```
2. **Open the interface**: 
   Navigate to `http://localhost:3333` in your browser.
3. **Configure your POS**:
   Set your printer IP to the one displayed in the terminal (e.g., `192.168.1.x`) and the port to `9100`.
4. **Print**:
   Any data sent from your system will appear instantly as a virtual receipt on the web page.

## 🧪 Testing

You can use the built-in test script to simulate a connection without a POS system:
```bash
node test-print.js
```
Or simply press **`P`** in the terminal while the server is running.

## ⚙️ Technical Details

- **Backend**: Node.js, Express, `ws` (WebSockets), `net` (TCP Sockets).
- **Frontend**: Vanilla HTML5, Tailwind CSS, JavaScript.
- **Protocol**: Accepts any UTF-8 text. Basic ESC/POS control characters are automatically cleaned for browser display.

---
*Created for Ideal Web Solutions testing environment.*
