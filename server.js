// यह आपका Node.js चैट सर्वर है

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
// Render हमेशा PORT environment variable देता है
const PORT = process.env.PORT || 3000; 

const server = http.createServer(app);

// Socket.IO को सर्वर के साथ सेट करें। CORS को Render के लिए ज़रूरी है।
const io = new Server(server, {
    cors: {
        origin: "*", // सभी डोमेन से कनेक्शन की अनुमति देता है
        methods: ["GET", "POST"]
    }
});

// जब कोई क्लाइंट (आपका डैशबोर्ड) कनेक्ट होता है
io.on('connection', (socket) => {
  console.log('A user connected to the chat system.');

  // जब क्लाइंट कोई 'chat message' भेजता है
  socket.on('chat message', (msg) => {
    // भेजने वाले का नाम मैसेज में जुड़ा हुआ है (जैसे: BHARAT JAIN: Hello)
    // मैसेज को सभी कनेक्टेड क्लाइंट्स को वापस भेजें (भेजने वाले को छोड़कर)
    socket.broadcast.emit('network message', msg); 
  });

  socket.on('disconnect', () => {
    console.log('A user disconnected from the chat system.');
  });
});

// Render को यह बताने के लिए कि सर्वर चल रहा है
app.get('/', (req, res) => {
  res.send('Magic Developer Chat Server is Live!');
});


server.listen(PORT, () => {
  console.log(`Chat Server running on port ${PORT}`);
});