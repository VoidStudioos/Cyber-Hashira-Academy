/* ==========================================================================
   CYBER HASHIRA ACADEMY — Cyber Hashira Security Toolkit Integration Bridge
   Modular interface for communicating with the separate Cyber Hashira application
   Enforces explicit user authorization before execution (Specification 20)
   ========================================================================== */

import { db } from '../../js/database/db.js';
import { STORES } from '../../js/database/stores.js';
import { AuditService } from '../../js/services/auditService.js';

export class ToolkitClient {
  static toolsRegistry = [
    { id: 'subfinder_scan', name: 'Subdomain Recon Engine', module: 'recon', requiresConsent: true },
    { id: 'nuclei_audit', name: 'Template Vulnerability Scanner', module: 'vuln_scan', requiresConsent: true },
    { id: 'burp_repeater_sync', name: 'Burp Suite Project Synchronization', module: 'interception', requiresConsent: false }
  ];

  /**
   * Request tool execution with explicit consent verification
   */
  static async requestToolExecution(toolId, parameters, userConsentGiven = false) {
    const tool = this.toolsRegistry.find(t => t.id === toolId);
    if (!tool) throw new Error(`Tool ${toolId} not registered in Cyber Hashira Toolkit.`);

    if (tool.requiresConsent && !userConsentGiven) {
      throw new Error(`اجرای ابزار ${tool.name} نیازمند تایید و مجوز صریح کاربر می‌باشد.`);
    }

    // In local-first standalone mode, return simulated verified output or pipe to Local Agent
    await AuditService.log('TOOL_EXECUTION_REQUESTED', {
      toolId,
      parameters,
      consentGiven: userConsentGiven
    });

    return {
      status: 'queued',
      executionId: `exec_${Date.now()}`,
      tool: tool.name,
      message: `Tool execution approved and logged. Target: ${parameters.target || 'local'}`
    };
  }

  static getRegisteredTools() {
    return this.toolsRegistry;
  }
}
