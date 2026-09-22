# 🚀 Deployment Guide — XYZ Clinic Website

Complete, beginner-friendly steps to get the website live on your own domain.
Total cost: **~₹800–1,200 per year** (domain only — hosting, SSL and email are free).

---

## Part A — Buy a domain

1. Pick a registrar (any of these work in India):
   | Registrar | Notes |
   |---|---|
   | **Hostinger** | cheapest first year, bundles hosting + email |
   | **GoDaddy India** | most popular, good support |
   | **BigRock** | Indian company, INR billing |
   | **Namecheap** | reliable, free WHOIS privacy |
2. Search for your name (e.g. `xyzclinic.com`). Prefer **.com**; `.in` is a cheaper alternative.
3. At checkout:
   - ✅ **Auto-renew ON** (never lose your domain)
   - ✅ **WHOIS privacy ON** (hides your personal details)
   - ❌ Skip all upsells — domain protection, SSL, hosting, email, website builder
4. You'll get login details for your **registrar dashboard** — this is where DNS is controlled (Part C).

---

## Part B — Free hosting (Netlify)

### Option 1: Drag & drop (fastest — no account needed)
1. On your computer, open the project folder and build it:
   ```bash
   cd xyz-clinic
   npm install
   npm run build
   ```
2. A `dist/` folder appears in the project.
3. Go to **https://app.netlify.com/drop**
4. Drag the `dist/` folder onto the page.
5. Done! You get a URL like `https://xyzclinic.netlify.app` — your site is now live on the internet.
6. Click the Netlify logo → your site's **Site settings** to continue with the domain.

### Option 2: Connect GitHub (auto-deploys on every change)
1. Create a free account at github.com and create a new repository.
2. Upload the project folder (or use `git push` if you're comfortable).
3. On Netlify: **Add new site → Import from Git → GitHub** → pick the repo.
4. Netlify reads `netlify.toml` automatically: it runs `npm run build` and publishes `dist/`.
5. From now on, every push to GitHub = new version live in ~1 minute.

> **Tip:** the admin panel changes you make are stored in your browser (localStorage).
> To make them permanent for all visitors: edit in the Admin panel → **Export JSON** →
> replace the files in `src/data/` → rebuild & redeploy.

---

## Part C — Connect your domain (DNS)

1. On Netlify: open your site → **Domain management → Add a custom domain** → type `xyzclinic.com`.
2. Netlify will show you the DNS records to add. Copy them.
3. Go to your **registrar dashboard** (where you bought the domain) → **DNS / Name servers** section. Typical records:
   | Type | Host/Name | Value |
   |---|---|---|
   | `A` | `@` (or blank) | `75.2.60.5` |
   | `CNAME` | `www` | `xyzclinic.netlify.app` |
   *(Use the exact values Netlify shows you — they may differ.)*
4. Wait for DNS to spread: from a few minutes up to 48 hours (usually under an hour).
5. Netlify **automatically issues a free SSL certificate** (https + 🔒). No action needed.
6. Test: visit `https://xyzclinic.com` and `https://www.xyzclinic.com` — both should load.

> **Alternative (Vercel):** same flow — Vercel dashboard → Project → Domains → add domain, it tells you the records.
> **Alternative (Cloudflare):** optionally move your domain's nameservers to Cloudflare for extra speed/security — more advanced, not required.

---

## Part D — Professional email (care@xyzclinic.com)

### Free: Zoho Mail
1. Create an account at **zoho.com/mail** → **Add domain** → enter `xyzclinic.com`.
2. Zoho gives you DNS records to add at your registrar (usually a `TXT` record to prove ownership, plus `MX` records for mail).
3. Wait for verification, then create your mailbox: `care@xyzclinic.com`.
4. Use Zoho's app or connect it to Gmail's "Send mail as" for a familiar inbox.

### Paid: Google Workspace (~₹180–250/user/month)
- workplace.google.com → set up `care@xyzclinic.com` with a full Gmail inbox, Calendar, Meet.
- You'll add similar DNS records (MX + TXT) at your registrar.

### Free & simplest: email forwarding
- Many registrars offer free forwarding (e.g. `care@xyzclinic.com → your@gmail.com`).
- Fine for now; upgrade to Zoho when you're ready.

---

## Part E — Analytics & Google visibility (free)

1. **Google Analytics 4** — analytics.google.com → create property → copy the **Measurement ID** (starts with `G-`). Send it to me and I'll add the tracking code to `index.html`, rebuild, redeploy.
2. **Google Search Console** — search.google.com/search-console → add your domain → verify (easiest: DNS TXT record or the HTML file method) → submit `https://xyzclinic.com/sitemap.xml` (I'll generate a sitemap for you once the domain is live).
3. **Google Business Profile** — business.google.com → create listing:
   - Category: **Dentist**
   - Add phone, hours, address, photos
   - Website: `https://xyzclinic.com`
   - This is how patients find you via "dentist near me"
4. **WhatsApp Business app** — install on the clinic phone, add your treatments catalog and quick replies. Appointment requests from the website land here.

---

## Part F — Final launch checklist

- [ ] Real clinic name, WhatsApp number, phone, email, address in `src/data/siteConfig.json`
- [ ] Real Google Maps embed (search your clinic in Google Maps → Share → Embed map → paste into `siteConfig.json → mapEmbedUrl`)
- [ ] Real photos in `public/images/` (replace AI placeholders) — update paths in JSON
- [ ] Real doctors, treatments, prices, testimonials
- [ ] Test booking form on your phone → WhatsApp message arrives correctly
- [ ] Page `<title>` & meta description updated in `index.html`
- [ ] Domain + SSL working (`https://xyzclinic.com`)
- [ ] Email forwarding/Zoho set up
- [ ] Google Analytics + Search Console + Business Profile
- [ ] Deploy once more with all final content

---

## Ongoing maintenance (5 minutes/month)

| Task | When |
|---|---|
| Renew domain | Once a year (auto-renew on) |
| Edit treatments/prices/hours | Admin panel at `xyzclinic.com/#/admin` → Export JSON → commit & redeploy |
| Add new photos | Drop into `public/images`, update JSON, rebuild, redeploy |
| Check analytics | Monthly — see which treatments patients search for |

---

## Useful commands

```bash
cd xyz-clinic
npm run dev          # preview locally at http://localhost:5173
npm run build        # create production build in dist/
npm run preview      # test the production build locally
```

---

## If you hit a wall

1. **Domain not loading after 48h?** → Check the A/CNAME records at your registrar, and that they exactly match what Netlify asked for.
2. **SSL not active?** → Netlify: Domain management → HTTPS → "Verify DNS configuration".
3. **Emails not arriving?** → MX records at registrar + wait 24h for propagation.
4. **Anything else** → paste the error here and I'll help you fix it.
