// const rateLimitMap = new Map();

// function rateLimit(ip, limit = 10, windowMs = 60000) {
//   const now = Date.now();

//   const user = rateLimitMap.get(ip) || { count: 0, start: now };

//   if (now - user.start > windowMs) {
//     user.count = 0;
//     user.start = now;
//   }

//   user.count++;

//   rateLimitMap.set(ip, user);

//   return user.count <= limit;
// }

// module.exports = rateLimit;