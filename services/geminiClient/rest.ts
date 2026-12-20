import { GEMINI_MODEL } from '../../shared/geminiModels';
import { prompts } from '../../shared/prompts';
import { GEMINI_OFFLINE_MESSAGE, throwIfOffline } from './errors';
import { withGenerationLanguage } from '../../shared/prompts/generationLanguage';
import type { AppLanguage } from '@/storage/types';
import type { ChatRoom } from '@/shared/chatRoom';
import { conversationHistory, type ConversationContext } from '../../shared/conversation';

type Part = import('../../shared/chatImages').ChatPart;
type Input = string | Part[];
const partsFor = (message: Input): Part[] => typeof message === 'string' ? [{ text: message }] : message;
type Content = { role: 'user' | 'model'; parts: Part[] };

type Session = {
  history: Content[];
};

const sessions = new Map<string, Session>();
export function resetChatSessions(character: string, apiKey: string, room: string = 'bond') {
  const prefix = `${keyId(apiKey)}:${character}:${room}:`;
  for (const key of sessions.keys()) if (key.startsWith(prefix)) sessions.delete(key);
}


function keyId(apiKey: string): string {
  let hash = 0;
  for (let i = 0; i < apiKey.length; i += 1) {
    hash = Math.imul(31, hash) + apiKey.charCodeAt(i);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function sessionFor(character: string, sessionKey: string, apiKey: string, room: string): Session {
  const cacheKey = [keyId(apiKey), character, room, sessionKey].join(':');
  const existing = sessions.get(cacheKey);
  if (existing) return existing;
  const created: Session = { history: [] };
  sessions.set(cacheKey, created);
  return created;
}

export function restoreConversation(character: string, apiKey: string, room: string, context: ConversationContext) {
  sessions.set([keyId(apiKey), character, room, ''].join(':'), { history: conversationHistory(context) });
}

function systemText(character: string, systemInstruction?: string): string {
  return systemInstruction || prompts[character] || `${character}처럼 말해.`;
}

class GeminiHttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}


function checkCanceled(signal?: AbortSignal) {
  if (signal?.aborted) throw Object.assign(new Error('REQUEST_CANCELED'), { name: 'AbortError' });
}
async function generate(apiKey: string, systemInstruction: string, history: Content[], message: Input, signal?: AbortSignal): Promise<string> {
  checkCanceled(signal);
  throwIfOffline();
  let res: Response;
  try {
    res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: 'POST',
        signal,
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [...history, { role: 'user', parts: partsFor(message) }],
        }),
      },
    );
  } catch {
    checkCanceled(signal);
    throw new Error(GEMINI_OFFLINE_MESSAGE);
  }

  const raw = await res.text();
  checkCanceled(signal);
  let data: {
    error?: { message?: string };
    candidates?: { content?: { parts?: Part[] } }[];
  } = {};
  if (raw) {
    try {
      data = JSON.parse(raw);
    } catch {
      data = {};
    }
  }

  if (!res.ok) {
    const detail = data.error?.message || `Gemini 응답 실패 (${res.status})`;
    throw new GeminiHttpError(res.status, detail);
  }

  const text = (data.candidates?.[0]?.content?.parts ?? []).map((part) => part.text || '').join('').trim();
  if (!text) throw new Error('Gemini 응답이 비어 있습니다.');
  return text;
}

export async function sendGeminiMessage(
  character: string,
  sessionKey: string,
  message: Input,
  systemInstruction: string | undefined,
  apiKey: string,
  language: AppLanguage = 'ko',
  room: string = 'bond',
  signal?: AbortSignal,
): Promise<string> {
  checkCanceled(signal);
  const instruction = withGenerationLanguage(systemText(character, systemInstruction), language, sessionKey === 'event' ? 'event' : sessionKey === 'select' ? 'select' : 'chat', character);
  const session = sessionFor(character, sessionKey, apiKey, room);
  const text = await generate(apiKey, instruction, session.history, message, signal);
  checkCanceled(signal);
  session.history.push({ role: 'user', parts: partsFor(message) }, { role: 'model', parts: [{ text }] });
  return text;
}

export function userApiKey(raw: string): string {
  const apiKey = raw.trim();
  if (!apiKey) throw new Error('Gemini API 키를 입력하세요');
  if (apiKey.length > 512) throw new Error('API 키 형식이 올바르지 않습니다');
  return apiKey;
}

export function dialogKey(character: string, apiKey: string, room: ChatRoom = 'bond'): string {
  return `${keyId(apiKey)}:${character}:${room}`;
}
