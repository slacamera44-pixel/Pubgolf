# Pub golf

A phone-friendly pub golf planner. Search for a place, drag a circle on the map, and it builds a 6 to 18 hole bar crawl from real bars inside the circle:

- **Map and bars:** from [OpenStreetMap](https://www.openstreetmap.org/). Free, no key needed.
- **Star ratings:** from Yelp. Optional; see step 2.
- **Course choice:** 70% Yelp rating and 30% short walks. In European cities, the 30% goes to visiting the most popular neighbourhoods in the circle instead. Bars with only a few reviews are pulled toward the local average.
- **Drinks:** every hole gets a drink with its par. If OpenStreetMap says a bar doesn't serve that drink, the hole gets a different one.
- **Landmarks:** an attraction, monument, viewpoint or historic site that's less than about 4 minutes out of the way between two holes is added to the walk.
- **Route:** a map of the course, plus Google Maps walking directions through every stop in order. These are just links and need no Google key.
- **Scorecard:** strokes, penalties and a leaderboard. Scores are saved on the phone.

## 1. Turn on the website (required, free)

1. In this repository on GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**, the branch to **main** and the folder to **/ (root)**, then click **Save**.
3. After a minute the site is live at **https://slacamera44-pixel.github.io/Pubgolf/**

That's enough to play. Without step 2, courses are chosen on walking distance and neighbourhoods. Bars notable enough to have a Wikipedia entry get a small boost.

## 2. Add Yelp star ratings (optional)

Yelp's API key has to stay secret, and Yelp doesn't allow web pages to call it directly. So the site asks a tiny "proxy" you run on Cloudflare's free Workers plan, and the proxy asks Yelp.

### a. Get a Yelp API key

1. Go to <https://www.yelp.com/developers> and sign in or create an account.
2. Create an app to get a **Yelp Fusion API key**.
3. Check Yelp's current plans and limits on that site. API access may be a free trial followed by a paid plan.

### b. Create the proxy on Cloudflare (free)

1. Sign up at <https://dash.cloudflare.com/sign-up>. No card is needed for the free Workers plan.
2. Go to **Workers & Pages → Create → Create Worker**, name it `pubgolf-yelp`, and click **Deploy**.
3. Click **Edit code**, delete everything there, paste in the whole of [`yelp-proxy/worker.js`](yelp-proxy/worker.js) from this repository, and click **Deploy**.
4. Go to the worker's **Settings → Variables and secrets → Add**:
   - **Type:** Secret
   - **Name:** `YELP_API_KEY`
   - **Value:** your Yelp API key
   - Save, then deploy again if asked.
5. Copy the worker's address, which looks like `https://pubgolf-yelp.YOURNAME.workers.dev`.

The proxy only answers bar searches from your site (`https://slacamera44-pixel.github.io`), and caches answers for an hour to save your Yelp allowance. If you host the site somewhere else, add a variable `ALLOWED_ORIGIN` with that site's address.

### c. Point the site at the proxy

On GitHub, open `config.js`, click the pencil icon, paste the worker address between the quotes after `yelpProxyUrl:`, and commit. A minute later the site shows Yelp stars.

## Fair use

The site uses free public services, so it's built to be gentle with them:

- Place search uses [Nominatim](https://nominatim.org/), and only when you press **Search**.
- Bars and landmarks come from one [Overpass](https://overpass-api.de/) request per course.
- Map tiles come from the [OpenStreetMap tile servers](https://operations.osmfoundation.org/policies/tiles/).

This is fine for a group of friends. For heavy public use, switch to a commercial tile and search provider.

## Files

- `index.html`: the whole app.
- `config.js`: the optional Yelp proxy address.
- `yelp-proxy/worker.js`: the Cloudflare Worker that talks to Yelp.
