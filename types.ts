export enum ToolType {
  HOME = 'HOME',
  DEWATERMARK = 'DEWATERMARK',
  AI_LAB = 'AI_LAB', // New integrated AI Hub
  AI_CHAT = 'AI_CHAT',
  VEO_VIDEO = 'VEO_VIDEO',
  NANO_IMAGE = 'NANO_IMAGE',
  LIVE_VOICE = 'LIVE_VOICE'
}

export interface VideoData {
  title: string;
  author: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  maxQuality: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface ToolCardProps {
  id: ToolType;
  title: string;
  description: string;
  icon: string;
  gradient: string;
  // Made optional to handle tools that use the default setActiveTool behavior
  onClick?: (id: ToolType) => void;
}