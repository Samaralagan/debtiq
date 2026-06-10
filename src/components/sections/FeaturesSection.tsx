import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Terminal, ArrowUpRight, X, Target, Shield, ListOrdered, Box, FileText, GitBranch } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function FeaturesSection() {
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);

  const features = [
    {
      icon: Target,
      title: 'AI-Powered Technical Debt Score',
      description: 'Get instant AI-driven analysis of your codebase with a comprehensive technical debt score.',
      codeSnippet: `debtScore: 8.5/10`,
      metric: '95%',
      metricLabel: 'Accuracy',
      color: '#00F0FF',
      detailedContent: [
        'What is Technical Debt Score?',
        'A comprehensive metric that quantifies the cost of maintaining and improving your codebase over time.',
        '',
        'How It Works:',
        '• AI analyzes code complexity, duplication, and maintainability',
        '• Identifies areas that need refactoring or improvement',
        '• Calculates impact on development velocity and bug risk',
        '• Provides actionable recommendations for debt reduction',
        '',
        'Key Benefits:',
        '✓ Prioritize refactoring efforts based on actual impact',
        '✓ Track technical debt trends over time',
        '✓ Make data-driven decisions about code quality',
        '✓ Reduce long-term maintenance costs by 40%',
        '✓ Improve team productivity and code reliability'
      ]
    },
    {
      icon: Shield,
      title: 'Code Quality & Risk Analysis',
      description: 'Deep dive into code quality metrics, complexity analysis, and security vulnerabilities.',
      codeSnippet: `vulnerabilities: 0`,
      metric: '12K+',
      metricLabel: 'Files Scanned',
      color: '#00D9FF',
      detailedContent: [
        'Comprehensive Code Quality Analysis',
        'Automatically scan your entire codebase for quality issues, security vulnerabilities, and potential risks.',
        '',
        'What We Analyze:',
        '• Security vulnerabilities (OWASP Top 10, CVEs)',
        '• Code complexity and cyclomatic complexity',
        '• Code smells and anti-patterns',
        '• Dependency vulnerabilities and outdated packages',
        '• Performance bottlenecks and memory leaks',
        '',
        'Key Features:',
        '✓ Real-time security threat detection',
        '✓ Automated code review with AI insights',
        '✓ Integration with popular security databases',
        '✓ Detailed risk assessment reports',
        '✓ Continuous monitoring and alerts'
      ]
    },
    {
      icon: ListOrdered,
      title: 'Refactoring Prioritization',
      description: 'Smart recommendations that prioritize refactoring tasks based on impact and value.',
      codeSnippet: `priority: HIGH`,
      metric: '3x',
      metricLabel: 'Faster',
      color: '#00F0FF',
      detailedContent: [
        'Smart Refactoring Prioritization',
        'AI-powered system that helps you decide which code to refactor first for maximum impact.',
        '',
        'Prioritization Factors:',
        '• Business impact and feature criticality',
        '• Code change frequency and hotspot analysis',
        '• Bug density and maintenance cost',
        '• Developer time investment vs. long-term savings',
        '• Technical debt accumulation rate',
        '',
        'Benefits:',
        '✓ Focus on high-impact refactoring first',
        '✓ Reduce refactoring time by 3x',
        '✓ Clear ROI calculations for each task',
        '✓ Automated effort estimation',
        '✓ Team collaboration and task assignment'
      ]
    },
    {
      icon: Box,
      title: 'Module-Level Insights',
      description: 'Detailed metrics for each module, function, and file with actionable insights.',
      codeSnippet: `complexity: O(n)`,
      metric: '100+',
      metricLabel: 'Metrics',
      color: '#00D9FF',
      detailedContent: [
        'Deep Module-Level Insights',
        'Get granular metrics for every module, function, and file in your codebase with actionable recommendations.',
        '',
        'Available Metrics:',
        '• Lines of code, complexity, and maintainability index',
        '• Function coupling and cohesion scores',
        '• Dependency graphs and circular dependency detection',
        '• Code duplication and clone detection',
        '• Test coverage and quality metrics',
        '',
        'Insights Provided:',
        '✓ Module health scores and trends',
        '✓ Hotspot identification for focused improvements',
        '✓ Architectural recommendations',
        '✓ Refactoring suggestions per module',
        '✓ Historical trend analysis and comparisons'
      ]
    },
    {
      icon: FileText,
      title: 'Exportable Reports',
      description: 'Generate comprehensive PDF reports with visual charts and recommendations.',
      codeSnippet: `export --pdf`,
      metric: '5min',
      metricLabel: 'Generation',
      color: '#00F0FF',
      detailedContent: [
        'Professional Exportable Reports',
        'Generate comprehensive, presentation-ready reports for stakeholders, teams, and management.',
        '',
        'Report Contents:',
        '• Executive summary with key findings',
        '• Visual charts and graphs (trends, distributions)',
        '• Detailed technical debt breakdown',
        '• Security vulnerability reports',
        '• Prioritized action items and recommendations',
        '',
        'Export Options:',
        '✓ PDF format for presentations and documentation',
        '✓ CSV/Excel for data analysis',
        '✓ Customizable templates and branding',
        '✓ Automated scheduled reports',
        '✓ Share via email or integrate with Slack/Teams'
      ]
    },
    {
      icon: GitBranch,
      title: 'Multi-Platform Integration',
      description: 'Seamless integration with GitHub, GitLab, and Bitbucket repositories.',
      codeSnippet: `platforms: 3`,
      metric: '24/7',
      metricLabel: 'Monitoring',
      color: '#00D9FF',
      detailedContent: [
        'Multi-Platform Integration',
        'Seamlessly connect with your existing development workflow across GitHub, GitLab, and Bitbucket.',
        '',
        'Supported Platforms:',
        '• GitHub (Cloud & Enterprise)',
        '• GitLab (SaaS & Self-hosted)',
        '• Bitbucket (Cloud & Server)',
        '• Azure DevOps and AWS CodeCommit',
        '• Custom Git repositories',
        '',
        'Integration Features:',
        '✓ Automatic analysis on every commit/PR',
        '✓ Real-time status checks and comments',
        '✓ CI/CD pipeline integration',
        '✓ Webhook-based continuous monitoring',
        '✓ 24/7 automated code quality tracking'
      ]
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Static Background - Better Performance */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#00F0FF08,transparent_50%)]" />
      
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-[#00F0FF]">Powerful</span> Features
          </h2>
          <p className="text-xl text-muted-foreground font-mono max-w-2xl mx-auto">
            <span className="syntax-comment">// </span>
            Everything you need to maintain high-quality code and eliminate technical debt
          </p>
        </motion.div>

        {/* Diagonal Offset Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index} 
              feature={feature} 
              index={index}
              onClick={() => setSelectedFeature(index)}
            />
          ))}
        </div>
      </div>

      {/* macOS-Style Modal */}
      <AnimatePresence>
        {selectedFeature !== null && (
          <FeatureModal
            feature={features[selectedFeature]}
            onClose={() => setSelectedFeature(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

interface FeatureCardProps {
  feature: {
    icon?: React.ElementType;
    title: string;
    description: string;
    codeSnippet: string;
    metric: string;
    metricLabel: string;
    color: string;
    detailedContent: string[];
  };
  index: number;
  onClick: () => void;
}

function FeatureCard({ feature, index, onClick }: FeatureCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const delay = index * 0.08;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className="group relative cursor-pointer h-full"
    >
      <div className="editor-card p-6 relative overflow-hidden h-full flex flex-col transition-transform duration-300 hover:scale-[1.02]">
        {/* Simple Gradient Background */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${feature.color}15, transparent 70%)`,
          }}
        />

        {/* VS Code Title Bar */}
        <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30 relative z-10">
          <div className="vscode-controls">
            <div className="vscode-control red" />
            <div className="vscode-control yellow" />
            <div className="vscode-control green" />
          </div>
          <span className="text-xs font-mono text-muted-foreground ml-2">
            {feature.title.toLowerCase().replace(/\s+/g, '-').substring(0, 18)}.tsx
          </span>
        </div>

        {/* Icon - Simplified */}
        <div className="mb-6 relative z-10">
          <div className="relative inline-block">
            <div 
              className="absolute inset-0 blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-300"
              style={{ backgroundColor: feature.color }}
            />
            <div 
              className="relative p-4 rounded-2xl border transition-transform duration-300 group-hover:scale-110"
              style={{ 
                backgroundColor: `${feature.color}10`,
                borderColor: `${feature.color}30`
              }}
            >
              {feature.icon ? (
                <feature.icon className="w-12 h-12" style={{ color: feature.color }} />
              ) : (
                <div className="w-12 h-12" />
              )}
            </div>
          </div>
        </div>

        {/* Title and Metric */}
        <div className="mb-4 relative z-10">
          <h3 className="text-xl font-bold text-[#E0F7FF] mb-3 group-hover:text-[#00F0FF] transition-colors duration-300">
            {feature.title}
          </h3>
          <div className="flex items-baseline gap-2">
            <div 
              className="text-3xl font-bold font-mono transition-transform duration-300 group-hover:scale-110"
              style={{ color: feature.color }}
            >
              {feature.metric}
            </div>
            <div className="text-sm text-muted-foreground font-mono">{feature.metricLabel}</div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground font-mono leading-relaxed mb-4 relative z-10 flex-grow">
          <span className="syntax-comment">// </span>
          {feature.description}
        </p>

        {/* Code Terminal */}
        <div
          className="bg-[#0A1929] rounded-lg border p-3 relative z-10"
          style={{ borderColor: `${feature.color}20` }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Terminal className="w-3 h-3" style={{ color: feature.color }} />
            <span className="text-xs font-mono" style={{ color: `${feature.color}60` }}>console</span>
          </div>
          <div className="font-mono text-xs">
            <div className="flex items-center gap-2">
              <span style={{ color: feature.color }}>{'>'}</span>
              <span className="text-[#E0F7FF]">{feature.codeSnippet}</span>
            </div>
          </div>
        </div>

        {/* Hover Arrow */}
        <div
          className={`absolute top-6 right-6 z-10 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 -translate-x-2 translate-y-2'
          }`}
        >
          <ArrowUpRight className="w-5 h-5" style={{ color: feature.color }} />
        </div>
      </div>
    </motion.div>
  );
}

// macOS-Style Modal Component
interface FeatureModalProps {
  feature: {
    icon?: React.ElementType;
    title: string;
    description: string;
    color: string;
    detailedContent: string[];
  };
  onClose: () => void;
}

function FeatureModal({ feature, onClose }: FeatureModalProps) {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [isGenerating, setIsGenerating] = useState(true);

  useEffect(() => {
    setVisibleLines(0);
    setIsGenerating(true);

    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= feature.detailedContent.length - 1) {
          setIsGenerating(false);
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 100); // Each line appears every 100ms - faster for better UX

    return () => clearInterval(interval);
  }, [feature]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop with blur */}
      <motion.div
        initial={{ backdropFilter: 'blur(0px)' }}
        animate={{ backdropFilter: 'blur(12px)' }}
        exit={{ backdropFilter: 'blur(0px)' }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-black/60"
      />

      {/* Modal Window - macOS Style */}
      <motion.div
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 10, opacity: 0 }}
        transition={{ 
          type: 'spring', 
          stiffness: 400, 
          damping: 30,
          opacity: { duration: 0.2 }
        }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-[#0A1929] rounded-2xl shadow-2xl overflow-hidden border border-[#00F0FF]/20"
        style={{
          boxShadow: `0 20px 60px rgba(0, 240, 255, 0.2), 0 0 0 1px ${feature.color}30`,
        }}
      >
        {/* macOS Window Controls */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/30 bg-[#0A1929]/95 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="w-3 h-3 rounded-full bg-[#FF5F57] hover:bg-[#FF5F57]/80 transition-colors"
            />
            <div className="w-3 h-3 rounded-full bg-[#FEBC2E] opacity-50" />
            <div className="w-3 h-3 rounded-full bg-[#28C840] opacity-50" />
          </div>
          
          <div className="flex items-center gap-3">
            {feature.icon && (
              <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
            )}
            <h3 className="text-lg font-bold text-[#E0F7FF]">{feature.title}</h3>
          </div>

          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </motion.button>
        </div>

        {/* Content Area */}
        <div className="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground font-mono mb-8 text-lg leading-relaxed"
          >
            <span className="syntax-comment">// </span>
            {feature.description}
          </motion.p>

          {/* Terminal-Style Output with Auto-Generating Effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#000000] rounded-xl border p-6 font-mono text-sm"
            style={{ borderColor: `${feature.color}30` }}
          >
            {/* Terminal Header */}
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border/20">
              <Terminal className="w-4 h-4" style={{ color: feature.color }} />
              <span className="text-xs" style={{ color: `${feature.color}80` }}>
                analysis_output.log
              </span>
              {isGenerating && (
                <motion.div
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="ml-auto flex items-center gap-2 text-xs"
                  style={{ color: feature.color }}
                >
                  <Sparkles className="w-3 h-3" />
                  Generating...
                </motion.div>
              )}
            </div>

            {/* Auto-Generating Lines */}
            <div className="space-y-3">
              {feature.detailedContent.map((line, index) => (
                <AnimatePresence key={index}>
                  {index <= visibleLines && (
                    <motion.div
                      initial={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      transition={{ 
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      className="flex items-start gap-3"
                    >
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 500, damping: 25 }}
                        style={{ color: feature.color }}
                      >
                        {index === feature.detailedContent.length - 1 ? '✓' : '▸'}
                      </motion.span>
                      <span className="text-[#E0F7FF] flex-1">
                        {line}
                        {index === visibleLines && isGenerating && (
                          <motion.span
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ duration: 0.8, repeat: Infinity }}
                            style={{ color: feature.color }}
                            className="ml-1"
                          >
                            _
                          </motion.span>
                        )}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              ))}
            </div>

            {/* Completion Message */}
            {!isGenerating && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 pt-4 border-t border-border/20 flex items-center gap-2 text-sm"
                style={{ color: feature.color }}
              >
                <Sparkles className="w-4 h-4" />
                <span>Analysis complete • Ready to use</span>
              </motion.div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
