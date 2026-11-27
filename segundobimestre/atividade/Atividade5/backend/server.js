const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('./data/database');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORTA = 3000;

app.use(cors());
app.use(express.json());

app.use('/api/produtos', productRoutes);

const pastaFrontend = path.join(__dirname, '../frontend/dist');
if (fs.existsSync(pastaFrontend)) {
  app.use(express.static(pastaFrontend));
  app.get(/^(?!\/api(?:\/|$)).*/, (req, res) => {
    res.sendFile(path.join(pastaFrontend, 'index.html'));
  });
}

app.listen(PORTA, () => {
  console.log(`Servidor executando na porta ${PORTA}`);
});
