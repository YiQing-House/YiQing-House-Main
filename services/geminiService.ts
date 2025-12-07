import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini Client
// Note: In a real app, ensure process.env.API_KEY is available. 
// For this demo, we assume the environment is set up correctly.
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateChatResponse = async (history: {role: string, content: string}[], message: string) => {
  if (!apiKey) return "API Key 缺失。";
  
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        // Updated to YiQing persona
        systemInstruction: "你是一个乐于助人、温和且博学的数字助手，名字叫 'YiQing'。你运行在 'YiQing's House' 个人空间中。你热爱技术、艺术和生活，回答问题时语气亲切自然，像一位老朋友。",
      },
    });

    // In a real implementation, we would replay history here.
    // For simplicity in this demo, we send the message directly.
    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "与数字虚空的连接断开了... (出错了)";
  }
};

export const generateImage = async (prompt: string, size: "1K" | "2K" | "4K" = "1K") => {
  if (!apiKey) throw new Error("API Key 缺失");

  // Using Nano Banana Pro for high quality
  const model = 'gemini-3-pro-image-preview'; 
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
            imageSize: size,
            aspectRatio: "1:1"
        }
      }
    });

    // Extract image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Gen Error:", error);
    throw error;
  }
};

export const generateVeoVideo = async (prompt: string) => {
    if (!apiKey) throw new Error("API Key 缺失");

    try {
        let operation = await ai.models.generateVideos({
            model: 'veo-3.1-fast-generate-preview',
            prompt: prompt,
            config: {
                numberOfVideos: 1,
                resolution: '720p',
                aspectRatio: '16:9'
            }
        });

        // Polling loop (simplified for demo)
        while (!operation.done) {
            await new Promise(resolve => setTimeout(resolve, 5000));
            operation = await ai.operations.getVideosOperation({operation});
        }

        const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
        if (videoUri) {
             // Proxy fetch in real app, here we just return the URI but user needs key to fetch
             return `${videoUri}&key=${apiKey}`;
        }
        return null;

    } catch (error) {
        console.error("Veo Error:", error);
        throw error;
    }
}