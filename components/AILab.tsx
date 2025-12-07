
import React, { useState } from 'react';
import { ToolType } from '../types';
import { GenAITool } from './GenAITools';

const AILab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ToolType>(ToolType.AI_CHAT);

  const tabs = [
    { id: ToolType.AI_CHAT, title: 'Chat', icon: 'fas fa-comments' },
    { id: ToolType.NANO_IMAGE, title: 'Image', icon: 'fas fa-paint-brush' },
    { id: ToolType.VEO_VIDEO, title: 'Video', icon: 'fas fa-film' },
  ];

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-8 pb-20">
      {/* Sidebar Navigation */}
      <div className="w-full md:w-64 flex-shrink-0 flex flex-col gap-3">
        <div className="mb-6 px-2 hidden md:block">
            <h2 className="text-2xl font-bold text-white tracking-tight">
                AI Models
            </h2>
            <p className="text-xs text-zinc-500 mt-2 uppercase tracking-widest">Powered by Google</p>
        </div>
        
        <div className="flex flex-row md:flex-col gap-3 overflow-x-auto md:overflow-visible pb-2 md:pb-0 no-scrollbar">
            {tabs.map((tab) => (
            <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 whitespace-nowrap border ${
                activeTab === tab.id
                    ? 'bg-white text-black border-white shadow-lg font-bold'
                    : 'bg-white/5 border-transparent text-zinc-400 hover:bg-white/10 hover:text-white'
                }`}
            >
                <i className={`${tab.icon} text-lg w-6 text-center`}></i>
                <span>{tab.title}</span>
            </button>
            ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 h-full min-h-[600px]">
         <GenAITool type={activeTab} />
      </div>
    </div>
  );
};

export default AILab;
