
/**
 * BACKEND SERVER (Node.js + Express)
 * This file is intended to run in a Node.js environment.
 */

import express, { Request, Response } from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import * as dotenv from 'dotenv';
// Mock database or better-sqlite3 logic (simulated for portability)
const leadsDb: any[] = []; 

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Pricing config to expose to frontend
const PRICING = {
  products: {
    CONSTRUIDO_9M2: { associated: 11290, nonAssociated: 13290 },
    CONSTRUIDO_12M2: { associated: 13860, nonAssociated: 16310 },
    APENAS_PISO: { associated: 675, nonAssociated: 750 }
  }
};

/**
 * Recalculate and validate price on server
 */
function validatePrice(lead: any): number {
  const p = PRICING.products[lead.produto as keyof typeof PRICING.products];
  const rate = lead.categoria === 'ASSOCIADA' ? p.associated : p.nonAssociated;
  if (lead.produto === 'APENAS_PISO') {
    return rate * (lead.areaM2 || 9);
  }
  return rate;
}

/**
 * Integration with Google Sheets via Apps Script Web App (Method A)
 */
async function sendToGoogleSheets(lead: any) {
  const url = process.env.GOOGLE_SHEETS_WEBAPP_URL;
  if (!url) {
    console.warn('GOOGLE_SHEETS_WEBAPP_URL not defined. Skipping Sheets integration.');
    return;
  }

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead)
    });
    const result = await response.json();
    console.log('Google Sheets integration result:', result);
  } catch (error) {
    console.error('Error sending to Google Sheets:', error);
    // In a production app, we would implement a retry queue here
  }
}

// ENDPOINTS
app.get('/api/pricing', (req, res) => {
  res.json(PRICING);
});

app.post('/api/leads', async (req, res) => {
  const leadData = req.body;
  
  // Basic validation (ideally use Zod here)
  if (!leadData.nome || !leadData.email) {
    return res.status(400).json({ error: 'Campos obrigatórios ausentes' });
  }

  // Server-side price calculation
  const validatedPrice = validatePrice(leadData);
  
  const lead = {
    ...leadData,
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    precoCalculado: validatedPrice
  };

  // Persist (SQLite simulation)
  leadsDb.push(lead);
  console.log('Lead salvo no banco:', lead.id);

  // Async Sheets Integration (Don't block user response)
  sendToGoogleSheets(lead);

  res.status(201).json({ status: 'ok', id: lead.id });
});

app.post('/api/events', (req, res) => {
  const event = {
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    ...req.body
  };
  console.log('Evento registrado:', event.type);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});
