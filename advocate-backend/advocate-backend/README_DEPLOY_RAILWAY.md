# Railway Deployment (quick steps)

1. Install Railway CLI and login: `npm i -g railway && railway login`.
2. Create a new Railway project: `railway init` or `railway up` in repository root.
3. Add Postgres plugin in Railway dashboard or via CLI: `railway add plugin postgres`.
4. Set environment variables in Railway project settings (the same as .env.example). Key names:
   - DATABASE_URL
   - JWT_SECRET
   - AWS_ACCESS_KEY_ID
   - AWS_SECRET_ACCESS_KEY
   - AWS_S3_BUCKET
   - AWS_REGION
   - TWILIO_ACCOUNT_SID
   - TWILIO_AUTH_TOKEN
   - TWILIO_FROM_NUMBER
5. Deploy: `railway up` (will build Dockerfile). Railway provides a public URL.

Notes:
- For PDF generation (puppeteer) ensure the Docker image has necessary libs; the provided Dockerfile uses node:18-alpine — you may need to use the official puppeteer image or add dependencies for Chromium.
- Use Railway's secrets manager for production.
