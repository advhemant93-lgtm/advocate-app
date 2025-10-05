# Frontend patch

Files in this patch are meant to be copied into your React app's src/ folder.

1. Install dependencies: none required beyond React. Configure REACT_APP_API_BASE (optional).
2. Usage: Start React app. Login using /auth/login credentials (e.g., partner@example.com / pass123 if seeded).
3. Receipts: Fees page downloads PDF via /fees/:id/receipt using stored JWT.

Notes:
- For direct S3 uploads you must implement backend endpoint /uploads/signed that returns { url, key } for PUT uploads.
- This patch uses localStorage for token and user profile.
