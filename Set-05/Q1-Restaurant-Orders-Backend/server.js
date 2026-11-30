const http = require('http');
const url = require('url');
const EventEmitter = require('events');

const orderEmitter = new EventEmitter();

const MENU = [
  { id: 1, name: 'Margherita Pizza', category: 'pizza', price: 299 },
  { id: 2, name: 'Pepperoni Pizza', category: 'pizza', price: 399 },
  { id: 3, name: 'Classic Veg Burger', category: 'burger', price: 179 },
  { id: 4, name: 'Pasta Alfredo', category: 'pasta', price: 249 },
];

// EventEmitter listener for orderReceived
orderEmitter.on('orderReceived', (orderDetails) => {
  console.log(`[Event: orderReceived] Order #${orderDetails.orderId} for ${orderDetails.item} - Total: ₹${orderDetails.total}`);
});

// Callback-based bill calculation
function calculateBill(item, quantity, callback) {
  setTimeout(() => {
    if (!item || quantity <= 0) {
      return callback(new Error('Invalid menu item or quantity'));
    }
    const subtotal = item.price * quantity;
    const tax = +(subtotal * 0.05).toFixed(2);
    const total = +(subtotal + tax).toFixed(2);
    callback(null, { item: item.name, quantity, subtotal, tax, total });
  }, 50);
}

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const { pathname, query } = parsedUrl;

  if (pathname === '/about' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>About SpiceHub Restaurant</h1><p>Freshly prepared pizzas, burgers, and pastas delivered hot.</p>');
    return;
  }

  if (pathname === '/menu' && req.method === 'GET') {
    const category = query.category ? query.category.toLowerCase() : null;
    const filtered = category ? MENU.filter((m) => m.category === category) : MENU;
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ category: category || 'all', items: filtered }));
    return;
  }

  if (pathname === '/order' && req.method === 'GET') {
    const itemId = Number(query.itemId || 1);
    const qty = Number(query.qty || 1);
    const item = MENU.find((m) => m.id === itemId);

    calculateBill(item, qty, (err, bill) => {
      if (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
        return;
      }
      const orderId = Math.floor(1000 + Math.random() * 9000);
      orderEmitter.emit('orderReceived', { orderId, ...bill });

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Order placed successfully', orderId, bill }));
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Route not found. Try /about, /menu?category=pizza, or /order?itemId=1&qty=2' }));
});

const PORT = 4000;
server.listen(PORT, () => {
  console.log(`Restaurant Orders server running at http://localhost:${PORT}`);
});
