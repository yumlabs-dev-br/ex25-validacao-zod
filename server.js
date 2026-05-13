const express = require('express');
const { z } = require('zod');
const app = express();
app.use(express.json());

const produtoSchema = z.object({
  nome:  z.string().min(1, 'nome obrigatório'),
  preco: z.number().positive('preco deve ser positivo'),
});

let produtos = [], nextId = 1;

// TODO: POST /produtos → valida com Zod
//   - Dados inválidos → 400 com campo "erros" listando os erros de validação
//   - Dados válidos   → 201 com produto criado { id, nome, preco }

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));
