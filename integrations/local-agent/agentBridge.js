/* ==========================================================================
   CYBER HASHIRA ACADEMY — Local Agent Bridge Interface
   Allows connecting to local Docker-based lab containers & native testing tools
   ========================================================================== */

export class LocalAgentBridge {
  static status = 'offline';
  static endpoint = 'http://127.0.0.1:8765';

  static async checkStatus() {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1500);
      const res = await fetch(`${this.endpoint}/health`, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (res.ok) {
        this.status = 'connected';
        return { connected: true, status: 'connected' };
      }
    } catch (e) {
      this.status = 'offline';
    }

    return {
      connected: false,
      status: 'offline',
      message: 'Local Agent not running on port 8765. Using built-in local sandboxes.'
    };
  }
}
