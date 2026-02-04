import { v4 as uuidv4 } from 'uuid';

export function getSessionId(): string {
  if (typeof window === 'undefined') return '';
  
  let sessionId = sessionStorage.getItem('phytolume_session');
  if (!sessionId) {
    sessionId = uuidv4();
    sessionStorage.setItem('phytolume_session', sessionId);
  }
  return sessionId;
}

export async function trackInteraction(
  type: 'view' | 'hover' | 'click' | 'navigate',
  metadata?: Record<string, any>
) {
  try {
    const sessionId = getSessionId();
    await fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId,
        type,
        metadata,
      }),
    });
  } catch (error) {
    console.error('Failed to track interaction:', error);
  }
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function lerp(start: number, end: number, t: number): number {
  return start * (1 - t) + end * t;
}

export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}
