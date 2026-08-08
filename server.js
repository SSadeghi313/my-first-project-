const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // این فقط یک نمونه‌ی آموزشیه، منطق واقعی احراز هویت نیست
  if (username && password) {
    res.send(`<h2>خوش اومدی ${username}! (این فقط یک صفحه‌ی تمرینیه)</h2>`);
  } else {
    res.status(400).send('<h2>یوزرنیم یا پسورد وارد نشده!</h2>');
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
