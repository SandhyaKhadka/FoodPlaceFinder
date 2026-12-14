const fs = require('fs');

const config = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID
};

if (!config.apiKey || !config.authDomain || !config.projectId) {
    throw new Error('Missing Firebase environment variables.');
}

fs.writeFileSync(
    'firebaseConfig.js',
    `var firebaseConfig = ${JSON.stringify(config, null, 4)};`
);
