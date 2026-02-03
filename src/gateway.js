// x-alerter/src/gateway.js
const http = require('http');
const opentelemetry = require("@opentelemetry/api");

const meter = opentelemetry.metrics.getMeter('x-alerter-gateway');
const gauges = {};

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/report') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const { metric, value, tags } = JSON.parse(body);
        
        if (!metric || typeof value !== 'number') {
          throw new Error('Missing metric name or invalid value');
        }

        if (!gauges[metric]) {
          gauges[metric] = meter.createGauge(metric);
        }

        gauges[metric].record(value, tags || {});
        
        console.log(`[Gateway] Received external signal: ${metric}=${value}`, tags || '');
        res.writeHead(200);
        res.end('Metric recorded');
      } catch (e) {
        res.writeHead(400);
        res.end(e.message);
      }
    });
  } else {
    res.writeHead(404).end();
  }
});

const PORT = process.env.GATEWAY_PORT || 18080;
server.listen(PORT, () => {
  console.log(`[Gateway] Listening for external signals on port ${PORT}`);
});
