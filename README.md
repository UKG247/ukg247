# UKG247 website

Static website for UKG247.com.

## Stream details

- Audio stream: `https://az13.yesstreaming.net:8050/radio.mp3`
- AzuraCast now playing API: `https://az13.yesstreaming.net/api/nowplaying/223`
- Station shortcode: `ukg247`

## Deploy to Cloudflare Pages

1. Create a new GitHub repository called `ukg247`.
2. Upload these files to the repository.
3. In Cloudflare, go to Workers & Pages / Pages.
4. Create a new Pages project from the GitHub repository.
5. Build command: leave blank.
6. Build output directory: `/`.
7. Deploy.
8. Add custom domain: `ukg247.com` and `www.ukg247.com`.

## Notes

The site is static. It reads live song metadata, artwork, listener count and recently played tracks directly from the AzuraCast API.
