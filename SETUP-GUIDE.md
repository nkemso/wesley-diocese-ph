# Diocese of Wesley, Port Harcourt: website setup guide

This package is a complete static website. There is no server to run and no build step. Costs: nothing monthly. The only optional cost is a custom domain name (about US$10 a year; prices vary by registrar).

Please check each service's current screens and limits as you go; dashboards change from time to time.

## Before you start: who owns the accounts
Create every account below with a **Diocese email address** (not a personal one), and give at least **two named administrators** access. Keep the passwords somewhere safe.

## Step 1: Put the files on GitHub (free; this is also the automatic backup)
1. Create a free account at github.com.
2. Create a new repository named `wesley-diocese-site`. Private is fine.
3. Upload everything inside this package's folder (not the folder itself) using "Add file > Upload files". The folders `about`, `admin`, `assets`, `content` and the rest must sit at the top level of the repository.

## Step 2: Publish on Cloudflare Pages (free)
1. Create a free account at cloudflare.com.
2. Go to Workers & Pages > Create > Pages > Connect to Git, and choose the repository.
3. Build command: leave empty. Build output directory: `/` (or leave empty).
4. Save and deploy. After a minute the site is live at an address like `https://your-name.pages.dev`.
5. Every time anything in the repository changes (including edits made through the content manager), the site updates itself within a minute or two.

## Step 3: Turn on the content manager (the /admin page)
The content manager lives at `https://your-site.pages.dev/admin/`. It is Sveltia CMS, free and open source. Editors use it to add news, events, sermons, books, circuit details and convention information without touching code.

1. Open `admin/config.yml` in GitHub (pencil icon) and replace the three `YOUR-...` values: the GitHub repository, the site address, and the login helper address from the next step.
2. **Quickest start (one administrator):** Sveltia lets an administrator who has a GitHub account sign in with a personal access token. See Sveltia CMS's documentation for the current steps. No extra setup is needed.
3. **Several editors:** deploy Sveltia's free login helper (`sveltia-cms-auth`, a small Cloudflare Worker) by following the instructions in its README on github.com/sveltia, then paste its address into `base_url`. Sveltia CMS also offers a newer add-on that gives editors username-and-password logins with admin, editor and viewer roles. Try it with one trial editor before relying on it.
4. Each editor needs access to the repository (GitHub > repository > Settings > Collaborators), unless you use the roles add-on.

## Step 4: Fill in your details (Site Settings in the content manager)
- **Telephone, email, hours, social links, live stream link:** these appear on the Contact, Media and Give pages as soon as you save them.
- **Bank details:** enter only details the Diocese has verified.
- **Giving online:** create a payment page in your Paystack dashboard (paystack.com; business verification required) and paste its link into "Paystack payment page link". A "Give online" button then replaces the "coming soon" notice. Paystack has no setup or monthly fee; it charges per transaction.
- **Forms (contact, registration, volunteer, prayer requests):** create free keys at web3forms.com. Use one key for general forms and a **separate key tied to a private, restricted inbox for prayer requests**. Paste them into Site Settings. Until a key is entered, the form tells visitors it is not yet receiving messages. Send yourself a test message after entering each key.

## Everyday use
Open `/admin/`, choose a section, and add or edit:
- **News and Announcements:** title, date (YYYY-MM-DD), category, photo, summary, text.
- **Events and Conventions:** appear on the News & Events page; past events move to "Past events" automatically.
- **Circuits and Churches:** add a congregation with its address, service times and contacts.
- **Media:** paste a YouTube link (best for video) or upload audio and photos.
- **Daily Reflection (Methodist):** add each day's reflection with its date; the Prayer & Devotional page features the latest one whose date has arrived. Please credit the source in the "Source or author" box, and check that the Diocese has permission to reproduce any published reflection.
- **Verse of the Day (optional):** the homepage already shows a different Bible verse (King James Version) every day on its own, with no work. Use this section only to choose a particular verse for a particular date.
- **Daily Devotionals** (message and prayer points): add several in advance; the page shows the latest one whose date has arrived.
- **Library Catalogue** and **Diocesan Convention page**.

Photos and uploads go into `assets/uploads`. Cloudflare Pages accepts files up to 25 MiB each, so use YouTube for video.

## The app: Android, iPhone and web, from one site
The website is also an installable app, at no extra cost. Nothing more needs to be set up: once the site is live on its https address, visitors can install it.
- **Web:** works in any browser.
- **Android (Chrome):** a small "Install the Wesley Diocese app" prompt appears on phones, or use the browser menu > Install app.
- **iPhone and iPad (Safari):** tap Share, then Add to Home Screen. A small hint appears on iPhones.
- Once installed it opens full screen with its own icon and a bottom bar (Home, News, Events, Give, More), and pages already opened still work without internet. New content from the content manager appears the next time the person is online.
- **Push notifications are not built yet.** On iPhone, web push only works for apps that have been added to the Home Screen, on iOS 16.4 or later. If the Diocese wants alerts for events and announcements, that is a good next addition using a free push service; ask Claude to add it.

## App stores (optional, later)
You do not need the stores to reach people. If the Diocese would like an app in Google Play or the App Store, the same site can be packaged with free tools, but the stores have their own requirements. Check each store's current rules before starting.
- **Google Play:** a one-time US$25 registration fee. An organisation account needs a D-U-N-S number, which is free from Dun & Bradstreet and can take up to about 30 days.
- **Apple App Store:** US$99 a year. Nonprofit organisations can apply for a fee waiver if they are a legal entity, will offer only free apps with no in-app purchases, and have a D-U-N-S number. Apple may also expect a website on the organisation's own domain and an email address on that domain.
- In my understanding, Apple can decline apps that offer nothing beyond a website, so an iPhone store version would be stronger with real app features such as push notifications. Please confirm this against Apple's current review guidelines.
- A custom domain (about US$10 a year) becomes worth buying if you go to the stores.
- I have not tested the packaging tools (such as PWABuilder or Capacitor) on this site.

## Pages you edit by hand (for now)
The Bishop's biography, the Administration page (officers' names and photographs), department pages, the Wesley Centre and the About page are ordinary pages. To change their words, open the page's `index.html` in GitHub, click the pencil icon, edit the text between the tags, and save. Ask Claude to move more of these into the content manager when you are ready.

## Custom domain (optional)
In Cloudflare Pages > your project > Custom domains, add a domain such as one ending `.org.ng`. Domain names are renewed yearly; set the renewal reminder with both administrators.

## Things to keep in mind
- Free plans can change their terms. Review them once a year.
- Prayer requests are sensitive: keep their inbox private and decide who reads it.
- The Privacy Policy and Terms of Use named in the footer still need wording from the Diocese or its legal adviser.
- Nothing on the site should state officeholders, addresses or bank details that have not been verified.
