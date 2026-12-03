import { auth } from '../firebase/client';
import { functionsOrigin } from '../app/env';

async function token(): Promise<string> {
  if (!auth.currentUser) throw new Error('Sign in to use ElevenLabs voice.');
  return auth.currentUser.getIdToken();
}

function endpoint(name: string): string {
  if (!functionsOrigin) throw new Error('Voice service is not configured.');
  return `${functionsOrigin.replace(/\/$/, '')}/${name}`;
}

export async function transcribeVoice(blob: Blob): Promise<string> {
  const response = await fetch(endpoint('voiceTranscribe'), {
    method: 'POST', headers: { Authorization: `Bearer ${await token()}`, 'Content-Type': blob.type }, body: blob,
  });
  if (!response.ok) throw new Error(`Voice transcription failed (${response.status}).`);
  const data = await response.json() as { text?: string };
  if (!data.text?.trim()) throw new Error('No speech detected. Please try again or type.');
  return data.text.trim();
}

export async function synthesizeVoice(text: string): Promise<Blob> {
  const response = await fetch(endpoint('voiceSpeak'), {
    method: 'POST',
    headers: { Authorization: `Bearer ${await token()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  if (!response.ok) throw new Error(`Voice playback unavailable (${response.status}).`);
  return response.blob();
}
