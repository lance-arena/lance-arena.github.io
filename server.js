const http = require('http');
const fs = require('fs');
const path = require('path');
const port = process.env.PORT || 3000;
const file = path.join(__dirname, 'index.html');
const favicon = path.join(__dirname, 'favicon.svg');
http.createServer((req, res) => {
  if (req.url === '/favicon.svg') { return fs.readFile(favicon, (e,d)=>{ if(e){res.writeHead(404);return res.end();} res.writeHead(200,{'Content-Type':'image/svg+xml','Cache-Control':'public, max-age=86400'}); res.end(d); }); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(500); return res.end('error'); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' });
    res.end(data);
  });
}).listen(port, () => console.log('listening on ' + port));
