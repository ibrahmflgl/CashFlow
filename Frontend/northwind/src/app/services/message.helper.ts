import { HttpErrorResponse } from '@angular/common/http';

export function getErrorMessage(error: unknown, fallback = 'İşlem sırasında bir hata oluştu.'): string {
  if (error instanceof HttpErrorResponse) {
    const body = error.error;

    if (typeof body === 'string' && body.trim()) {
      return body;
    }

    if (body?.message) {
      return body.message;
    }

    if (body?.Message) {
      return body.Message;
    }

    if (body?.errors) {
      const messages = Object.values(body.errors)
        .flat()
        .filter((item): item is string => typeof item === 'string');

      if (messages.length > 0) {
        return messages.join(' ');
      }
    }

    if (body?.title) {
      return body.title;
    }

    if (error.status === 0) {
      return 'API’ye bağlanılamadı. WebAPI’nin çalıştığından emin olun.';
    }
  }

  return fallback;
}
