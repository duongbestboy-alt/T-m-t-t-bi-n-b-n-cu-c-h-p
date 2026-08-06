import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Gemini API Proxy endpoint
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({
          error: "Thiếu GEMINI_API_KEY. Vui lòng cấu hình API Key trong panel Secrets."
        });
      }

      const { prompt, context } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Thiếu prompt." });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const systemInstruction = `
Bạn là Trợ lý Cố vấn Pháp lý & Đầu tư Chuyên nghiệp cấp cao hỗ trợ Tổng công ty Viglacera (CTCP) và Tổng công ty Chè Việt Nam (Vinatea - CTCP).
Nhiệm vụ của bạn là giải đáp thắc mắc, phân tích bổ sung, lập dự thảo văn bản, lập danh mục công việc (Checklist) và phân tích rủi ro dựa trên thông tin biên bản cuộc họp hợp tác chuyển đổi đất chè sang đất KCN (KCN Đoan Hùng II - 847A và KCN Thanh Ba II).

Các thông tin cốt lõi của dự án:
- Đối tác: Viglacera (Chủ đầu tư / Chủ thầu xây dựng hạ tầng KCN) và Vinatea (Đơn vị quản lý đất nông nghiệp chè).
- Địa điểm 1: KCN Đoan Hùng II (Tuyến ĐT 847A, Huyện Đoan Hùng, Phú Thọ) - Chuyển đổi từ đất chè Vinatea sang KCN đa ngành, thu hút FDI.
- Địa điểm 2: KCN Thanh Ba II (Huyện Thanh Ba, Phú Thọ) - Chuyển đổi từ đất chè Vinatea sang KCN công nghệ sạch, chế biến & dịch vụ phụ trợ.
- Mục tiêu cuộc họp: Thống nhất định hướng chiến lược chuyển đổi mục đích sử dụng đất, mô hình góp vốn/hợp tác, phân công trách nhiệm pháp lý giải phóng mặt bằng, bồi thường đòn bẩy chè cho hộ dân khoán, và lộ trình trình UBND Tỉnh Phú Thọ & Bộ KH&ĐT.

Hãy trả lời ngắn gọn, chuyên nghiệp, súc tích, theo chuẩn văn phong doanh nghiệp & đầu tư bằng Tiếng Việt.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `${systemInstruction}\n\n[BỐI CẢNH BẢN GHI ÂM/CÂU HỎI]: ${context || "Tổng quan hợp tác Viglacera - Vinatea"}\n\n[CÂU HỎI/YÊU CẦU CỦA NGUỜI DÙNG]: ${prompt}`
              }
            ]
          }
        ]
      });

      res.json({ text: response.text || "Không nhận được phản hồi từ AI." });
    } catch (err: any) {
      console.error("Lỗi gọi Gemini API:", err);
      res.status(500).json({
        error: "Lỗi xử lý Gemini API",
        details: err?.message || String(err)
      });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server Viglacera - Vinatea Meeting Summary running on http://localhost:${PORT}`);
  });
}

startServer();
