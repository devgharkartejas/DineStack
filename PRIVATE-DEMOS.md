# Booking site and private client demos

The public project builds with `npm run build` and publishes `dist`. Use this build for the existing booking domain. Confirm that visitors going to /portal or /manager on that domain see the booking site's page-unavailable message. Review any older public preview deployments separately.

## Start one restaurant's trial

After receiving its WhatsApp request, agree the setup fee and complete setup and training. From a Cloudflare-authenticated terminal in this project, build the private app and deploy a separate Worker for this restaurant. Replace the example name with a unique client name.

```powershell
$clientWorker = 'dinestack-demo-example'
npm.cmd run build:demo
npx.cmd wrangler deploy --config wrangler.demo.jsonc --name $clientWorker
npx.cmd wrangler secret put CLIENT_KEY --config wrangler.demo.jsonc --name $clientWorker
[DateTime]::UtcNow.AddDays(7).ToString('o') | npx.cmd wrangler secret put TRIAL_END --config wrangler.demo.jsonc --name $clientWorker
```

At the CLIENT_KEY prompt, enter a unique random ASCII password from your password manager. The last command starts the seven-day period. Open the HTTPS Worker URL in a private browser window and sign in with username `client` and the password. Share that URL and password privately with the approved restaurant. The same outer login protects the role screens, QR routes and assets. Keep the demo build behind its Worker when deploying.

## Pause or extend one client

Select the restaurant's Worker in Cloudflare. Under Settings → Variables and Secrets, update TRIAL_END to a past UTC timestamp to pause, or a future UTC timestamp to extend. Deploy the change. Rotate CLIENT_KEY to replace a shared password. Existing tabs recheck access every 30 seconds and on focus.

Give each restaurant its own hostname. The POS demo keeps sample orders in browser storage and supports rehearsing roles in tabs on one browser. A production restaurant using several devices needs shared server-side order storage.
