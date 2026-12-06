const express = require('express');
const http = require('http');

const app = express();
const PORT = process.env.PORT || 3000;

const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:4001';
const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://localhost:4002';

app.use(express.json());

/**
 * Proxy request helper to forward requests to backend microservices.
 */
function proxyRequest(targetBaseUrl, pathPrefix, req, res) {
  const targetPath = req.url.replace(pathPrefix, '') || '/';
  const targetUrl = new URL(targetPath, targetBaseUrl);

  const options = {
    hostname: targetUrl.hostname,
    port: targetUrl.port,
    path: targetUrl.pathname + targetUrl.search,
    method: req.method,
    headers: {
      ...req.headers,
      host: targetUrl.host
    }
  };

  const proxyReq = http.request(options, (proxyRes) => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res, { end: true });
  });

  proxyReq.on('error', (err) => {
    console.error(`[API Gateway] Error connecting to ${targetBaseUrl}:`, err.message);
    res.status(503).json({
      error: 'Service Unavailable',
      message: `Failed to reach backend microservice at ${targetBaseUrl}`,
      details: err.message
    });
  });

  if (['POST', 'PUT', 'PATCH'].includes(req.method) && req.body && Object.keys(req.body).length > 0) {
    const bodyData = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    proxyReq.setHeader('Content-Type', 'application/json');
    proxyReq.setHeader('Content-Length', Buffer.byteLength(bodyData));
    proxyReq.write(bodyData);
    proxyReq.end();
  } else {
    req.pipe(proxyReq, { end: true });
  }
}

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    service: 'API Gateway',
    timestamp: new Date().toISOString()
  });
});

// Proxy routes for Auth Microservice
app.use('/api/auth', (req, res) => {
  proxyRequest(AUTH_SERVICE_URL, '/api/auth', req, res);
});

// Proxy routes for User Microservice
app.use('/api/users', (req, res) => {
  proxyRequest(USER_SERVICE_URL, '/api/users', req, res);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`[API Gateway] Server running on port ${PORT}`);
    console.log(`  -> Auth Service target: ${AUTH_SERVICE_URL}`);
    console.log(`  -> User Service target: ${USER_SERVICE_URL}`);
  });
}

module.exports = app;
