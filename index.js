<<<<<<< HEAD
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import cors from 'cors';
import cron from 'node-cron';
import qrcode from 'qrcode-terminal';
import pkg from 'whatsapp-web.js';
const { Client, LocalAuth } = pkg;
import Compromisso from './models/Compromisso.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const  __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());
app.use(cors());

//Conexão com MongoDB
mongoose.connect('mongodb+srv://admin:sua_senha_segura@lembretes-whatsapp.nfacipx.mongodb.net/?appName=lembretes-whatsapp');

// Whatsapp
const client = new Client({
    authStrategy: new LocalAuth({ clientId: 'lembretes' }),
    pupperteer: { args: ['--no-sandbox'], headless: true }
});

client.on('qr', qr => {
    console.log('Escaneie o QR Code:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Whatsapp conectado!');

    // teste automatico apos 5 segundos
    setTimeout(() => {
        dispararMensagens();
    }, 5000);
});

client.initialize();

// Função para enviar mensagens
async function dispararMensagens() {
    const hoje = new Date().toISOString().split('T')[0];
    const compromissos = await Compromisso.find({ data: hoje, status: 'pendente' });

    for (const compromisso of compromissos) {
        const chatId = compromisso.telefone.replace(/\D/g, '') + '@c.us';
        const mensagem = `Lembrete: ${compromisso.tipo} "${compromisso.descricao}" ás ${compromisso.hora}.`;

        await client.sendMessage(chatId, mensagem);
        compromisso.status = 'enviado';
        await compromisso.save();
        console.log(`✅ Mensagem enviada para ${chatId}`);
    }
}

// Cron agendado para as 08:00
cron.schedule('0 8 * * *', () => {
    dispararMensagens();
});
 
// Rota para registar compromisso
app.post('/compromissos', async (req, res) => {
    try {
         console.log('Dados recebidos:', JSON.stringify(req.body, null, 2));

        const lista = Array.isArray(req.body) ? req.body : [req.body];
        const resultados = [];

        for (let dados of lista) {
          // ✅ Validação dos campos obrigatórios
          if (!dados.descricao || !dados.data || !dados.hora || !dados.telefone || !dados.tipo) {
            return res.status(400).send({ erro: 'Todos os campos são obrigatórios.' });
          }

          // ✅ Proteção contra erro de includes
          if (dados.data && dados.data.includes('/')) {
            const [dia, mes, ano] = dados.data.split('/');
            dados.data = `${ano}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`;
          }

          dados.status = 'pendente';

          const novo = new Compromisso(dados);
          await novo.save();
          resultados.push(novo);
      }

      res.send({ mensagem: 'Compromisso registrado com sucesso!' });
    } catch (err) {
      res.status(500).send({ erro: err.message });
    }
});

// Rota para verificar compromissos
app.get('/verificar', async (req, res) => {
    const hoje = new Date().toISOString().split('T')[0];
    const compromissos =await Compromisso.find({ data: hoje, status: 'pendente' });
    res.send({ encontrados: compromissos.length, compromissos });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
=======
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import cors from 'cors';
import cron from 'node-cron';
import qrcode from 'qrcode-terminal';
import pkg from 'whatsapp-web.js';
const { Client, LocalAuth } = pkg;
import Compromisso from './models/Compromisso.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const  __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());
app.use(cors());

//Conexão com MongoDB
mongoose.connect('mongodb+srv://admin:sua_senha_segura@lembretes-whatsapp.nfacipx.mongodb.net/?appName=lembretes-whatsapp');

// Whatsapp
const client = new Client({
    authStrategy: new LocalAuth({ clientId: 'lembretes' }),
    pupperteer: { args: ['--no-sandbox'], headless: true }
});

client.on('qr', qr => {
    console.log('Escaneie o QR Code:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Whatsapp conectado!');

    // teste automatico apos 5 segundos
    setTimeout(() => {
        dispararMensagens();
    }, 5000);
});

client.initialize();

// Função para enviar mensagens
async function dispararMensagens() {
    const hoje = new Date().toISOString().split('T')[0];
    const compromissos = await Compromisso.find({ data: hoje, status: 'pendente' });

    for (const compromisso of compromissos) {
        const chatId = compromisso.telefone.replace(/\D/g, '') + '@c.us';
        const mensagem = `Lembrete: ${compromisso.tipo} "${compromisso.descricao}" ás ${compromisso.hora}.`;

        await client.sendMessage(chatId, mensagem);
        compromisso.status = 'enviado';
        await compromisso.save();
        console.log(`✅ Mensagem enviada para ${chatId}`);
    }
}

// Cron agendado para as 08:00
cron.schedule('0 8 * * *', () => {
    dispararMensagens();
});
 
// Rota para registar compromisso
app.post('/compromissos', async (req, res) => {
    try {
         console.log('Dados recebidos:', JSON.stringify(req.body, null, 2));

        const lista = Array.isArray(req.body) ? req.body : [req.body];
        const resultados = [];

        for (let dados of lista) {
          // ✅ Validação dos campos obrigatórios
          if (!dados.descricao || !dados.data || !dados.hora || !dados.telefone || !dados.tipo) {
            return res.status(400).send({ erro: 'Todos os campos são obrigatórios.' });
          }

          // ✅ Proteção contra erro de includes
          if (dados.data && dados.data.includes('/')) {
            const [dia, mes, ano] = dados.data.split('/');
            dados.data = `${ano}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`;
          }

          dados.status = 'pendente';

          const novo = new Compromisso(dados);
          await novo.save();
          resultados.push(novo);
      }

      res.send({ mensagem: 'Compromisso registrado com sucesso!' });
    } catch (err) {
      res.status(500).send({ erro: err.message });
    }
});

// Rota para verificar compromissos
app.get('/verificar', async (req, res) => {
    const hoje = new Date().toISOString().split('T')[0];
    const compromissos =await Compromisso.find({ data: hoje, status: 'pendente' });
    res.send({ encontrados: compromissos.length, compromissos });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
>>>>>>> 0597adf55ff7afc114728f982ed60deb727c5378
});