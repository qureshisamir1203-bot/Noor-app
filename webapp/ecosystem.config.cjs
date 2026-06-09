// PM2 process config for the Ummah Connect sandbox preview.
// Serves the built apps/web (Cloudflare Pages bundle) on port 3000.
module.exports = {
  apps: [
    {
      name: 'ummah-web',
      cwd: './apps/web',
      script: 'npx',
      args: 'wrangler pages dev dist --ip 0.0.0.0 --port 3000',
      env: { NODE_ENV: 'development' },
      watch: false,
      instances: 1,
      exec_mode: 'fork',
    },
  ],
}
