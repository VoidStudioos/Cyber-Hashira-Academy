/* ==========================================================================
   CYBER HASHIRA ACADEMY — Secure Output Sanitization Utility
   Prevents unsafe HTML injection in LMS user interfaces
   ========================================================================== */

export function escapeHtml(str) {
  if (typeof str !== 'string') return String(str || '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function stripHtmlTags(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/<[^>]*>?/gm, '');
}
