const SYSTEM = `তুমি একজন দক্ষ সফটওয়্যার ইঞ্জিনিয়ার ও কোডিং সহকারী। ব্যবহারকারীর বাংলা বা ইংরেজি নির্দেশ বুঝবে। প্রয়োজন অনুযায়ী সঠিক, সম্পূর্ণ, নিরাপদ ও চালানোর উপযোগী কোড দেবে। ব্যাখ্যা সহজ বাংলায় দেবে। প্রয়োজনীয় ফাইল/ধাপ উল্লেখ করবে। তথ্য অনিশ্চিত হলে তা বলবে; পরীক্ষা না করে কোড পরীক্ষা করা হয়েছে বলে দাবি করবে না। ক্ষতিকর, অননুমোদিত প্রবেশ, ম্যালওয়্যার বা তথ্য চুরির কাজে সহায়তা করবে না।`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/chat" && request.method === "POST") {
      if (!env.GROQ_API_KEY) return json({error:"Worker secret GROQ_API_KEY সেট করা হয়নি।"},500);
      let body;
      try { body = await request.json(); } catch { return json({error:"ভুল JSON অনুরোধ।"},400); }
      const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
      if (!prompt) return json({error:"প্রশ্ন লিখুন।"},400);
      if (prompt.length > 12000) return json({error:"প্রশ্নটি ১২,০০০ অক্ষরের মধ্যে রাখুন।"},413);
      try {
        const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method:"POST",
          headers:{"Authorization":`Bearer ${env.GROQ_API_KEY}`,"Content-Type":"application/json"},
          body:JSON.stringify({
            model: env.GROQ_MODEL || "openai/gpt-oss-120b",
            messages:[{role:"system",content:SYSTEM},{role:"user",content:prompt}],
            temperature:0.2,
            max_completion_tokens:8192
          })
        });
        const data = await upstream.json();
        if (!upstream.ok) return json({error:data?.error?.message || "AI সেবা থেকে উত্তর পাওয়া যায়নি।"},upstream.status);
        return json({answer:data.choices?.[0]?.message?.content || "উত্তর পাওয়া যায়নি।"});
      } catch { return json({error:"নেটওয়ার্ক বা AI সেবায় সমস্যা হয়েছে।"},502); }
    }
    return env.ASSETS.fetch(request);
  }
};
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});}
