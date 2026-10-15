export interface SharePayload {
  title: string;
  text: string;
  url: string;
}

export interface IShareService {
  canShare(): boolean;
  share(payload: SharePayload): Promise<boolean>;
  copyToClipboard(text: string): Promise<boolean>;
}
