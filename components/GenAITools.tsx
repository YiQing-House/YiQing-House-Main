
import React, { useState } from 'react';
import { generateImage, generateChatResponse, generateVeoVideo } from '../services/geminiService';
import { ToolType } from '../types';

interface GenAIToolsProps {
  type: ToolType;
}

export const GenAITool: React.FC<GenAIToolsProps> = ({ type }) => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<{role: string, content: string}[]>([]);

  const handleSubmit = async () => {
    if (!input) return;
    setLoading(true);
    setResponse(null);

    try {
      if (type === ToolType.AI_CHAT) {
        const text = await generateChatResponse(chatHistory, input);
        setChatHistory([...chatHistory, {role: 'user', content: input}, {role: 'model', content: text || ''}]);
        setResponse(text);
      } else if (type === ToolType.NANO_IMAGE) {
        const imgData = await generateImage(input, "1K");
        setResponse(imgData);
      } else if (type === ToolType.VEO_VIDEO) {
        const videoUrl = await generateVeoVideo(input);
        setResponse(videoUrl);
      }
    } catch (e) {
      setResponse("生成内容出错。请检查 API Key 或配额。");
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <div className="w-16 h-16 border-2 border-white/20 border-t-white rounded-full animate-spin mb-6"></div>
                <p className="text-zinc-400 animate-pulse tracking-widest text-sm">
                    {type === ToolType.VEO_VIDEO ? "GENERATING VIDEO..." : "GEMINI IS THINKING..."}
                </p>
            </div>
        );
    }

    if (!response && type !== ToolType.AI_CHAT) return null;

    if (type === ToolType.AI_CHAT) {
        return (
            <div className="flex flex-col gap-6 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {chatHistory.length === 0 && (
                    <div className="text-center text-zinc-500 mt-20">
                        <i className="fas fa-comment-dots text-4xl mb-4"></i>
                        <p>开始与 YiQing 对话吧</p>
                    </div>
                )}
                {chatHistory.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] rounded-2xl px-6 py-4 text-lg ${
                            msg.role === 'user' 
                            ? 'bg-blue text-white rounded-br-sm' 
                            : 'bg-white/10 text-zinc-100 rounded-bl-sm border border-white/5'
                        }`}>
                            {msg.content}
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (type === ToolType.NANO_IMAGE && response) {
        return (
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <img src={response} alt="Generated" className="w-full h-auto" />
            </div>
        );
    }

    if (type === ToolType.VEO_VIDEO && response) {
        return (
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <video controls src={response} className="w-full" autoPlay loop />
            </div>
        );
    }

    return null;
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in h-full flex flex-col">
        <div className="frameless-card bg-black/20 rounded-3xl p-6 flex-1 flex flex-col shadow-2xl">
            {type === ToolType.AI_CHAT && (
                <div className="flex-1 mb-6 bg-transparent rounded-xl overflow-hidden flex flex-col">
                    {renderContent()}
                </div>
            )}
            
            {type !== ToolType.AI_CHAT && response && (
                <div className="mb-8">
                     {renderContent()}
                </div>
            )}
            
            {type !== ToolType.AI_CHAT && !response && !loading && (
                 <div className="flex-1 flex flex-col items-center justify-center text-zinc-500 mb-8">
                     <i className={`text-6xl mb-6 ${type === ToolType.NANO_IMAGE ? 'fas fa-image' : 'fas fa-video'}`}></i>
                     <p>输入提示词开始创作</p>
                 </div>
            )}
            
            {type !== ToolType.AI_CHAT && loading && (
                 <div className="flex-1 flex items-center justify-center">
                     {renderContent()}
                 </div>
            )}

            <div className="flex gap-3 mt-auto">
                <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={type === ToolType.AI_CHAT ? "问我任何问题..." : "描述你想要创作的内容..."}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-white/30 transition-colors text-white placeholder-zinc-500"
                    onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                />
                <button 
                    onClick={handleSubmit}
                    disabled={loading || !input}
                    className="bg-white text-black hover:bg-zinc-200 w-14 h-14 rounded-xl font-bold flex items-center justify-center transition-transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100"
                >
                    <i className="fas fa-arrow-up"></i>
                </button>
            </div>
        </div>
    </div>
  );
};
