বাংলা Code AI — সেটআপ

এই প্রজেক্টে ওয়েবসাইট + PWA ফ্রন্টএন্ড এবং Cloudflare Worker ব্যাকএন্ড আছে।
API key কখনো index.html-এ বসাবেন না।

যা লাগবে:
1) Groq account ও API key: https://console.groq.com/keys
2) Cloudflare account: https://dash.cloudflare.com/
3) কম্পিউটারে Node.js/npm এবং Wrangler CLI।

ডেপ্লয়:
1) ZIP extract করুন।
2) প্রজেক্ট ফোল্ডারে terminal খুলুন।
3) চালান: npm install -g wrangler
4) চালান: wrangler login
5) API key secret হিসেবে দিন: wrangler secret put GROQ_API_KEY
   প্রম্পট এলে Groq key পেস্ট করে Enter দিন।
6) চালান: wrangler deploy
7) Wrangler যে workers.dev URL দেবে, সেটি Chrome-এ খুলুন।

মডেল:
wrangler.toml-এ GROQ_MODEL বর্তমানে openai/gpt-oss-120b।
আপনার Groq account-এ এই model ID উপলভ্য না হলে Groq Console-এর বর্তমান supported model ID দিয়ে বদলান।

মোবাইলে শুধু Termux দিয়ে deploy করতে চাইলে Node.js ও Wrangler ইনস্টল করে একই কমান্ড চালানো যেতে পারে; তবে প্রথমবার সেটআপ কম্পিউটারে সহজ।
ফ্রি API-তে rate limit/usage limit আছে; সীমাহীন নয়। ইন্টারনেট প্রয়োজন।
