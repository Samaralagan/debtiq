import { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export default function FeatureCard({ icon: Icon, title, description, index }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group editor-card hover-lift p-6"
    >
      {/* VS Code Title Bar */}
      <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
        <div className="vscode-controls">
          <div className="vscode-control red" />
          <div className="vscode-control yellow" />
          <div className="vscode-control green" />
        </div>
        <span className="text-xs font-mono text-muted-foreground ml-2">{title.toLowerCase().replace(/\s+/g, '-')}.tsx</span>
      </div>

      {/* Feature Content */}
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/20 transition-all duration-300">
          <Icon className="w-6 h-6 text-[#00F0FF]" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold mb-2 text-[#E0F7FF]">{title}</h3>
          <p className="text-sm text-muted-foreground font-mono leading-relaxed">
            <span className="syntax-comment">// </span>
            {description}
          </p>
        </div>
      </div>

      {/* Hover Indicator */}
      <div className="mt-4 pt-3 border-t border-border/30 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-xs font-mono terminal-text text-[#00F0FF]">Learn more</span>
      </div>
    </motion.div>
  );
}
