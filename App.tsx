
import React, { useState, useEffect, useRef } from 'react';
import { ToolType } from './types';
import Background from './components/Background';
import DeWatermarkTool from './components/DeWatermarkTool';
import AILab from './components/AILab';

// --- Utility Component for Scroll Animations ---
const Reveal: React.FC<{
    children: React.ReactNode,
    className?: string,
    direction?: 'up' | 'left' | 'right' | 'zoom',
    delay?: number
}> = ({ children, className = "", direction = 'up', delay = 0 }) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                } else {
                    setIsVisible(false);
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) observer.unobserve(ref.current);
        };
    }, []);

    const getTransform = () => {
        if (!isVisible) {
            switch (direction) {
                case 'up': return 'translate-y-20';
                case 'left': return '-translate-x-20';
                case 'right': return 'translate-x-20';
                case 'zoom': return 'scale-90';
                default: return 'translate-y-20';
            }
        }
        return 'translate-y-0 translate-x-0 scale-100';
    };

    return (
        <div
            ref={ref}
            className={`transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${className} ${isVisible ? 'opacity-100' : 'opacity-0'} ${getTransform()}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

const App: React.FC = () => {
    const [activeTool, setActiveTool] = useState<ToolType>(ToolType.HOME);

    // Force dark mode
    useEffect(() => {
        document.documentElement.classList.add('dark');
    }, []);

    // Close tool handler
    const closeTool = () => setActiveTool(ToolType.HOME);

    // --- Sections ---

    // SECTION 1: Intro / Hero
    const HeroSection = () => (
        <section className="h-screen w-full snap-start flex flex-col items-center justify-center relative p-8">
            <Reveal direction="up" className="flex flex-col items-center z-10">
                <div className="relative mb-12 group cursor-default">
                    {/* Glowing ring */}
                    <div className="absolute -inset-8 bg-white/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

                    <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border border-white/10 shadow-2xl relative z-10 animate-float">
                        <img
                            src="https://picsum.photos/seed/yiqing/600/600"
                            alt="YiQing"
                            className="w-full h-full object-cover filter brightness-90 contrast-110 grayscale group-hover:grayscale-0 transition-all duration-1000"
                        />
                    </div>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter text-glow text-center">
                    YiQing
                </h1>
                <p className="text-zinc-400 text-xs md:text-sm font-medium tracking-[0.3em] uppercase text-center max-w-xl leading-relaxed opacity-70">
                    Digital Creator & Developer
                </p>
            </Reveal>

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 animate-bounce text-zinc-700">
                <i className="fas fa-chevron-down text-xl"></i>
            </div>
        </section>
    );

    // SECTION 2: Works (Tools) - GRID MATRIX STYLE
    const WorksSection = () => {
        type ProjectItem = {
            id: string;
            title: string;
            category: string;
            desc: string;
            img: string;
            color: string;
            isReal: boolean;
            externalLink?: string;
            isHighlighted?: boolean;
        };

        // Project Configuration
        const projects: ProjectItem[] = [
            {
                id: ToolType.DEWATERMARK,
                title: "短视频解析助手",
                category: "VIDEO TOOLS",
                desc: "B站去水印与多格式下载，直达新版工具页",
                img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
                color: "orange",
                isReal: true,
                externalLink: "https://bili.qhouse.asia/"
            },
            {
                id: ToolType.AI_LAB,
                title: "AI 实验室",
                category: "GEN AI",
                desc: "集成 Google 前沿模型的 AI 智能体",
                img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
                color: "blue",
                isReal: true
            },
            // Placeholders below
            {
                id: 'music-player',
                title: "音乐播放器",
                category: "AUDIO",
                desc: "在线音乐播放与歌单管理，享受云端音效",
                img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop",
                color: "pink",
                isReal: true,
                externalLink: "https://music-player.qhouse.asia/#/",
                isHighlighted: true
            },
            {
                id: 'ocr',
                title: "智能 OCR",
                category: "VISION",
                desc: "高精度文档扫描与文字提取",
                img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=800&auto=format&fit=crop",
                color: "emerald",
                isReal: false
            },
            {
                id: 'cloud',
                title: "星云存储",
                category: "CLOUD",
                desc: "去中心化加密存储空间",
                img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
                color: "cyan",
                isReal: false
            },
            {
                id: 'code',
                title: "代码助手",
                category: "DEV",
                desc: "智能代码审查与重构助手",
                img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
                color: "yellow",
                isReal: false
            },
            {
                id: '3d',
                title: "3D 渲染引擎",
                category: "WEBGL",
                desc: "实时 WebGL 渲染管线",
                img: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?q=80&w=800&auto=format&fit=crop",
                color: "rose",
                isReal: false
            },
            {
                id: 'iot',
                title: "智联中枢",
                category: "IOT",
                desc: "智能家居中枢控制系统",
                img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
                color: "indigo",
                isReal: false
            }
        ];

        const handleProjectClick = (item: ProjectItem) => {
            if (item.externalLink) {
                window.open(item.externalLink, '_blank', 'noopener,noreferrer');
                return;
            }
            if (item.isReal) {
                setActiveTool(item.id as ToolType);
            }
        };

        return (
            <section className="h-screen w-full snap-start flex flex-col items-center justify-center relative p-6 md:p-8 overflow-hidden">
                {/* Ambient Background */}
                <div className="absolute top-0 w-full h-full bg-gradient-to-b from-transparent via-black/20 to-black pointer-events-none"></div>

                <div className="max-w-6xl w-full z-10 flex flex-col h-full justify-center">
                    <Reveal direction="up" className="mb-6 md:mb-10 text-center shrink-0">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-3 tracking-tight">精选作品</h2>
                        <p className="text-zinc-500 text-xs md:text-sm uppercase tracking-widest">
                            Selected Works & Experiments
                        </p>
                    </Reveal>

                    {/* 4x2 Grid - Optimized for mobile */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-5 w-full h-auto max-h-[65vh] overflow-y-auto md:overflow-visible custom-scrollbar px-0.5">
                        {projects.map((item, index) => (
                            <Reveal key={index} direction="up" delay={index * 50} className="w-full">
                                <div
                                    onClick={() => handleProjectClick(item)}
                                    className={`group relative aspect-[4/4] md:aspect-[4/5] frameless-card rounded-xl md:rounded-2xl overflow-hidden transition-all duration-500 ${item.isReal ? 'cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-white/5' : 'cursor-default opacity-50 grayscale hover:grayscale-0 hover:opacity-100'} ${item.isHighlighted ? 'ring-2 ring-white/40 shadow-white/20 brightness-110 saturate-125' : ''}`}
                                >
                                    {/* Background Image */}
                                    <div className={`absolute inset-0 bg-gradient-to-br from-${item.color}-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    {/* Overlay Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent"></div>

                                    {/* Content */}
                                    <div className="absolute inset-0 p-3 md:p-5 flex flex-col justify-end">
                                        <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                            {/* Tag */}
                                            <div className="flex items-center justify-between mb-2">
                                                <span className={`text-${item.color}-400 font-bold text-[9px] tracking-widest uppercase bg-white/5 px-1.5 py-0.5 rounded backdrop-blur-md border border-white/5`}>
                                                    {item.category}
                                                </span>
                                                {!item.isReal && (
                                                    <i className="fas fa-lock text-zinc-500 text-[10px]"></i>
                                                )}
                                            </div>

                                            {/* Text */}
                                            <h3 className="text-base md:text-lg font-bold text-white mb-1 leading-tight group-hover:text-white/90 truncate">
                                                {item.title}
                                            </h3>
                                            <p className="text-zinc-400 text-[10px] md:text-xs line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Coming Soon Overlay */}
                                    {!item.isReal && (
                                        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur border border-white/10 text-[9px] font-medium text-zinc-400">
                                            敬请期待
                                        </div>
                                    )}
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        );
    };

    // SECTION 3: About
    const AboutSection = () => (
        <section className="h-screen w-full snap-start flex flex-col items-center justify-center relative p-4 md:p-12">
            <div className="max-w-5xl w-full z-10 flex flex-col md:flex-row gap-8 md:gap-16 items-center">
                <Reveal direction="left" className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl md:text-5xl font-bold text-white mb-4 md:mb-6">关于</h2>
                    <p className="text-base md:text-xl text-zinc-400 leading-relaxed font-light mb-6 md:mb-8">
                        我是一名热衷于构建数字体验的开发者。我相信 <span className="text-white">代码</span> 是现代的魔法，而 <span className="text-white">设计</span> 是与人类沟通的语言。
                    </p>
                    <div className="h-px w-16 bg-white/20 my-4 md:my-8 mx-auto md:mx-0"></div>
                    <p className="text-zinc-500 text-xs md:text-sm leading-relaxed max-w-md mx-auto md:mx-0">
                        YiQing's House 是我的个人实验场，这里汇集了我对 AI 技术、Web 开发和交互设计的探索。
                    </p>
                </Reveal>

                <Reveal direction="right" delay={300} className="flex-1 grid grid-cols-3 gap-2 md:gap-3 w-full">
                    {['React', 'TypeScript', 'Tailwind', 'Gemini API', 'Node.js', 'UI/UX', 'Three.js', 'Next.js', 'Canvas'].map((tech, i) => (
                        <div key={tech} className="aspect-[2.5/1] md:aspect-[2/1] rounded-lg md:rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all duration-300 cursor-default group" style={{ transitionDelay: `${i * 50}ms` }}>
                            <span className="group-hover:scale-105 transition-transform duration-300 font-medium tracking-wide text-xs md:text-sm">{tech}</span>
                        </div>
                    ))}
                </Reveal>
            </div>
        </section>
    );

    // SECTION 4: Contact
    const ContactSection = () => (
        <section className="h-screen w-full snap-start flex flex-col items-center justify-center relative p-4 md:p-8">
            <Reveal direction="zoom" className="max-w-4xl w-full z-10 text-center">
                <p className="text-zinc-500 text-xs md:text-sm uppercase tracking-widest mb-4">Contact</p>
                <h2 className="text-4xl md:text-7xl font-bold text-white mb-6 tracking-tighter">联系我</h2>
                <p className="text-zinc-400 text-base md:text-lg mb-16 font-light max-w-md mx-auto">
                    欢迎合作与交流，一起探索技术与创意的边界
                </p>

                <div className="flex justify-center gap-6 md:gap-8 mb-20">
                    <a href="https://github.com/YiQing-House?tab=repositories" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-3">
                        <div className="w-14 h-14 md:w-18 md:h-18 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-xl md:text-2xl text-zinc-500 group-hover:bg-white/10 group-hover:text-white group-hover:border-white/20 group-hover:scale-105 transition-all duration-300">
                            <i className="fab fa-github"></i>
                        </div>
                        <span className="text-xs text-zinc-600 group-hover:text-zinc-400 transition-colors">GitHub</span>
                    </a>
                    <a href="mailto:contact@qhouse.asia" className="group flex flex-col items-center gap-3">
                        <div className="w-14 h-14 md:w-18 md:h-18 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-xl md:text-2xl text-zinc-500 group-hover:bg-white/10 group-hover:text-orange-400 group-hover:border-orange-500/30 group-hover:scale-105 transition-all duration-300">
                            <i className="fas fa-envelope"></i>
                        </div>
                        <span className="text-xs text-zinc-600 group-hover:text-zinc-400 transition-colors">邮箱</span>
                    </a>
                </div>

                <footer className="text-zinc-700 text-xs tracking-wider">
                    <span className="opacity-60">© 2025</span>
                    <span className="mx-2 text-zinc-600">YiQing's House</span>
                    <span className="opacity-60">·</span>
                    <span className="ml-2 opacity-60">用心设计，用代码实现</span>
                </footer>
            </Reveal>
        </section>
    );

    return (
        <>
            <Background isDark={true} />

            {/* Scroll Container */}
            <div className={`h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth ${activeTool !== ToolType.HOME ? 'overflow-hidden' : ''}`}>
                <HeroSection />
                <WorksSection />
                <AboutSection />
                <ContactSection />
            </div>

            {/* Tool Overlay (App Mode) */}
            {activeTool !== ToolType.HOME && (
                // 修改点：使用纯色 bg-[#050505] 而不是半透明，消除残影；使用 slide-up 动画
                <div className="fixed inset-0 z-50 bg-[#050505] animate-slide-up flex flex-col">
                    {/* Toolbar */}
                    <div className="flex justify-between items-center p-4 md:p-6 bg-white/5 border-b border-white/5 backdrop-blur-md">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/10 shadow-lg">
                                {activeTool === ToolType.DEWATERMARK ? <i className="fas fa-video text-orange-400"></i> : <i className="fas fa-brain text-blue-400"></i>}
                            </div>
                            <div>
                                <span className="block text-lg font-bold text-white tracking-wide leading-none">
                                    {activeTool === ToolType.DEWATERMARK ? '短视频解析助手' : 'AI 实验室'}
                                </span>
                                <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
                                    {activeTool === ToolType.DEWATERMARK ? 'Video Remaster' : 'YiQing Intelligence'}
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={closeTool}
                            className="group flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 transition-all duration-300"
                        >
                            <span className="text-xs text-zinc-400 group-hover:text-white uppercase tracking-wider font-medium hidden md:block">返回主页</span>
                            <div className="w-6 h-6 flex items-center justify-center rounded-full bg-white/10 group-hover:bg-white group-hover:text-black transition-colors">
                                <i className="fas fa-times text-xs"></i>
                            </div>
                        </button>
                    </div>

                    {/* Content Container */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-0 md:p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/5 via-black to-black">
                        <div className="max-w-7xl mx-auto h-full animate-fade-in" style={{ animationDelay: '200ms' }}>
                            {activeTool === ToolType.DEWATERMARK && <DeWatermarkTool />}
                            {activeTool === ToolType.AI_LAB && <AILab />}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default App;
