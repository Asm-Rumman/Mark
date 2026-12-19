# Islamic Aid Bangladesh: new homepage

A fast, mobile-friendly homepage in English, Türkçe, العربية and বাংলা, with a one-click language button.
It is a plain static website (HTML, CSS, JavaScript). No server, database or build step is needed.

## What is in this folder

```
index.html        The page (English text is written here, other languages load from i18n.js)
css/style.css     All colors, fonts and layout. Colors are at the top, in :root
js/i18n.js        ALL translations. Edit text here (keep the keys, change only the text)
js/main.js        Language button, donation card, mobile menu
images/logo.svg   Placeholder logo. Replace it with your real logo
```

## 1. Before you publish (checklist)

1. **Payment details.** In `index.html`, find the yellow note `[ADD BANK ACCOUNT / bKash / ONLINE PAYMENT DETAILS HERE]`
   (key `payNote` in `js/i18n.js`, plus the comment in `index.html`). Replace it with your real bank account,
   bKash number or payment link in all four languages. Donors leave when they cannot see how to pay.
2. **Photos.** Add these files to the `images/` folder (JPG, under 300 KB each is best):
   - `qurbani-field.jpg` (landscape, about 1200x900)
   - `news-1.jpg`, `news-2.jpg`, `news-3.jpg` (16:9, about 800x450)
   Until you add them, soft green blocks show instead.
3. **Logo.** Replace `images/logo.svg` with your real logo. If it is a PNG, save it as `images/logo.png` and change the
   two places in `index.html` that say `images/logo.svg`.
4. **Language review.** Ask a native speaker of Turkish, Arabic and Bangla to read `js/i18n.js` once.
5. **Management approval.** This is the organization's official site. Get the chairman's or executive director's OK first.

## 2. Important: the links to your old pages

The program, Donate, news and footer links point to your current site, for example
`https://islamicaidbd.org/donate-zakat/`. That works while the old site stays live at that address.

- **Safest plan:** publish this new homepage first on a free test address or on a subdomain such as
  `new.islamicaidbd.org`. The old site keeps working. Share the link with your team and collect feedback.
- **If you later want this to replace `islamicaidbd.org` itself:** the old WordPress site must move to another
  address first (for example `old.islamicaidbd.org`, which your hosting provider can set up), otherwise the old
  inner pages disappear and every link breaks. After it moves, run this in the site folder to update all links:

  ```
  sed -i 's#https://islamicaidbd.org/#https://old.islamicaidbd.org/#g' index.html
  ```
  (On Windows without sed, open `index.html` in a text editor and use Find and Replace.)
- Long term, the cleanest fix is to build the remaining pages (About, Programs, Donate, Contact) in this same style.

## 3. Publish it (choose ONE)

### Option A: Netlify drag and drop (easiest, free, about 2 minutes)

1. Go to https://app.netlify.com/drop and sign in (a free account is fine).
2. Drag the whole `iab-site` folder (the one containing `index.html`) onto the page.
3. Netlify gives you an address like `something-random.netlify.app`. Open it and test on your phone.
4. Site configuration > Change site name to something readable, for example `islamicaid-bd.netlify.app`.
5. To update later, open the site's Deploys tab and drag the folder again.

### Option B: GitHub Pages (free, good if you already use GitHub)

1. On GitHub, create a new repository, for example `iab-website`. Keep it public.
2. Upload the files (Add file > Upload files) or use git:
   ```
   cd iab-site
   git init
   git add .
   git commit -m "New homepage"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/iab-website.git
   git push -u origin main
   ```
3. Repository Settings > Pages. Under Build and deployment choose Deploy from a branch, branch `main`, folder `/ (root)`, then Save.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/iab-website/`.

## 4. Use your own domain (optional)

Decide the address first. A subdomain such as `new.islamicaidbd.org` is the safe choice (see section 2).
You need access to the place where the domain's DNS is managed. That is usually the domain registrar or the
company hosting the current WordPress site. If someone else manages it, send them the records below.

**Netlify**
1. Site configuration > Domain management > Add a domain, and enter `new.islamicaidbd.org`.
2. At your DNS provider, add a **CNAME** record: name `new`, value `your-site-name.netlify.app`.
3. For a bare domain such as `islamicaidbd.org` (only when you are ready to replace the old site), add an **A** record
   for `@` pointing to `75.2.60.5`, or an ALIAS/ANAME record to `apex-loadbalancer.netlify.com` if your provider supports it.
   Netlify shows the exact values for your site under "Check DNS configuration".
4. Wait up to 24 hours. Netlify then issues the free HTTPS certificate automatically.

**GitHub Pages**
1. Repository Settings > Pages > Custom domain, enter the domain, Save. Do this before changing DNS.
2. For a subdomain, add a **CNAME** record pointing to `YOUR-USERNAME.github.io`.
3. For a bare domain, add four **A** records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
4. When the check passes, tick Enforce HTTPS.

## 5. Editing the site later

- **Change wording:** edit `js/i18n.js`. Every line looks like `"key": "text"`. Change only the text.
  The English text also appears inside `index.html`, so change both if you want them to match for search engines.
- **Change colors:** edit the values at the top of `css/style.css` (the `:root` block).
- **Add a language:** copy one language block in `js/i18n.js`, translate it, add a button in `index.html`
  (`<button data-lang="xx">`) and add the code to the `LANGS` list in `js/main.js`.
- **Test on your computer:** open `index.html` by double-clicking it, or run `python3 -m http.server` in this folder
  and visit http://localhost:8000.

## 6. Good to know

- The donation card on the page sends a pre-filled email to `islamicaidbd@yahoo.com`. It does not take payments.
  For online payments you will need a payment provider that works in Bangladesh (a bank gateway, SSLCommerz, bKash
  merchant, or Stripe/PayPal for overseas donors). A free first step is Netlify Forms for pledge forms.
- Use an email address on your own domain (for example `info@islamicaidbd.org`) instead of Yahoo. It looks more
  trustworthy to donors. Search for `islamicaidbd@yahoo.com` in `index.html` and `js/main.js` to change it.
- The page remembers the visitor's language choice and opens in their browser language when it is one of the four.
