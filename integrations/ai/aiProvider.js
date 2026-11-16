/* ==========================================================================
   CYBER HASHIRA ACADEMY — Provider-Independent AI Adapter
   Connects to Gemini API, OpenAI endpoints, or built-in Local AI Engine
   ========================================================================== */

import { LocalAiMentorEngine } from './localAiEngine.js';
import { db } from '../../js/database/db.js';
import { STORES } from '../../js/database/stores.js';

export class AiProvider {
  static async getActiveConfig() {
    const config = (await db.get(STORES.SETTINGS, 'ai_config')) || {
      provider: 'local', // 'local' | 'gemini' | 'openai' | 'ollama'
      apiKey: '',
      model: 'gemini-2.5-flash',
      endpoint: ''
    };
    return config;
  }

  static async saveConfig(config) {
    await db.put(STORES.SETTINGS, {
      key: 'ai_config',
      ...config,
      updatedAt: new Date().toISOString()
    });
  }

  /**
   * Unified generation method
   */
  static async query(prompt, context = {}) {
    const config = await this.getActiveConfig();

    if (config.provider === 'gemini' && config.apiKey) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${config.model || 'gemini-2.5-flash'}:generateContent?key=${config.apiKey}`;
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are the Cyber Hashira AI Security Mentor. Respond in Persian and English. Never claim to have run local tools. Be concise, precise, and educational.\n\nContext: ${JSON.stringify(context)}\n\nStudent Question: ${prompt}`
              }]
            }]
          })
        });

        if (response.ok) {
          const data = await response.json();
          const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (replyText) {
            return {
              text: replyText,
              provider: 'Google Gemini API',
              isExternal: true
            };
          }
        }
      } catch (err) {
        console.warn('Gemini API call failed, falling back to Local AI Engine:', err);
      }
    }

    // Default Fallback: Built-in Local AI Engine
    const localResult = await LocalAiMentorEngine.askMentor(prompt);
    return {
      text: `${localResult.concept}\n\n💡 **سرنخ فنی:** ${localResult.technicalAdvice}\n\n🛡️ **راهکار امنیتی:** ${localResult.remediation}`,
      provider: 'Cyber Hashira Local Expert Engine (Offline)',
      isExternal: false
    };
  }
}
