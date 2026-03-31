module.exports = {
  apps: [
    {
      name: 'reddyannavip-backend',
      script: './dist/index.js',
      cwd: '/www/wwwroot/reddyannavip.live/backend',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: 3015
      },
      error_file: '/www/wwwroot/reddyannavip.live/logs/error.log',
      out_file: '/www/wwwroot/reddyannavip.live/logs/out.log',
      log_file: '/www/wwwroot/reddyannavip.live/logs/combined.log',
      time: true,
      merge_logs: true
    }
  ]
};
