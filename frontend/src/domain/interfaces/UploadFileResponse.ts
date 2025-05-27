// interfaces/file.interface.ts
export interface UploadFileResponse {
  file: File;
  name: string;
  preview?: string;
  url?: string;
}