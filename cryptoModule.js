const crypto = require('crypto');

/*const password = "mysecretpassword";
const hash = crypto.createHash('sha256').update(password).digest('hex');
console.log("Hashed password:", hash);
console.log("Original password:", password);*/

/*const token = crypto.randomBytes(16).toString('hex');
console.log("Reset link:", token);*/

crypto.scrypt('password123', 'salt', 64, (err, derivedKey) => {
    if (!err) {
        console.log("Derived key:", derivedKey.toString('hex'));
    }
});

