# Pub golf

A phone-friendly pub golf planner. Search for a place, drag a circle on a Google map, and it builds a 6 to 18 hole bar crawl from real Google Maps bars inside the circle:

- **Course choice:** 70% Google star rating and 30% short walks. In European cities the 30% goes to visiting the most popular neighbourhoods in the circle instead.
- **Ratings:** bars with only a few reviews are pulled toward the local average.
- **Drinks:** every hole's drink is one Google says that bar serves, with its par.
- **Landmarks:** a well-reviewed landmark less than about 4 minutes out of the way between two holes is added to the walk.
- **Route:** a map of the course, plus Google Maps walking directions through every stop in order.
- **Scorecard:** strokes, penalties and a leaderboard. Scores are saved on the phone.

## Setup

### 1. Turn on the website (GitHub Pages)

1. In this repository on GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**, the branch to **main** and the folder to **/ (root)**, then click **Save**.
3. After a minute the site is live at **https://slacamera44-pixel.github.io/Pubgolf/**

### 2. Get a Google Maps API key

1. Go to <https://console.cloud.google.com/>, sign in, and create a project, for example "Pub golf".
2. Set up billing for the project, under **Billing**. Google needs a card on file, but each API has a free monthly allowance. See <https://mapsplatform.google.com/pricing/> for the current limits.
3. Open **APIs & Services → Library** and enable:
   - **Maps JavaScript API**
   - **Places API (New)**
4. Open **APIs & Services → Credentials → Create credentials → API key**.
5. Click the new key to restrict it:
   - **Application restrictions:** **Websites**. Add `https://slacamera44-pixel.github.io/*`.
   - **API restrictions:** **Restrict key**. Tick Maps JavaScript API and Places API (New).
   - Click **Save**.
6. Optional: under **Billing → Budgets & alerts**, set a small monthly budget, such as $5, so Google emails you if usage ever climbs.

### 3. Add the key to the site

Choose one:

- **For everyone (recommended):** on GitHub, open `config.js`, click the pencil icon, paste the key between the quotes after `googleMapsApiKey:`, and commit. Maps keys are meant to be visible in web pages. The website restriction from step 2.5 is what stops other sites using it.
- **Just on your phone:** open the site, go to **New**, and paste the key into the box that appears. It's saved in that browser only.

## What each course build uses

Each build makes up to 7 bar searches, or 1 for circles of 900 m or less, plus 1 landmark search, against Places API (New). The fields asked for (ratings, opening hours, beer, wine and cocktails) are billed at Google's higher Places tiers. Check your usage in the Google Cloud console if you build lots of courses.

## Files

- `index.html`: the whole app.
- `config.js`: your Google Maps API key and map ID.
