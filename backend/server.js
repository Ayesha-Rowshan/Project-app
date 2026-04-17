const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = 5000;
const SECRET_KEY = 'premium_spice_secret';

app.use(cors());
app.use(bodyParser.json());

// Mock Users
const users = [
  { id: 1, email: 'user@example.com', password: '$2a$10$Xo9.mU7nIq8R1k.RkIu8.u8hQ5W6y6y6y6y6y6y6y6y6y6y6y6y', role: 'user' }, // password: password123
  { id: 2, email: 'admin@example.com', password: '$2a$10$Xo9.mU7nIq8R1k.RkIu8.u8hQ5W6y6y6y6y6y6y6y6y6y6y6y6y', role: 'admin' } // password: password123
];

// In a real app, I'd use bcrypt.hash to generate these. For mock, I'll just check against plain text for simplicity in this demo or use a hardcoded hash.
const MOCK_PASSWORD_HASH = bcrypt.hashSync('password123', 10);
users[0].password = MOCK_PASSWORD_HASH;
users[1].password = MOCK_PASSWORD_HASH;

// Mock Products
let products = [
  { id: 1, name: 'Premium Saffron', category: 'Spices', price: 50, rating: 4.8, description: 'Hand-picked premium saffron from Kashmir.', image: 'https://images.unsplash.com/photo-1599307734111-9a79747c34f0?auto=format&fit=crop&q=80&w=400' },
  { id: 2, name: 'Ceylon Cinnamon', category: 'Spices', price: 15, rating: 4.7, description: 'Organic Ceylon cinnamon sticks.', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=400' },
  { id: 3, name: 'Star Anise', category: 'Whole Spices', price: 12, rating: 4.5, description: 'Dried star anise for flavoring.', image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&q=80&w=400' },
  { id: 4, name: 'Turmeric Powder', category: 'Ground Spices', price: 8, rating: 4.9, description: 'High curcumin content turmeric powder.', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=400' },
  { id: 5, name: 'Cardamom Pods', category: 'Whole Spices', price: 20, rating: 4.6, description: 'Green cardamom pods with rich aroma.', image: 'https://images.unsplash.com/photo-1510006851064-e6056cd0e3a8?auto=format&fit=crop&q=80&w=400' },
  { id: 6, name: 'Black Peppercorns', category: 'Spices', price: 10, rating: 4.8, description: 'Bold and spicy black peppercorns.', image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&q=80&w=400' }
];

// Mock Orders
let orders = [];

// Middleware for JWT Auth
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') return res.sendStatus(403);
  next();
};

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);

  if (user && bcrypt.compareSync(password, user.password)) {
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.post('/api/products', authenticateToken, isAdmin, (req, res) => {
  const newProduct = { id: products.length + 1, ...req.body };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', authenticateToken, isAdmin, (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    products[index] = { ...products[index], ...req.body };
    res.json(products[index]);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.delete('/api/products/:id', authenticateToken, isAdmin, (req, res) => {
  const id = parseInt(req.params.id);
  products = products.filter(p => p.id !== id);
  res.sendStatus(204);
});

app.post('/api/order', authenticateToken, (req, res) => {
  const newOrder = {
    id: orders.length + 1001,
    userId: req.user.id,
    items: req.body.items,
    total: req.body.total,
    address: req.body.address,
    status: 'Placed',
    createdAt: new Date()
  };
  orders.push(newOrder);
  res.status(201).json(newOrder);
});

app.get('/api/orders', authenticateToken, (req, res) => {
  if (req.user.role === 'admin') {
    res.json(orders);
  } else {
    res.json(orders.filter(o => o.userId === req.user.id));
  }
});

app.patch('/api/orders/:id/status', authenticateToken, isAdmin, (req, res) => {
  const id = parseInt(req.params.id);
  const order = orders.find(o => o.id === id);
  if (order) {
    order.status = req.body.status;
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
