/* ==========================================================================
   CYBER HASHIRA ACADEMY — Interactive Vulnerability Sandboxes Engine
   In-memory execution sandboxes for realistic safe hands-on exploit testing
   ========================================================================== */

export class InteractiveSandboxes {
  /**
   * 1. SQL Injection Engine Simulator
   */
  static runSQLi(input) {
    const raw = (input || '').trim();
    if (!raw) {
      return {
        status: 200,
        data: [
          { id: 1, name: 'Cyber Hashira Tactical Pen', category: 'gear', price: '$25' },
          { id: 2, name: 'Hardware Security Key (FIDO2)', category: 'hardware', price: '$55' },
          { id: 3, name: 'Wi-Fi Pinecone Audit Adapter', category: 'gear', price: '$89' }
        ]
      };
    }

    // Check for syntax break
    if (raw === "'" || raw.endsWith("'")) {
      return {
        status: 500,
        error: "SQLSTATE[42000]: Syntax error or access violation: 1064 You have an error in your SQL syntax near ''' at line 1"
      };
    }

    // Check for ORDER BY probe
    const orderMatch = raw.match(/order\s+by\s+(\d+)/i);
    if (orderMatch) {
      const colNum = parseInt(orderMatch[1], 10);
      if (colNum > 3) {
        return {
          status: 500,
          error: `SQLSTATE[42S22]: Column not found: 1054 Unknown column '${colNum}' in 'order clause'`
        };
      } else {
        return {
          status: 200,
          message: `Query ordered successfully by column ${colNum}. (Table has 3 columns)`
        };
      }
    }

    // Check for UNION SELECT extraction
    const unionMatch = raw.match(/union\s+select\s+(.+?)--/i);
    if (unionMatch) {
      const projection = unionMatch[1].trim();
      const parts = projection.split(',').map(s => s.trim());
      if (parts.length !== 3) {
        return {
          status: 500,
          error: "SQLSTATE[21000]: The used SELECT statements have a different number of columns"
        };
      }

      // Check if querying flag_store
      if (raw.toLowerCase().includes('flag_store')) {
        return {
          status: 200,
          data: [
            { id: 1, name: 'Standard Catalog Item', category: 'gear', price: '$25' },
            { id: 'FLAG', name: 'CH-FLAG{SQLI_UN10N_M4ST3RY_772}', category: 'CONFIDENTIAL_DB_STORE', price: 'EXTRACTED' }
          ],
          flagExtracted: 'CH-FLAG{SQLI_UN10N_M4ST3RY_772}'
        };
      }

      return {
        status: 200,
        data: [
          { id: parts[0], name: parts[1], category: parts[2], price: 'REFLECTED' }
        ]
      };
    }

    return {
      status: 200,
      data: [
        { id: 1, name: `Filtered by: ${raw}`, category: raw, price: '$0' }
      ]
    };
  }

  /**
   * 2. XSS Sandbox Evaluator
   */
  static runXSS(input) {
    const raw = (input || '').trim();
    // Simulate attribute breakout or direct script injection
    const hasBreakout = raw.includes('"') && (raw.toLowerCase().includes('onfocus') || raw.toLowerCase().includes('onload') || raw.toLowerCase().includes('onerror'));
    const hasScriptTag = raw.toLowerCase().includes('<script') || raw.toLowerCase().includes('<svg') || raw.toLowerCase().includes('<img');

    if (hasBreakout || hasScriptTag) {
      return {
        success: true,
        renderedHtml: `<input type="text" value="${raw}">`,
        flag: 'CH-FLAG{XSS_D0M_C0NT3XT_391}',
        message: 'رویداد کلاینت با موفقیت فعال شد و کانتکست شکسته شد!'
      };
    }

    return {
      success: false,
      renderedHtml: `<input type="text" value="${raw}">`,
      message: 'ورودی هنوز درون صفت value محبوس است و کدی اجرا نشد.'
    };
  }

  /**
   * 3. IDOR REST API Simulator
   */
  static runIDOR(docId) {
    const id = String(docId).trim();
    if (id === '101') {
      return {
        status: 200,
        documentId: 101,
        owner: 'User A (HashiraStudent)',
        title: 'Trainee Lab Notes',
        classification: 'Internal',
        content: 'Normal study notes for Rank 2 Apprentice path.'
      };
    }

    if (id === '999') {
      return {
        status: 200,
        documentId: 999,
        owner: 'Executive Administrator (Root)',
        title: 'Confidential Security Audit & Master Key Vault',
        classification: 'RESTRICTED_TOP_SECRET',
        content: 'Executive strategic documents for Q4 penetration testing plan.',
        secretFlag: 'CH-FLAG{ID0R_B0LA_0WN3RSH1P_512}',
        alert: 'BOLA/IDOR Flaw Confirmed: Unauthorized cross-tenant document read!'
      };
    }

    return {
      status: 404,
      error: `Document with ID ${id} not found.`
    };
  }

  /**
   * 4. Command Injection Sandbox
   */
  static runCmdi(input) {
    const raw = (input || '').trim();
    if (!raw) return { output: 'Usage: ping -c 1 [HOST]' };

    // Check for metacharacters
    if (raw.includes(';') || raw.includes('|') || raw.includes('&&')) {
      if (raw.toLowerCase().includes('cat') && (raw.includes('/etc/hashira_secret') || raw.includes('secret'))) {
        return {
          output: `PING 127.0.0.1 (127.0.0.1) 56(84) bytes of data.\n64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.032 ms\n--- 127.0.0.1 ping statistics ---\n1 packets transmitted, 1 received, 0% packet loss\n[EXEC]: cat /etc/hashira_secret\nCH-FLAG{CMD_1NJ3CT10N_RCE_881}\nuid=0(root) gid=0(root) groups=0(root)`,
          flag: 'CH-FLAG{CMD_1NJ3CT10N_RCE_881}'
        };
      }
      if (raw.toLowerCase().includes('whoami') || raw.toLowerCase().includes('id')) {
        return {
          output: `PING 127.0.0.1 ...\nuid=33(www-data) gid=33(www-data) groups=33(www-data)`
        };
      }
    }

    return {
      output: `PING ${raw} (${raw}) 56(84) bytes of data.\n64 bytes from ${raw}: icmp_seq=1 ttl=64 time=0.045 ms\n--- ${raw} ping statistics ---\n1 packets transmitted, 1 received, 0% packet loss`
    };
  }

  /**
   * 5. JWT Algorithm Confusion / None Simulator
   */
  static runJWTTamper(tokenString) {
    try {
      const parts = tokenString.trim().split('.');
      if (parts.length < 2) {
        return { valid: false, error: 'Malformed JWT structure: must contain header and payload.' };
      }

      const headerJson = JSON.parse(atob(parts[0]));
      const payloadJson = JSON.parse(atob(parts[1]));

      const isNone = headerJson.alg && headerJson.alg.toLowerCase() === 'none';
      const isAdmin = payloadJson.role === 'admin';

      if (isNone && isAdmin) {
        return {
          valid: true,
          unlockedRole: 'admin',
          message: 'None algorithm accepted! Signature check bypassed.',
          flag: 'CH-FLAG{JWT_ALG_C0NFUS10N_994}'
        };
      }

      return {
        valid: false,
        header: headerJson,
        payload: payloadJson,
        message: 'Token processed, but does not satisfy admin privilege escalation criteria.'
      };
    } catch (e) {
      return { valid: false, error: `Base64 / JSON decode error: ${e.message}` };
    }
  }

  /**
   * 6. SSRF Cloud Metadata Simulator
   */
  static runSSRF(urlInput) {
    const raw = (urlInput || '').trim();
    if (!raw) return { error: 'Missing target URL parameter.' };

    const lower = raw.toLowerCase();
    
    // Naive local check bypassable by decimal / link-local metadata
    if (lower.includes('127.0.0.1') || lower.includes('localhost')) {
      return {
        status: 403,
        error: 'Forbidden: Access to localhost or loopback IP addresses is blocked by security filter.'
      };
    }

    // Check for Link-Local Cloud Metadata or Decimal IP
    if (lower.includes('169.254.169.254') || lower.includes('2130706433') || lower.includes('017700000001')) {
      return {
        status: 200,
        target: raw,
        fetchedContent: {
          service: 'Amazon EC2 Instance Metadata Service (IMDSv1)',
          instanceId: 'i-0ab839f29104c81a',
          amiId: 'ami-09d95fab7bf3776ff',
          securityRole: 'CyberHashira-Production-Vault-Role',
          iamCredentials: {
            AccessKeyId: 'ASIAQEXAMPLESECRETKEY',
            SecretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
            Token: 'AQoDYXdzEJr1...EXAMPLETOKEN...',
            Expiration: '2027-12-31T23:59:59Z',
            Flag: 'CH-FLAG{SSRF_CL0UD_M3TADATA_631}'
          }
        },
        flag: 'CH-FLAG{SSRF_CL0UD_M3TADATA_631}'
      };
    }

    return {
      status: 200,
      target: raw,
      fetchedContent: `<!-- Simulated HTML response from ${raw} -->\n<html><body><h1>Public Page Sample</h1></body></html>`
    };
  }
}
