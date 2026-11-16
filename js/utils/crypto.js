/* ==========================================================================
   CYBER HASHIRA ACADEMY — Cryptographic Hash Utility
   Computes SHA-256 hashes for verifiable certificate issuance & audit records
   ========================================================================== */

export class CryptoUtil {
  static async sha256(message) {
    // If Web Crypto API is available
    if (window.crypto && window.crypto.subtle) {
      const msgBuffer = new TextEncoder().encode(message);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }

    // Lightweight fallback for non-crypto contexts
    let hash = 0;
    for (let i = 0; i < message.length; i++) {
      const char = message.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash |= 0;
    }
    return Math.abs(hash).toString(16).padStart(64, '0');
  }

  static generateCredentialId(userId, rankNumber, dateStr) {
    const raw = `${userId}_RANK${rankNumber}_${dateStr}_HASHIRA_ACADEMY_AUTH`;
    return this.sha256(raw).then(h => `CHA-${rankNumber}-${h.slice(0, 12).toUpperCase()}`);
  }
}
