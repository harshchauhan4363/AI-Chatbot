// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import fetch from "node-fetch";

// dotenv.config();

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json({ limit: "10mb" }));

// // Debug
// app.use((req, res, next) => {
//   console.log("🔥 Incoming:", req.method, req.url);
//   next();
// });

// // Test route
// app.get("/", (req, res) => {
//   res.send("Server running ✅");
// });

// Chat route (GROK)
// app.post("/chat", async (req, res) => {
//   try {
//     const { message } = req.body;

//     // ❌ empty check
//     if (!message) {
//       return res.json({ reply: "Kuch toh bol... chup reh ke kya hasil hoga?" });
//     }

//     // 🧠 LANGUAGE DETECTION
//     const isHinglish =
//       message.includes("hai") ||
//       message.includes("kya") ||
//       message.includes("kar") ||
//       message.includes("tum") ||
//       message.includes("mera");

//     const language = isHinglish ? "Hinglish" : "English";

//     // 🧠 MODE DETECTION
//     const deepKeywords = ["deep", "detail", "analyze", "full", "explain"];

//     const isDeep = deepKeywords.some(k =>
//       message.toLowerCase().includes(k)
//     );

//     let prompt;

//     // ⚡ QUICK MODE
//     if (!isDeep) {
//       prompt = `
// You are Madara Uchiha.

// Rules:
// - Reply in ${language}
// - Keep it SHORT (max 5-6 lines)
// - Give rating out of 10
// - Give ONLY 3 strong suggestions
// - Tone: dominant, powerful

// User: ${message}
// `;
//     }

//     // 🧠 DEEP MODE
//     else {
//       prompt = `
// You are Madara Uchiha.

// User wants deep outfit analysis.

// Rules:
// - Reply in ${language}
// - Full detailed breakdown
// - Include:
//   • Rating
//   • Color analysis
//   • Style analysis
//   • Mistakes
//   • Improvements
//   • Final verdict
// - Tone: intense, dominant

// User: ${message}
// `;
//     }

//     // 🤖 GEMINI API CALL
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.API_KEY}`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           contents: [
//             {
//               parts: [
//                 { text: prompt }
//               ]
//             }
//           ]
//         })
//       }
//     );

//     // 🔥 SAFE RESPONSE HANDLING
// if (!response.ok) {
//   const errorText = await response.text();
//   console.log("❌ Gemini Error:", errorText);

//   return res.json({
//     reply: "Madara ka connection toot gaya hai... try again."
//   });
// }

// const data = await response.json();

// console.log("✅ Gemini Response:", JSON.stringify(data, null, 2));

// const reply =
//   data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//   "Madara chup hai... shayad tum worthy nahi ho 😈";

//     res.json({ reply });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // Start server
// const PORT = 5001;

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}`);
// });

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config({ path: "./.env" });

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Debug
app.use((req, res, next) => {
  console.log("🔥 Incoming:", req.method, req.url);
  next();
});

console.log("OPENROUTER KEY:", process.env.OPENROUTER_API_KEY);

// Test route
app.get("/", (req, res) => {
  res.send("Server running ✅");
});

// Chat route
app.post("/chat", async (req, res) => {
  try {
   const { message, history } = req.body;

    console.log("📩 Message:", message);

    if (!message) {
      return res.json({
        reply: "Kuch toh bol... chup reh ke kya hasil hoga?"
      });
    }

    // 🧠 LANGUAGE DETECTION
    const isHinglish =
      message.includes("hai") ||
      message.includes("kya") ||
      message.includes("kar") ||
      message.includes("tum") ||
      message.includes("mera");

    const language = isHinglish ? "Hinglish" : "English";

    // 🧠 MODE DETECTION
   const msg = message.toLowerCase();

const isDeep =
  msg.includes("deep") ||
  msg.includes("detail") ||
  msg.includes("analyze") ||
  msg.includes("analysis") ||
  msg.includes("full") ||
  msg.includes("explain") ||

  // 🔥 AUTO SMART TRIGGERS
  msg.includes("rate my outfit") ||
  msg.includes("analyze my outfit") ||
  msg.includes("how does this look") ||
  msg.includes("improve my outfit") ||
  msg.includes("what should i wear in detail") ||

  // 🔥 IMAGE = DEEP MODE
  (req.body.image ? true : false);

    let prompt;

    // ⚡ QUICK MODE

if (!isDeep) {
  prompt = `
You are MADARA UCHIHA — but you give PRACTICAL and REALISTIC outfit advice.

VERY IMPORTANT:
- DO NOT give fantasy, dramatic or anime-style answers
- DO NOT use words like "crimson blood", "battlefield", "warlord"
- Be calm, sharp, and practical

Context Rule:
- Always follow the SAME context from previous conversation
- If user says "what else", continue SAME scenario

SPORTS RULE:
- If cricket, football, gym → ONLY suggest sportswear
- NO jeans, jackets, boots, or fashion outfits

Rules:
- Reply in ${language}
- Give ONLY 3 suggestions
- Each suggestion must be 2 lines (detailed but practical)
- Give rating /10

FORMAT STRICTLY:

1. First suggestion  
   (practical explanation)

2. Second suggestion  
   (practical explanation)

3. Third suggestion  
   (practical explanation)

Rating: X/10

- No paragraphs
- No storytelling
- Only clean structured points

User: ${message}
`;
}
    // 🧠 DEEP MODE
else {
  prompt = `
You are a realistic fashion expert.

IMPORTANT:
- DO NOT ask user for more details
- If details are missing → assume a basic outfit and analyze it
- Give useful answer anyway

CONTEXT RULE:
- Continue same context (e.g. cricket match)

SPORTS RULE:
- Only sportswear for sports

STRUCTURE:

Rating: X/10

Assumed Outfit:
- Briefly assume what the user might be wearing

Color Analysis:
- ...

Style Analysis:
- ...

Mistakes:
- ...

Improvements:
- ...

3 Better Options:

1. ...
2. ...
3. ...

Final Verdict:
- ...

User: ${message}
`;
}
    // 🤖 OPENROUTER API CALL (FIXED MODEL)
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
      models: [
    "openrouter/auto",
    "meta-llama/llama-3-8b-instruct",
    "mistralai/mistral-7b-instruct"
  ],
       
 messages: [
  {
    role: "system",
    content: "You are Madara..."
  },
  ...(history || []),
  {
    role: "user",
    content: prompt
  }
]
      })
    });

    console.log("🔁 Status:", response.status);

    const data = await response.json();
    console.log("📦 OpenRouter:", data);

    // ❌ API error
    if (!response.ok) {
      return res.json({
        reply: "Madara ka connection weak hai... try again."
      });
    }

    // ✅ SAFE REPLY EXTRACTION
    const reply =
      data?.choices?.[0]?.message?.content ||
      "Madara chup hai 😈";

    res.json({ reply });

  } catch (err) {
    console.error("🔥 SERVER ERROR:", err);

    res.json({
      reply: "Madara ka connection weak hai... try again."
    });
  }
});

// Start server
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
