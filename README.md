# SvelteKit Remote Functions issue reproduction

If the server hook redirects (due to missing privileges, expiring auth tokens or the like),
the remote command does not get processed, but is rather ignored silently - except for the console error.

Furthermore, this seems unintentional, as the redirect is not happening in the remote function, but rather the hook.

```bash
git clone https://github.com/Tinggaard/remote-command-redirect-hook
cd remote-command-redirect-hook
pnpm install
pnpm dev
# navigate to http://localhost:5173
# press the button
# look at the console
```
