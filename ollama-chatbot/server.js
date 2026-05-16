const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/chat', async (req, res) => {
  try {

    const response = await fetch('http://127.0.0.1:11434/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'dolphin-llama3:latest',
        messages: req.body.messages,
        stream: false
      }),
    });

    const data = await response.json();

    res.json(data);

  } catch (error) {

    console.error('ERRO:', error);

    res.status(500).json({
      error: 'Erro ao conectar com Ollama'
    });

  }
});

app.listen(3001, () => {
  console.log('Servidor rodando na porta 3001');
});