# ▲ Deploy to Vercel — Step-by-Step (Easy Way)

Host the XYZ Clinic website on **Vercel's free tier** — ₹0/month, SSL automatic,
no servers to maintain. Total project cost: only your domain (~₹1,000/yr).

---

## Before you start
- ✅ Vercel account → create it with the **client's email** (Model B: client owns it,
  you manage it as admin)
- ✅ Hostinger domain (or any registrar — the steps are identical)
- ⏱ Total time: ~15 minutes + up to 48h DNS wait

---

## Path A — Easiest (no code tools needed, ~5 min)

**1. Get the built website**
- I've already built it for you: download **`xyz-clinic-vercel-deploy.zip`** from the
  workspace and unzip it. It contains the ready-to-publish `dist/` folder.
- *(Or build it yourself later: `cd xyz-clinic` → `npm install` → `npm run build`)*

**2. Create your Vercel account**
- Go to **vercel.com** → **Sign Up** → **Continue with GitHub / Google / Email**
- Use the client's email. Confirm the verification email.

**3. Upload**
- Go to **https://vercel.com/new**
- Click the **upload area** ("Deploy without Git" / drag & drop zone)
- Drag the `dist/` folder (or the whole unzipped project folder) into it
- Vercel detects it → click **Deploy**
- Wait ~30 seconds → you get **`https://xyz-clinic.vercel.app`** 🎉

---

## Path B — With GitHub (recommended: auto-updates forever)

Best for when the client wants changes: edit → save → site updates automatically.

**1. Create a GitHub account** — github.com → sign up with the client's email

**2. Create a repository**
- Click **+** (top right) → **New repository** → name it `xyz-clinic` → **Create repository**
- On the empty repo page: **"uploading an existing file"** → drag the whole
  `xyz-clinic` project folder (all files **except** `node_modules` and `dist`) into the
  upload box → **Commit changes**

**3. Import to Vercel**
- **vercel.com/new** → **Import Git Repository** → connect GitHub → pick `xyz-clinic`
- Framework: **Vite** (auto-detected) → click **Deploy**
- Vercel runs `npm run build` itself — no software needed on your computer
- ~1 minute later: **`https://xyz-clinic.vercel.app`** is live

**4. Future updates = 1 click**
- Edit content (admin panel → Export JSON → replace files) → push to GitHub
  (or re-upload files) → Vercel auto-rebuilds. Done.

---

## Connect your Hostinger domain

**1. Add the domain in Vercel**
- Vercel dashboard → your project → **Settings → Domains**
- Type `xyzclinic.com` → **Add** → also add `www.xyzclinic.com`
- Vercel shows you the exact DNS records it needs — **copy them**

**2. Add the records at Hostinger**
- Log in to **hPanel** → **Domains** → your domain → **DNS / Nameservers** → **DNS Zone Editor**
- Add (use the exact values Vercel showed — typically):

| Type | Host/Name | Value |
|---|---|---|
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com` |

- Delete any old default `A` records that point elsewhere (e.g. parking page IPs)

**3. Wait & verify**
- DNS spreads in 5 minutes – 48 hours (usually under 1 hour)
- Vercel **auto-issues the SSL certificate** (the 🔒) — nothing to configure
- Test `https://xyzclinic.com` and `https://www.xyzclinic.com`

---

## Optional free extras (2 minutes each)

| Extra | How |
|---|---|
| **Web Analytics** | Vercel → project → **Analytics** → Enable (free tier) |
| **Custom email** | Zoho Mail free tier → add their DNS records at Hostinger |
| **Monitoring** | Vercel dashboard shows uptime; add UptimeRobot for alerts |
| **Password-protect** | Settings → **Protection** (free for previews) |

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Domain not loading after 48h | Check records at Hostinger match Vercel's exactly; remove old A records |
| "DNS not configured" in Vercel | Wait — propagation takes time; re-check after 1h |
| SSL shows "pending" | Just wait; Vercel retries automatically once DNS resolves |
| Site loads but old content | Hard refresh (Ctrl+Shift+R); then verify GitHub push completed |
| Emails not working | MX records at Hostinger → wait 24h |

---

## Cost recap
| Item | Cost |
|---|---|
| Vercel hosting, CDN, SSL, analytics | **₹0** |
| Domain (Hostinger) | ~₹600–1,500/yr |
| Email (Zoho) | **₹0** |
| **Total** | **~₹1,000/yr** |

---

## Reminders
- The website's sample content (clinic name, WhatsApp number, doctors, prices) is
  still placeholder — send me the real details and I'll update everything before
  your first public deploy.
- Admin-panel edits live in the browser (localStorage). For public changes:
  Edit → **Export JSON** → replace files in `src/data/` → redeploy.
