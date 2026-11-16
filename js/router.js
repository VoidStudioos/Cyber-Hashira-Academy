/* ==========================================================================
   CYBER HASHIRA ACADEMY — Client-Side Hash Router
   Supports route matching, dynamic params, breadcrumbs & view rendering
   ========================================================================== */

import { state } from './state.js';

class HashRouter {
  constructor() {
    this.routes = new Map();
    this.currentViewInstance = null;
    this.contentContainer = null;
    
    // Bind hashchange listener
    window.addEventListener('hashchange', () => this.handleRoute());
  }

  init(containerSelector = '#view-viewport') {
    this.contentContainer = document.querySelector(containerSelector);
    this.handleRoute();
  }

  register(path, viewHandler) {
    this.routes.set(path, viewHandler);
  }

  navigate(hashPath) {
    window.location.hash = hashPath.startsWith('#') ? hashPath : `#${hashPath}`;
  }

  async handleRoute() {
    const rawHash = window.location.hash.slice(1) || '/dashboard';
    const [pathPart, queryPart] = rawHash.split('?');
    const cleanPath = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;

    let matchedHandler = null;
    let params = {};

    // Match exact or parameterized routes
    for (const [routePattern, handler] of this.routes.entries()) {
      const match = this.matchPattern(routePattern, cleanPath);
      if (match) {
        matchedHandler = handler;
        params = match;
        break;
      }
    }

    if (!matchedHandler) {
      // Fallback to dashboard if route not found
      console.warn(`Route not found for: ${cleanPath}, redirecting to /dashboard`);
      this.navigate('/dashboard');
      return;
    }

    // Parse query params if any
    if (queryPart) {
      const searchParams = new URLSearchParams(queryPart);
      for (const [k, v] of searchParams.entries()) {
        params[k] = v;
      }
    }

    // Update global state
    state.setRoute(cleanPath, params);

    // Render view
    if (this.contentContainer) {
      try {
        if (typeof matchedHandler === 'function') {
          // If view handler is an instance with render()
          const htmlOrElement = await matchedHandler(params);
          if (typeof htmlOrElement === 'string') {
            this.contentContainer.innerHTML = htmlOrElement;
          } else if (htmlOrElement instanceof HTMLElement) {
            this.contentContainer.innerHTML = '';
            this.contentContainer.appendChild(htmlOrElement);
          }
        }
        window.scrollTo(0, 0);
      } catch (err) {
        console.error('Error rendering route:', cleanPath, err);
        this.contentContainer.innerHTML = `
          <div class="card callout-danger" style="margin: 2rem;">
            <h3>خطا در بارگذاری بخش مورد نظر (Routing Error)</h3>
            <p>${err.message || 'مشکلی در بارگذاری رخ داده است.'}</p>
            <button class="btn btn-primary" onclick="window.location.hash = '#/dashboard'">بازگشت به داشبورد</button>
          </div>
        `;
      }
    }
  }

  matchPattern(pattern, actualPath) {
    const patternSegments = pattern.split('/').filter(Boolean);
    const actualSegments = actualPath.split('/').filter(Boolean);

    if (patternSegments.length !== actualSegments.length) {
      return null;
    }

    const params = {};
    for (let i = 0; i < patternSegments.length; i++) {
      const p = patternSegments[i];
      const a = actualSegments[i];
      if (p.startsWith(':')) {
        params[p.slice(1)] = decodeURIComponent(a);
      } else if (p !== a) {
        return null;
      }
    }
    return params;
  }
}

export const router = new HashRouter();
