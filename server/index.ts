import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'GTA 6 Hype Tracker API is running' });
});

// SSE Clients array
let clients: express.Response[] = [];

app.get('/api/leaks', async (req, res) => {
  try {
    const leaks = await prisma.leak.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(leaks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaks' });
  }
});

app.get('/api/leaks/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('Access-Control-Allow-Origin', '*'); // Since client is on 3000 and server is on 3001

  clients.push(res);

  req.on('close', () => {
    clients = clients.filter(client => client !== res);
  });
});

app.post('/api/leaks', async (req, res) => {
  try {
    const { title, date, source, description, confidenceLevel } = req.body;
    const newLeak = await prisma.leak.create({
      data: {
        title,
        date: new Date(date),
        source,
        description,
        confidenceLevel
      }
    });

    // Broadcast to all connected clients
    clients.forEach(client => {
      client.write(`data: ${JSON.stringify(newLeak)}\n\n`);
    });

    res.status(201).json(newLeak);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create leak' });
  }
});


// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
