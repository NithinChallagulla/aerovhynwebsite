# Aerovhyn Private Limited

Use Node 22+, npm ci, then npm run dev. Run npm run lint, npx tsc -p tsconfig.app.json and npm run build before deployment. Use npm run preview to inspect production output.

Publish the contents of dist at the domain root on aerovhyn.in. The build creates route directories with page metadata, robots.txt and sitemap.xml from src/meta.json. Serve directory index files and preserve query strings. No automated publishing workflow is included.

To enable EmailJS supply VITE_EMAIL_SERVICE, VITE_EMAIL_TEMPLATE and VITE_EMAIL_PUBLIC_KEY at build time in .env.local or hosting settings. These browser identifiers are public. Never use a private key. Configure the template with from_name, from_email, subject and message. Restrict allowed origins in EmailJS. Without configuration the form opens a prefilled email draft for the visitor to send.

The command system image depicts previous project work. Confirm individual CDMP releases and deployment details with engineering before changing roadmap claims.
