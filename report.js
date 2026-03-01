const newman = require('newman');
require('dotenv').config();
newman.run({
    collection:`https://api.postman.com/collections/52425776-255f8e64-66c4-47b6-9c87-cfb719c04ebd?access_key=${process.env.secretKey}`, // Collection URL from a public link or the Postman API can also be used
    reporters: ['htmlextra'],
    iterationCount: 1,
    reporter: {
        htmlextra: {
             export: './Reports/report.html',
            
        }
    }
});