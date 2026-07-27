"use client";

import { 
  Code2, Sparkles, Layers, Cloud, Shield, BarChart3, HelpCircle,
  ClipboardList, HeartPulse, GraduationCap, Package, Users, Truck, Bot, AreaChart,
  Leaf, Landmark, Building2, Hotel, Globe, Home, Handshake
} from "lucide-react";

interface AetherIconProps {
  icon: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function AetherIcon({ icon, size = 20, className = "", style }: AetherIconProps) {
  // Normalize the icon string (trimming whitespace and standardizing symbols)
  const normalized = icon.trim();

  const iconProps = {
    size,
    className,
    style: {
      flexShrink: 0,
      display: "inline-block",
      verticalAlign: "middle",
      ...style,
    }
  };

  switch (normalized) {
    // Services
    case "⚙":
    case "⚙️":
      return <Code2 {...iconProps} />;
    case "⚡":
    case "⚡️":
      return <Sparkles {...iconProps} />;
    case "★":
    case "⭐":
      return <Layers {...iconProps} />;
    case "☁":
    case "☁️":
      return <Cloud {...iconProps} />;
    case "🔒":
      return <Shield {...iconProps} />;
    case "📈":
      return <BarChart3 {...iconProps} />;
    case "📚":
      return <HelpCircle {...iconProps} />;

    // Solutions & Industries
    case "📊":
      return <ClipboardList {...iconProps} />;
    case "🏥":
      return <HeartPulse {...iconProps} />;
    case "🎓":
      return <GraduationCap {...iconProps} />;
    case "📦":
      return <Package {...iconProps} />;
    case "👥":
      return <Users {...iconProps} />;
    case "🚛":
    case "🚚":
      return <Truck {...iconProps} />;
    case "🤖":
      return <Bot {...iconProps} />;
    case "📉":
      return <AreaChart {...iconProps} />;
    case "🌿":
      return <Leaf {...iconProps} />;
    case "🏦":
      return <Landmark {...iconProps} />;
    case "🏛":
    case "🏛️":
      return <Building2 {...iconProps} />;
    case "🏨":
      return <Hotel {...iconProps} />;

    // Careers
    case "🌍":
      return <Globe {...iconProps} />;
    case "🏠":
      return <Home {...iconProps} />;
    case "🤝":
      return <Handshake {...iconProps} />;

    default:
      // Fallback to text if the emoji is not mapped
      return <span className={className} style={{ fontSize: `${size}px`, ...style }}>{icon}</span>;
  }
}
