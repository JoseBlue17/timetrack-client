import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

const DOCUMENT_ORIGIN = 'https://digheondev.s3.us-east-1.amazonaws.com';
const AVATAR_ORIGINS = ['https://*.slack-edge.com', 'https://secure.gravatar.com'];

function toOrigin(value: string | undefined): string | undefined {
  if (!value?.trim()) return undefined;
  try {
    return new URL(value.trim()).origin;
  } catch {
    return undefined;
  }
}

function securityHeaders(): Plugin {
  let env: Record<string, string> = {};
  return {
    name: 'security-headers',
    apply: 'build',
    configResolved(config) {
      env = config.env;
    },
    generateBundle() {
      const apiOrigin = toOrigin(env.VITE_API_URL);
      if (!apiOrigin) {
        this.warn('VITE_API_URL is not set: the Content-Security-Policy will block API requests.');
      }
      const documentOrigins = [
        DOCUMENT_ORIGIN,
        ...(env.VITE_DOCUMENT_ALLOWED_ORIGINS ?? '').split(',').map(toOrigin),
      ];
      const join = (...sources: (string | undefined)[]) =>
        [...new Set(sources.filter(Boolean))].join(' ');

      const csp = [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline'",
        `img-src ${join("'self'", 'data:', 'blob:', apiOrigin, ...documentOrigins, ...AVATAR_ORIGINS)}`,
        "font-src 'self' data:",
        `connect-src ${join("'self'", apiOrigin)}`,
        `frame-src ${join("'self'", 'blob:', apiOrigin, ...documentOrigins)}`,
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
      ].join('; ');

      const headers = [
        '/*',
        `  Content-Security-Policy: ${csp}`,
        '  X-Content-Type-Options: nosniff',
        '  X-Frame-Options: DENY',
        '  Referrer-Policy: strict-origin-when-cross-origin',
        '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()',
        '  Strict-Transport-Security: max-age=31536000; includeSubDomains',
        '  Cross-Origin-Opener-Policy: same-origin',
        '',
      ].join('\n');

      this.emitFile({ type: 'asset', fileName: '_headers', source: headers });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), securityHeaders()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
});
