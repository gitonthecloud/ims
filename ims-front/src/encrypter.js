const ENV = require("./env");
const StringCrypto = require("string-crypto");

// This module is currently used to mask credentials in transit between frontend and backend.
// This module uses a two-way encryption method. It should not be the sole method used to
// protect credentials. Ideally, credentials should be protected using one-way salted hashing
// method. Note that the encrypted values in the frontend are not stored as is. Backend will
// decrypt it and apply its own one-way salted hashing before saving it.

const {
  encryptString,
  decryptString
} = new StringCrypto();

const encrypt = (str) => {
  return encryptString(str, ENV.SECRET);
}

const decrypt = (str) => {
  return decryptString(str, ENV.SECRET);
}

module.exports = {
  encrypt: encrypt,
  decrypt: decrypt
}
