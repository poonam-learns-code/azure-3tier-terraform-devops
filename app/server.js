const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>3-Tier Azure DevOps App</title>
      <style>
        body { font-family: 'Segoe UI', sans-serif; background: #0f172a; color: #f8fafc; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
        .card { background: #1e293b; padding: 2.5rem; border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.4); text-align: center; max-width: 500px; border: 1px solid #334155; }
        h1 { color: #38bdf8; margin-bottom: 0.5rem; }
        .badge { display: inline-block; background: #0284c7; color: white; padding: 6px 14px; border-radius: 20px; font-size: 0.85rem; margin-top: 1rem; }
        .status { color: #4ade80; font-weight: bold; margin-top: 1rem; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Automated 3-Tier Web App</h1>
        <p>Deployed with <strong>Azure DevOps</strong>, <strong>Terraform</strong> &amp; <strong>Azure App Service</strong></p>
        <div class="badge">CI/CD Pipeline Active</div>
        <p class="status">Status: Healthy | Environment: Production</p>
        <p style="font-size: 0.8rem; color: #94a3b8; margin-top: 1.5rem;">Built by Poonam Yashwant Asatkar</p>
      </div>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});