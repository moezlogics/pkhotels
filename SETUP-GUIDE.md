# PakHotels: setup guide

Ye wo cheezein hain jo code mein tayyar hain magar chalne ke liye aapki taraf se ek key ya account chahiye.
Har step ke baad server par sirf API restart karni hai: `pm2 restart pakhotels-api`.

Server par env file: `/home/pakhotelspk/htdocs/pakhotels.pk/apps/api/.env`.
PC par iski copy: `apps/api/.env` (aapke PC par, isme live values hain). Is file ko git mein nahi daalna; badlav ke baad server par copy karein.

## Status

| Cheez | Haal | Aapko kya karna hai |
|---|---|---|
| Push notifications (nayi booking ka alert) | Keys ban kar env file mein daal di gayi hain | Nayi env file server par copy karein |
| Forgot password (email) | Code tayyar hai | SMTP account ki 5 values daalein (step 2) |
| Google se login | Code tayyar hai | Google ki 2 keys daalein (step 1) |
| Discord alerts (admin ke liye) | Optional | Webhook URL (step 4) |
| AI photo check / listing check | Optional | OpenAI key (step 5) |

Jab tak Google ya SMTP ki keys nahi hongi, site khud sambhal leti hai: Google ka button chhupa rehta hai,
aur "Forgot password" page guest ko "Contact us" ka raasta dikhata hai. Koi toota hua button nahi dikhta.

## 1. Google se login

1. https://console.cloud.google.com par jayen, upar se naya project banayen (naam: PakHotels).
2. **APIs & Services > OAuth consent screen**
   - User type: **External**
   - App name: PakHotels, support email: aapka email
   - Authorized domain: `pakhotels.pk`
   - Scopes mein sirf `email` aur `profile` (ye default hain)
   - Aakhir mein **Publish app** dabayen. Status "In production" hona chahiye, warna sirf test users login kar payenge.
3. **APIs & Services > Credentials > Create credentials > OAuth client ID**
   - Application type: **Web application**
   - Authorized JavaScript origins: `https://pakhotels.pk`
   - Authorized redirect URIs: `https://pakhotels.pk/api/auth/google/callback`
4. Jo **Client ID** aur **Client secret** mile, env file mein daalein:
   ```
   GOOGLE_CLIENT_ID=...apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=...
   GOOGLE_CALLBACK_URL=https://pakhotels.pk/api/auth/google/callback
   ```
5. `pm2 restart pakhotels-api`. Login page par "Continue with Google" khud aa jayega.

Local par test karna ho to isi client mein ye bhi add kar sakte hain:
origin `http://localhost:<web port>` aur redirect `http://localhost:<api port>/api/auth/google/callback`.

## 2. Forgot password (email)

Koi bhi SMTP account chalega. Teen aasaan options:

- **Hostinger / domain ka email** (behtar, kyunki email aapke domain se jayegi):
  hPanel > Emails mein `no-reply@pakhotels.pk` banayen, phir
  `SMTP_HOST=smtp.hostinger.com`, `SMTP_PORT=465`, `SMTP_USER=no-reply@pakhotels.pk`, `SMTP_PASS=<us mailbox ka password>`
- **Zoho Mail** (free plan): `SMTP_HOST=smtp.zoho.com`, `SMTP_PORT=465`, user/pass Zoho mailbox ka.
- **Gmail**: Google account par 2-Step Verification on karein, phir https://myaccount.google.com/apppasswords se
  16 harf ka "App password" banayen. `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER=aapka@gmail.com`, `SMTP_PASS=<app password>`.
  (Gmail din mein taqreeban 500 emails tak theek hai.)

Env file mein:
```
SMTP_HOST=
SMTP_PORT=465
SMTP_USER=
SMTP_PASS=
MAIL_FROM="PakHotels <no-reply@pakhotels.pk>"
```
`pm2 restart pakhotels-api`, phir `/forgot-password` par apna email daal kar check karein ke email aati hai.
Email na aaye to `pm2 logs pakhotels-api --lines 50` mein "Could not send" wali line dekhein.

Domain ke email ke liye DNS mein SPF record (aksar hosting wale khud daal dete hain) hona chahiye, taake email spam mein na jaye.

## 3. Push notifications

`VAPID_PUBLIC_KEY` aur `VAPID_PRIVATE_KEY` env file mein daal di gayi hain. Bas:
1. Nayi env file server par copy karein.
2. `pm2 restart pakhotels-api`
3. Dashboard > Notifications mein "Turn on" daba kar apne phone par test karein.

In keys ko baad mein na badlein: badalne se pehle se subscribe kiye hue log notifications khona shuru kar denge.

## 4. Discord alerts (optional)

Admin ko nayi listing, payment aur booking ki khabar Discord par chahiye to:
Discord server > channel settings > Integrations > Webhooks > New webhook > Copy URL, phir
`DISCORD_WEBHOOK_URL=<url>` aur `pm2 restart pakhotels-api`.

## 5. OpenAI (optional)

Photo aur listing ki AI jaanch ke liye: https://platform.openai.com/api-keys se key banayen,
`OPENAI_API_KEY=<key>` daalein. Iska kharcha OpenAI account par aata hai; khali chhorne se site normal chalti hai.

## Deploy (har update ke baad)

```bash
cd /home/pakhotelspk/htdocs/pakhotels.pk
git pull
npm ci
NODE_OPTIONS=--max-old-space-size=6144 npm run build
pm2 restart pakhotels-api pakhotels-web
```
