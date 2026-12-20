import { getApiKey, getRememberApiKey as readRemember, saveApiKey, subscribeStorage } from '@/storage';

/** 이번 실행에서 쓰는 Gemini 키. 없으면 빈 문자열. */
export function getGeminiKey(): string {
  const raw = getApiKey();
  // Older versions stored several keys in a single JSON object.
  if (!raw.trimStart().startsWith('{')) return raw;
  try {
    const keys = JSON.parse(raw);
    return keys.format === 'momo-provider-keys-v1' && typeof keys.gemini === 'string' ? keys.gemini.trim() : '';
  } catch {
    return '';
  }
}

export function getRememberApiKey(): boolean {
  return readRemember();
}

export function setGeminiKey(key: string, remember = readRemember()) {
  saveApiKey(key, remember);
}

export function subscribeGeminiKey(listener: () => void) {
  return subscribeStorage(listener);
}
