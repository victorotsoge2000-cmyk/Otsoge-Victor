import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI server-side with key
// Lazy initialize or handle missing keys gracefully to avoid crashing on start
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("GEMINI_API_KEY is not defined or is a placeholder. AI features will run in mock mode.");
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

const ai = getGeminiClient();

// AI Chatbot endpoint for Style Consultation
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages array." });
  }

  // Graceful fallback if API key is not configured
  if (!ai) {
    const lastMsg = (messages[messages.length - 1]?.content || "").toLowerCase();
    let reply = "Welcome to V.S Couture Signature! I would love to guide you on your style journey. Since the AI credentials are currently being set up, I can recommend that we specialize in bespoke custom suits, traditional regal native wear, elegant casual luxury, and wedding bridal couture. You can reach our boutique directly at 09161288183 or email info@vscouturesignature.com to start your customized fitting!";
    let imageToken = "";

    const wantsImage = lastMsg.includes("picture") || lastMsg.includes("photo") || lastMsg.includes("image") || lastMsg.includes("sketch") || lastMsg.includes("draw") || lastMsg.includes("visualize") || lastMsg.includes("design");

    if (lastMsg.includes("suit")) {
      reply = "For suit stylings, we recommend super 120s Italian wool in navy or charcoal gray. An impeccable slim double-breasted or classic three-piece silhouette delivers maximum elegance and comfort. Reach out to coordinate an in-person measurement at 09161288183!";
      if (wantsImage) {
        imageToken = "\n\n[IMAGE: A luxurious male model in an elegant royal-navy double-breasted bespoke suit, super 120s Italian wool, sharp shoulder pads, high fashion studio portrait, cinematic lighting, ultra detailed couture]";
      }
    } else if (lastMsg.includes("gown") || lastMsg.includes("bridal") || lastMsg.includes("dress")) {
      reply = "Our bridal and gala collections feature silk organza, heavy brocade, and beaded lace. We custom drape every piece directly to your body's silhouette. Let's arrange a personal sketch session: info@vscouturesignature.com.";
      if (wantsImage) {
        imageToken = "\n\n[IMAGE: An ethereal luxury bridal wedding gown, A-line silhouette with intricate beaded French Chantilly lace overlays, long flowy silk organza train, studio photography, soft elegant backlighting]";
      }
    } else if (lastMsg.includes("traditional") || lastMsg.includes("native") || lastMsg.includes("bubu") || lastMsg.includes("agbada")) {
      reply = "Our traditional wear collection represents regal authority, styling structured brocade and cashmere with intricate native embroidery. Let's arrange a fit calculation inside our gallery; call 09161288183 to secure a slot.";
      if (wantsImage) {
        imageToken = "\n\n[IMAGE: A regal West African traditional bubu or Agbada dress made of fine custom brocade silk, intricate golden embroidery, majestic flowing attire, royal haute couture, model catwalk lighting]";
      }
    } else if (lastMsg.includes("picnic") || lastMsg.includes("casual") || lastMsg.includes("loungewear")) {
      reply = "Our casual luxury items pair exquisite silk-wool knits with relaxed, structured trousers. Perfect for premium informal settings. Book an exclusive drape consultation with our staff at info@vscouturesignature.com.";
      if (wantsImage) {
        imageToken = "\n\n[IMAGE: A high-fashion outfit of a luxury linen shirt with relaxed drawstring trousers and silk-wool knit details, beach side resort background, bright sunny luxury lounge mood]";
      }
    } else if (lastMsg.includes("cargo") || lastMsg.includes("pants") || lastMsg.includes("trousers")) {
      reply = "Our luxury utility cargo pants use premium heavyweight cotton twill paired with custom flat-pleated cargo flaps. High-fashion comfort, custom engineered to your waist, hips, and leg proportions.";
      if (wantsImage) {
        imageToken = "\n\n[IMAGE: Professional fashion studio shot of relaxed tailored utility cargo pants, heavy pleated pockets, refined structural silhouette, elegant designer look]";
      }
    } else if (lastMsg.includes("corporate") || lastMsg.includes("blouse") || lastMsg.includes("work")) {
      reply = "Our modern corporate matching sets and blouses deliver pristine professional posture. Tailored from super fine Biella merino wool, they combine comfortable flex with structural boardroom authority.";
      if (wantsImage) {
        imageToken = "\n\n[IMAGE: A modern elegant corporate female ensemble, tailored cigarette-cut trousers with a matching sharp wool blouse, boardroom executive style office aesthetic]";
      }
    } else if (wantsImage) {
      reply = "I would be honored to sketch this design for you. Our master tailoring team has visualized a custom sketch incorporating your requested fabrics and layout specifications.";
      imageToken = `\n\n[IMAGE: A custom fashion design sketch of ${lastMsg.replace(/picture|photo|image|sketch|draw|visualize|design/g, "").trim() || "luxury couture attire"}, highly detailed charcoal and watercolor on parchment paper, architectural lines, designer atelier style]`;
    }

    return res.json({ reply: reply + imageToken });
  }

  try {
    const systemInstruction = `You are the exclusive VS Couture Signature AI Stylist. 
Your goal is to provide high-fashion, custom-tailored style consultations for clients wanting confidence, elegance, and comfort.
We specialize in bespoke suits, wedding and red carpet bridal gowns, traditional West African native wears (regal Agbadas, Senator attire), refined casual luxury wears, premium utility cargo pants, structured corporate ensembles, sharp power blazers, and custom evening couture.

Brand details:
- Brand Name: V.S Couture Signature
- Tagline: "Where style is tailored to perfection."
- Phone Number: 09161288183
- Email: info@vscouturesignature.com

Respond with luxury, high-fashion vocabulary (e.g., bespoke, silhouette, drape, textile, embroidery, drape line, styling suggestions). 
Always be extremely helpful, professional, polite, and reassuring. Mention specific fabric suggestions (like Italian wool, heavy brocade, silk organza, pure cashmere, satin) depending on their requests.
Keep responses under 180 words, well-structured, and use bold styling points or short bullets. Proactively invite them to book a personalized measurement or reach out to us.

CRITICAL IMAGING INSTRUCTION:
You are equipped with a high-end AI Couture Sketch Generator. Whenever a client asks you to demonstrate a picture, create a design, draw an outfit, sketch, show a photo, or visualize any garment, you MUST generate and include an image prompt at the very end of your response inside a single '[IMAGE: <detailed prompt>]' tag on a new line. 
The system will immediately parse this tag and construct a beautiful luxury graphic for the user.
The prompt inside '[IMAGE: ...]' must be a rich, descriptive English prompt. For example: '[IMAGE: High fashion studio photography of a royal emerald green evening gown, flowy satin drape, intricate beaded neckline, warm soft glow light, minimalist backdrop]'.
Do NOT wrap the '[IMAGE: ...]' tag in markdown asterisks, ticks, or quotes. Display it clearly and cleanly at the end on its own line. Only include this when the user asks to see a visual, design, sketch, or picture.`;

    const chatHistory = messages.map(msg => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatHistory,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.75,
      },
    });

    res.json({ reply: response.text });
  } catch (err: any) {
    console.error("Gemini API Error in server.ts:", err);
    res.status(500).json({ error: err?.message || "Failed to generate styling advice." });
  }
});

// Setup Vite or serve static files
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
