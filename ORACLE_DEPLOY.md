# ☁️ Oracle Cloud Free Tier — Step-by-Step Hosting Guide

Host the XYZ Clinic website on **Oracle Cloud's Always Free tier** — $0/month, forever.
Suitable for: this static site now, and a future backend later (the VM is yours).

---

## 📋 What you get free (Always Free)
- **2 VMs** — e.g. `VM.Standard.E2.1.Micro` (AMD, 1 GB RAM) — plenty for this site
- (Optional) Ampere ARM instances — up to **4 OCPU / 24 GB RAM** total
- **200 GB** block storage, **10 TB** data transfer/month
- Free **reserved public IPs** (attached ones)

> ⚠️ Oracle requires a credit/debit card at signup (small temporary hold, refunded).
> You are only charged if you exceed free limits or upgrade to "Pay As You Go".
> Keep everything marked **Always Free eligible** and you'll never pay.

---

## Step 1 — Create the account (~10 min)
1. **signup.oraclecloud.com** → Start for free
2. Email + password + phone verification
3. Card verification (₹100-ish hold, refunded)
4. **Home region** — India: choose **Mumbai (ap-mumbai-1)** or **Hyderabad (ap-hyderabad-1)**.
   ⚠️ Cannot be changed later. Pick the closest to your clinic for fastest loading.
5. Wait for the confirmation email (5–15 min).

## Step 2 — Create the VM (~10 min)
1. Console → **Compute → Instances → Create instance**
2. Name: `xyz-clinic`
3. Image: **Ubuntu 24.04** (default)
4. Shape → **Change shape** → tick **"Always Free eligible"** → `VM.Standard.E2.1.Micro`
5. Networking: keep default VCN + public subnet
6. **SSH key** — on your computer:
   ```bash
   ssh-keygen -t ed25519 -f ~/.ssh/oracle_xyz -C "xyz-clinic"
   cat ~/.ssh/oracle_xyz.pub
   ```
   Paste the output into **"Paste public keys"**
7. **Create** → note the **public IP** on the instance page.

## Step 3 — Reserve a static IP ⚠️ (do this before connecting your domain)
Ephemeral IPs change on stop/start → domain breaks. Fix:
1. **Networking → Reserved public IPs → Create reserved IP**
2. Instance page → **Attached VNICs** → vNIC → **IPv4 addresses** → Edit → set **Reserved public IP**
3. Keep this IP forever — write it down.

## Step 4 — Open ports 80 & 443
1. **Networking → Virtual cloud networks →** your VCN → **Security List** → Default → **Add ingress rules**
2. Add both:
   | Source CIDR | Protocol | Port |
   |---|---|---|
   | 0.0.0.0/0 | TCP | 80 |
   | 0.0.0.0/0 | TCP | 443 |

## Step 5 — Connect & install Nginx

**Fast path (recommended):** my one-shot bootstrap script does everything below for you —
nginx, certbot, automatic security updates, the CPU keepalive, and the site config:

```bash
# from your computer:
scp -i ~/.ssh/oracle_xyz deploy/setup-server.sh ubuntu@YOUR_PUBLIC_IP:~
scp -i ~/.ssh/oracle_xyz deploy/nginx-xyzclinic.conf ubuntu@YOUR_PUBLIC_IP:~
ssh -i ~/.ssh/oracle_xyz ubuntu@YOUR_PUBLIC_IP 'bash ~/setup-server.sh yourdomain.com'
```

**Manual path:**
```bash
ssh -i ~/.ssh/oracle_xyz ubuntu@YOUR_PUBLIC_IP

# on the server:
sudo apt update && sudo apt upgrade -y
sudo apt install -y nginx
sudo systemctl enable --now nginx
sudo ufw status      # if active: sudo ufw allow 'Nginx Full'
```
Check: open `http://YOUR_PUBLIC_IP` in a browser → Ubuntu default page appears.

## Step 6 — Build & upload the site
On your computer, inside the project:
```bash
cd xyz-clinic
npm install
npm run build                      # → dist/

# upload (one-time ssh key setup happens automatically):
./deploy/deploy.sh ubuntu@YOUR_PUBLIC_IP
```

## Step 7 — Install the Nginx config
```bash
# upload the config:
scp deploy/nginx-xyzclinic.conf ubuntu@YOUR_PUBLIC_IP:~/

# on the server:
sudo mv ~/nginx-xyzclinic.conf /etc/nginx/sites-available/xyzclinic
sudo ln -s /etc/nginx/sites-available/xyzclinic /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```
Visit `http://YOUR_PUBLIC_IP` → **your website is now live.**

## Step 8 — Point your domain (DNS)
At your **registrar** (Hostinger/GoDaddy/BigRock/Namecheap):
| Type | Host | Value |
|---|---|---|
| A | `@` | `YOUR_RESERVED_PUBLIC_IP` |
| CNAME | `www` | `xyzclinic.com` |

Wait 5 min – 48 h → test `http://xyzclinic.com`.

## Step 9 — Free SSL (HTTPS)
```bash
# on the server:
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d xyzclinic.com -d www.xyzclinic.com
```
- Email + agree + choose redirect to HTTPS
- Auto-renewal already configured → verify: `sudo systemctl status certbot.timer`

## Step 10 — Ongoing maintenance
| Task | Command / where |
|---|---|
| Security updates | `sudo apt upgrade -y` (monthly) |
| Content updates | Admin panel → Export JSON → `./deploy/deploy.sh ubuntu@IP` (~30 s) |
| Free-tier usage check | Console → **Governance → Usage reports** |
| Safe reboot | From the Oracle console (Stop → Start) — IP unchanged |

---

## 🛡 Free-tier safeguards (IMPORTANT — do these)

Oracle **reclaims Always Free VMs that sit idle for 7+ days** (they email you first).
A static site uses ~0% CPU, so without safeguards your VM could be taken away.

1. **CPU keepalive** — a cron job that generates light CPU activity every 5 minutes.
   `deploy/setup-server.sh` installs it automatically.
   Manual check: `crontab -l | grep keepalive`
2. **Automatic security updates** — `setup-server.sh` enables `unattended-upgrades`,
   so the OS patches itself. Manual: `sudo dpkg-reconfigure unattended-upgrades`
3. **Uptime monitoring (free)** — uptimerobot.com → monitor `http://YOUR_IP/health`
   (the Nginx config already serves this endpoint). You get an alert before the
   client ever notices downtime.
4. **Monthly check (5 min, part of your retainer):**
   ```bash
   ssh -i ~/.ssh/oracle_xyz ubuntu@YOUR_IP
   sudo apt update && sudo apt upgrade -y   # double-check auto-updates ran
   crontab -l | grep keepalive              # keepalive still scheduled
   df -h                                    # disk not full
   sudo certbot renew --dry-run             # SSL renewal works
   ```

---

## 🛠 Troubleshooting
| Problem | Fix |
|---|---|
| Site unreachable | Security List ingress 80/443 missing? `sudo systemctl status nginx` |
| Domain not loading after 48 h | A record points at the *reserved* IP? Registrar DNS correct? |
| Certbot can't validate domain | DNS must resolve first — wait, then re-run certbot |
| `rsync` permission error | Run deploy script again — it fixes ownership automatically |
| Site loads but old version | Browser cache — hard refresh; or your deploy didn't finish |

---

## 💰 Cost recap
| Item | Cost |
|---|---|
| Oracle Cloud VM + storage + transfer | **₹0/month (Always Free)** |
| Domain | ~₹800–1,200/year |
| SSL (certbot) | **Free** |
| Email (Zoho free tier) | **Free** |
| **Total** | **~₹1,000/year** |
