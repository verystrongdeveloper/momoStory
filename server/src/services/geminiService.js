// src/services/geminiService.js
const { GEMINI_MODEL } = require('../../../shared/geminiModels');
const crypto = require('crypto');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { prompts } = require('../config/prompts');
const { normalizeGenerationLanguage, withGenerationLanguage } = require('../../../shared/prompts/generationLanguage');


const clients = new Map();
const sessions = new Map();
const { conversationHistory } = require('../../../shared/conversation');

function restoreConversation(character, apiKey, room, context) {
  sessions.set([keyId(apiKey), character, room, ''].join(':'), { history: conversationHistory(context), failed: true });
}


function keyId(apiKey) {
  return crypto.createHash('sha256').update(apiKey).digest('hex').slice(0, 16);
}

/** 요청 본문 키가 있으면 그 키, 없으면 서버 환경 변수. */
function apiKeyFrom(req) {
  const raw = req.body?.apiKey;
  if (typeof raw === 'string' && raw.trim()) {
    const fromReq = raw.trim();
    return fromReq.length > 200 ? null : fromReq;
  }
  return (process.env.GEMINI_API_KEY || '').trim();
}

function clientFor(apiKey) {
  const id = keyId(apiKey);
  if (!clients.has(id)) clients.set(id, new GoogleGenerativeAI(apiKey));
  return { id, genAI: clients.get(id) };
}

async function openChat(character, sessionKey, systemInstruction, apiKey, language, room) {
  const { id, genAI } = clientFor(apiKey);
  const cacheKey = [id, character, room, sessionKey].join(':');
  const instruction = withGenerationLanguage(systemInstruction || prompts[character] || `${character}처럼 말해.`, language, sessionKey === 'event' ? 'event' : sessionKey === 'select' ? 'select' : 'chat', character);
  const existing = sessions.get(cacheKey);
  if (existing && !existing.failed && existing.instruction === instruction) return existing;
  // Recreate from confirmed history: failed SDK sends can poison getHistory().
  const history = existing?.history || [];
  const model = genAI.getGenerativeModel({
    model: GEMINI_MODEL,
    systemInstruction: instruction,
  });
  // The SDK mutates its history array; confirmed history must remain independent
  // so a canceled send cannot leak an unconfirmed turn into a later request.
  const chat = model.startChat({ history: structuredClone(history) });
  const session = { chat, history, instruction, failed: false };
  sessions.set(cacheKey, session);
  return session;
}

function checkCanceled(signal) {
  if (signal?.aborted) throw Object.assign(new Error('REQUEST_CANCELED'), { name: 'AbortError' });
}
async function sendGeminiMessage(character, sessionKey, message, systemInstruction, apiKey, language, room, signal) {
  checkCanceled(signal);
  const session = await openChat(character, sessionKey, systemInstruction, apiKey, language, room);
  try {
    checkCanceled(signal);
    const result = await session.chat.sendMessage(message, signal ? { signal } : undefined);
    checkCanceled(signal);
    const history = await session.chat.getHistory();
    checkCanceled(signal);
    session.history = structuredClone(history);
    return result;
  } catch (error) {
    session.failed = true;
    checkCanceled(signal);
    throw error;
  }
}

async function getChat(character, sessionKey = '', systemInstruction, apiKey, language = 'ko', room = 'bond') {
  const selectedLanguage = normalizeGenerationLanguage(language);
  return {
    sendMessage(message, options) {
      return sendGeminiMessage(character, sessionKey, message, systemInstruction, apiKey, selectedLanguage, room, options?.signal);
    },
  };
}

function resetChatSessions(character, apiKey, room = 'bond') {
  const prefix = `${keyId(apiKey)}:${character}:${room}:`;
  for (const key of sessions.keys()) if (key.startsWith(prefix)) sessions.delete(key);
}

module.exports = { getChat, GEMINI_MODEL, apiKeyFrom, keyId, resetChatSessions, restoreConversation };
