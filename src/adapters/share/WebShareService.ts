import type { IShareService, SharePayload } from '@/ports/IShareService';

export class WebShareService implements IShareService {
  canShare(): boolean {
    return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  }

  async share(payload: SharePayload): Promise<boolean> {
    if (this.canShare()) {
      try {
        await navigator.share(payload);
        return true;
      } catch {
        return false;
      }
    }
    return this.copyToClipboard(`${payload.title}\n${payload.text}\n${payload.url}`);
  }

  async copyToClipboard(text: string): Promise<boolean> {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        return false;
      }
    }
    return false;
  }
}
