/**
 * The message for a failed provider sign-in (Okta, Microsoft, Google, ...).
 *
 * The server sends the browser back to `/login?auth_error=<reason>&provider=<key>`
 * (`authentication/strategies/loginFailure.ts` in the server). Both values come
 * from the address bar, so anyone can set them: they only select texts that are
 * written here, and are never shown themselves.
 */

type Translate = (key: string, options: { defaultValue: string; provider: string }) => string;

const PROVIDERS: Record<string, string> = {
  okta: 'Okta',
  microsoft: 'Microsoft',
  google: 'Google',
  github: 'GitHub',
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
};

const MESSAGES: Record<string, string> = {
  not_assigned: "You don't have access to this app yet. Ask your administrator to add you in {{provider}}, then try again.",
  denied: "{{provider}} didn't allow this sign-in. Try again, or contact your administrator.",
  expired: 'This sign-in has expired. Please try again.',
  failed: "We couldn't sign you in with {{provider}}. Try again, or contact your administrator.",
};

const own = (map: Record<string, string>, key: string | null): string | undefined =>
  key !== null && Object.prototype.hasOwnProperty.call(map, key) ? map[key] : undefined;

/** Null when the address has no failed sign-in. An unknown reason gets the general message. */
export const loginFailureMessage = (search: string, t: Translate): string | null => {
  const params = new URLSearchParams(search || '');
  const reason = params.get('auth_error');
  if (!reason) return null;

  const known = own(MESSAGES, reason) ? reason : 'failed';
  const provider = own(PROVIDERS, params.get('provider')) || 'your sign-in provider';
  const text = t(`reactory:login.provider_error.${known}`, { defaultValue: MESSAGES[known], provider });
  return text.replace(/\{\{\s*provider\s*\}\}/g, provider);
};
