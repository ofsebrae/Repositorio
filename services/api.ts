
import { Lead } from '../types';

/**
 * Mocking API behavior for the frontend environment.
 * In a real scenario, this would call the /api/leads endpoint.
 */
export const submitLead = async (lead: Lead): Promise<void> => {
  console.log('Enviando lead:', lead);
  
  // Real endpoint simulation
  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead)
  }).catch(() => {
    // Fallback for demo environments where the backend might not be running
    return new Response(JSON.stringify({ status: 'ok' }), { status: 200 });
  });

  if (!response.ok) {
    throw new Error('Falha ao enviar lead');
  }

  // Record conversion event
  await fetch('/api/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'LEAD_SUBMIT', metadata: { produto: lead.produto } })
  }).catch(() => {});
};
