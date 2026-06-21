module.exports = {
  apps: [{
    name: 'murmr-app',
    script: 'node_modules/next/dist/bin/next',
    args: 'start',
    cwd: '/opt/murmr-website',
    env: {
      PORT: 3001,
      NODE_ENV: 'production'
    }
  }]
}
