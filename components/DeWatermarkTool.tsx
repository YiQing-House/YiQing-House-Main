
import React, { useState } from 'react';
import { VideoData } from '../types';

const DeWatermarkTool: React.FC = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VideoData | null>(null);
  const [quality, setQuality] = useState(80);
  const [format, setFormat] = useState('merged');

  const handleParse = async () => {
    if (!url) return;
    setLoading(true);
    setResult(null);

    // Simulation of API call
    setTimeout(() => {
      setResult({
        title: "【4K】示例视频标题 - 科技演示 Video",
        author: "科技达人2025",
        duration: "12:34",
        thumbnail: "https://picsum.photos/800/450", 
        videoUrl: "#",
        maxQuality: 120
      });
      setLoading(false);
    }, 1500);
  };

  const handleDownload = () => {
    if(!result) return;
    alert(`正在开始下载 "${result.title}" \n画质: ${quality === 120 ? '4K' : quality === 80 ? '1080P' : '720P'} \n格式: ${format}`);
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in pb-20">
      
      <div className="text-center mb-10">
          <p className="text-zinc-400 text-lg">
             支持 Bilibili、抖音、TikTok、YouTube 等平台。请在下方粘贴链接。
          </p>
      </div>

      {/* Main Input Card */}
      <div 
        className={`frameless-card rounded-3xl p-8 transition-all duration-700 ${loading || result ? 'opacity-90' : 'opacity-100'}`}
      >
          <textarea
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="在此粘贴视频链接 (支持批量链接，请用回车换行分隔)..."
            className="w-full h-32 bg-transparent border-none outline-none text-white text-xl resize-none placeholder-zinc-600 font-light"
          />
          <div className="flex flex-col md:flex-row justify-between items-center mt-6 pt-6 border-t border-white/10 gap-4">
             <div className="flex items-center gap-4 w-full md:w-auto overflow-x-auto no-scrollbar">
                {/* Quality Selector */}
                <div className="flex bg-black/20 rounded-xl p-1">
                    {[120, 80, 64].map((q) => (
                        <button
                            key={q}
                            onClick={() => setQuality(q)}
                            className={`px-4 py-2 text-sm rounded-lg transition-all duration-300 ${
                                quality === q 
                                ? 'bg-primary text-white shadow-lg font-bold' 
                                : 'text-zinc-400 hover:text-white hover:bg-white/10'
                            }`}
                        >
                            {q === 120 ? '4K' : q === 80 ? '1080P' : '720P'}
                        </button>
                    ))}
                </div>
                
                <select 
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    className="bg-black/20 border border-white/5 hover:border-white/20 rounded-xl px-4 py-2 text-sm text-zinc-300 outline-none cursor-pointer"
                >
                    <option value="merged">合并 (MP4)</option>
                    <option value="audio">仅音频 (MP3)</option>
                    <option value="cover">封面图片</option>
                </select>
             </div>

             <button
                onClick={handleParse}
                disabled={loading || !url}
                className="w-full md:w-auto bg-white text-black hover:bg-zinc-200 px-10 py-3 rounded-xl font-bold shadow-lg shadow-white/10 transition-all duration-300 hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
             >
                {loading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-magic"></i>}
                {loading ? '解析中' : '解析链接'}
             </button>
          </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="mt-12 text-center animate-pulse">
             <div className="text-primary text-xl font-light tracking-widest">ANALYZING...</div>
        </div>
      )}

      {/* Result Card */}
      {result && !loading && (
        <div className="mt-12 frameless-card rounded-3xl p-6 md:p-8 animate-slide-up flex flex-col md:flex-row gap-8">
            <div className="w-full md:w-80 aspect-video bg-black/50 rounded-2xl overflow-hidden relative group shadow-2xl">
                <img src={result.thumbnail} alt="cover" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <i className="fas fa-play-circle text-5xl text-white/80 drop-shadow-lg"></i>
                </div>
            </div>
            
            <div className="flex-1 flex flex-col justify-between py-2">
                <div>
                    <h3 className="text-2xl font-bold text-white mb-4 leading-snug">{result.title}</h3>
                    <div className="flex flex-wrap gap-6 text-sm text-zinc-400 mb-6">
                        <span className="flex items-center gap-2"><i className="fas fa-user text-primary"></i> {result.author}</span>
                        <span className="flex items-center gap-2"><i className="far fa-clock text-blue"></i> {result.duration}</span>
                    </div>
                </div>

                <div className="space-y-4">
                    <button 
                        onClick={handleDownload}
                        className="w-full bg-gradient-to-r from-primary to-secondary hover:brightness-110 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3"
                    >
                        <i className="fas fa-download text-lg"></i> 
                        <span>下载 {format === 'merged' ? 'MP4' : format === 'audio' ? 'MP3' : 'JPG'} · {quality === 120 ? '4K' : '1080P'}</span>
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default DeWatermarkTool;
