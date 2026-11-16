# Cyber Hashira Academy — Deployment Guide

## 1. Local Deployment (Standalone)
The application requires zero compilation and can be served with any static web server:

### Python 3
```bash
python -m http.server 3000
```

### Node.js
```bash
npx serve -s . -l 3000
```

## 2. Docker Deployment
A lightweight `nginx:alpine` container can host the platform:
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 3. GitHub Pages Deployment
1. Push the repository to GitHub: `https://github.com/VoidStudioos/Cyber-Hashira-Academy`.
2. Go to Repository Settings -> Pages.
3. Select Source: `Deploy from a branch` -> `main` / `master` (root `/`).
4. Save. The platform will be live globally with full client-side IndexedDB persistence!
