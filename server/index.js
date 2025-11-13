const express = require('express');
const app = express();
const http = require('http');
const mongoose = require('mongoose');
require('dotenv').config();
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);

// DB Connection
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
const db = mongoose.connection;
db.on('error', (error) => console.error('MongoDB connection error:', error));
db.once('open', function() {
  console.log("Connected to MongoDB");
});

app.use(express.json());

// Routes
const usersRouter = require('./routes/users');
const tablesRouter = require('./routes/tables');
const menuItemsRouter = require('./routes/menuItems');
const ordersRouter = require('./routes/orders');

app.use('/users', usersRouter);
app.use('/tables', tablesRouter);
app.use('/menuItems', menuItemsRouter);
app.use('/orders', ordersRouter);


app.get('/', (req, res) => {
  res.send('<h1>Restaurant Management System API</h1>');
});

io.on('connection', (socket) => {
  console.log('a user connected');
  socket.on('disconnect', () => {
    console.log('user disconnected');
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`listening on *:${PORT}`);
});
