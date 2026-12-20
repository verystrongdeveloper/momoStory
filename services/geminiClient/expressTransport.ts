import { type ChatImage } from '../../shared/chatImages';
import { getSenseiMode } from '../senseiMode';
import { getGeminiKey } from '@/services/geminiKey';
import { getAppLanguage } from '@/services/appLanguage';
import { GEMINI_OFFLINE_MESSAGE, throwIfOffline } from './errors';
import type { ChatRoom } from '@/shared/chatRoom';
import type { ConversationContext } from '../../shared/conversation';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';

async function post<T>(path: string, body: Record<string, unknown>, signal?: AbortSignal): Promise<T> {
  if (signal?.aborted) throw Object.assign(new Error('REQUEST_CANCELED'), { name: 'AbortError' });
  throwIfOffline();
  const apiKey = getGeminiKey();
  const payload = { ...body, language: getAppLanguage() };
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: 'POST',
      signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(apiKey ? { ...payload, apiKey } : payload),
    });
  } catch {
    if (signal?.aborted) throw Object.assign(new Error('REQUEST_CANCELED'), { name: 'AbortError' });
    throw new Error(GEMINI_OFFLINE_MESSAGE);
  }
  if (!res.ok) {
    if (res.status === 401) throw Object.assign(new Error('GEMINI_KEY_INVALID'), { status: 401 });
    const detail = await res.text().catch(() => '');
    throw new Error(`[api] ${path} ${res.status} ${detail}`);
  }
  return res.json() as Promise<T>;
}

/** 기존 Express /api. 직접 호출이 production web에서 확인되기 전까지 기본 경로다. */
export const expressTransport = {
  reset: (character: string, room: ChatRoom = 'bond') => post<{ ok: boolean }>('/api/chat/reset', { character, room }),
  trigger: (character: string, room: ChatRoom = 'bond', signal?: AbortSignal) =>
    post<{ triggerLine: string }>('/api/trigger', { character, room }, signal),

  chat: (character: string, message: string, room: ChatRoom = 'bond', context?: ConversationContext, signal?: AbortSignal, images?: ChatImage[]) =>
    post<{ reply: string; eventReady: boolean }>('/api/chat', { character, message, room, context, images }, signal),

  createEvent: (character: string, context?: ConversationContext) =>
    post<{ eventScript: string }>('/api/event', { character, context, senseiMode: getSenseiMode() }),
};
