const express = require('express');
const session = require('express-session');
const app = express();
app.use(express.json());


app.use(session({
  secret: 'secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));


app.get('/', (req, res) => {
  res.send('Home Page');
  
});


app.post('/login', (req, res) => {
  const { username, role } = req.body;
  if (!username || !role){
     return res.send('Missing username or role');
  }
  req.session.username = username;
  req.session.role = role;
  res.cookie('lastRole', role, { httpOnly: true });
  return res.send('Login successful');
});


app.get('/dashboard', (req, res) => {
  if (!req.session.username || !req.session.role) return res.send('Access denied');
  return res.send(`Welcome ${req.session.username} you are logged in as ${req.session.role}`);
});


app.get('/admin', (req, res) => {
  if (req.session.role !== 'admin') return res.send('Access denied');
  return res.send('Admin Panel');
});


app.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('lastRole');
    res.send('Logout successful');
  });
});


app.listen(3000);
