import { motion } from 'framer-motion';
import { Terminal, ArrowDown, GitBranch, Cpu, Target, Wrench } from 'lucide-react';

export default function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      title: 'Connect Repository',
      description: 'Link your GitHub, GitLab, or Bitbucket repository in seconds with our secure OAuth integration.',
      icon: GitBranch,
      codeSnippet: 'git clone <repo-url>',
      color: '#00F0FF',
    },
    {
      number: '02',
      title: 'AI Scans Codebase',
      description: 'Our advanced AI engine analyzes code structure, complexity, dependencies, and potential issues.',
      icon: Cpu,
      codeSnippet: 'npm run analyze',
      color: '#00D9FF',
    },
    {
      number: '03',
      title: 'Prioritize Improvements',
      description: 'Visualize and manage actionable recommendations that enhance maintainability and code health.',
      icon: Target,
      codeSnippet: 'Prioritize',
      color: '#00F0FF',
    },
    {
      number: '04',
      title: 'Follow Recommendations',
      description: 'Implement AI-powered refactoring suggestions to improve code quality and reduce technical debt.',
      icon: Wrench,
      codeSnippet: 'apply fixes --auto',
      color: '#00D9FF',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00F0FF08_1px,transparent_1px),linear-gradient(to_bottom,#00F0FF08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-[#00F0FF]">Simplify</span> , and 0ptimize your Debt
          </h2>
          <p className="text-xl text-muted-foreground font-mono max-w-2xl mx-auto">
            <span className="syntax-comment">// </span>
            Effortlessly connecting your team can track code health together.
          </p>
        </motion.div>

        {/* Innovative Zigzag Timeline Layout */}
        <div className="relative">
          {/* Central Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00F0FF]/20 via-[#00F0FF]/50 to-[#00F0FF]/20 transform -translate-x-1/2" />

          <div className="space-y-16 lg:space-y-24">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative"
                >
                  <div className={`flex flex-col lg:flex-row items-center gap-8 ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                    {/* Content Card */}
                    <div className="w-full lg:w-5/12">
                      <div className="group editor-card hover-lift p-6 relative">
                        {/* VS Code Title Bar */}
                        <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
                          <div className="vscode-controls">
                            <div className="vscode-control red" />
                            <div className="vscode-control yellow" />
                            <div className="vscode-control green" />
                          </div>
                          <span className="text-xs font-mono text-muted-foreground ml-2">step_{step.number}.tsx</span>
                        </div>

                        {/* Step Header */}
                        <div className="flex items-center gap-4 mb-4">
                          <div className="relative">
                            <div className="absolute inset-0 bg-[#00F0FF] blur-xl opacity-30 animate-pulse" />
                            <div className="relative p-4 rounded-xl bg-gradient-to-br from-[#00F0FF]/20 to-[#00D9FF]/10 border border-[#00F0FF]/30">
                              {step.icon && (
                                <step.icon className="w-8 h-8" style={{ color: step.color }} />
                              )}
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-mono text-[#00F0FF] mb-1">STEP {step.number}</div>
                            <h3 className="text-2xl font-bold text-[#E0F7FF]">{step.title}</h3>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-muted-foreground font-mono leading-relaxed mb-4">
                          <span className="syntax-comment">// </span>
                          {step.description}
                        </p>

                        {/* Code Terminal */}
                        <div className="bg-[#0A1929] rounded-lg border border-[#00F0FF]/20 p-3 font-mono text-sm">
                          <div className="flex items-center gap-2 mb-2">
                            <Terminal className="w-3 h-3 text-[#00F0FF]" />
                            <span className="text-[#00F0FF]/60 text-xs">terminal</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[#00F0FF]">$</span>
                            <span className="text-[#E0F7FF]">{step.codeSnippet}</span>
                            <span className="animate-pulse text-[#00F0FF]">_</span>
                          </div>
                        </div>

                        {/* Hover Glow Effect */}
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#00F0FF]/0 to-[#00F0FF]/0 group-hover:from-[#00F0FF]/5 group-hover:to-[#00D9FF]/5 transition-all duration-500 pointer-events-none" />
                      </div>
                    </div>

                    {/* Center Node */}
                    <div className="hidden lg:flex w-2/12 justify-center relative z-10">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                        className="relative"
                      >
                        {/* Outer Glow Ring */}
                        <div className="absolute inset-0 rounded-full bg-[#00F0FF] blur-xl opacity-40 animate-pulse" />
                        
                        {/* Main Circle */}
                        <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#00F0FF] to-[#00D9FF] flex items-center justify-center border-4 border-[#0A1929] shadow-[0_0_30px_rgba(0,240,255,0.5)]">
                          <span className="text-2xl font-bold text-[#0A1929]">{step.number}</span>
                        </div>

                        {/* Connecting Arrow */}
                        {index < steps.length - 1 && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
                            className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4"
                          >
                            <ArrowDown className="w-6 h-6 text-[#00F0FF] animate-bounce" />
                          </motion.div>
                        )}
                      </motion.div>
                    </div>

                    {/* Visual Element - Decorative Code Block */}
                    <div className="w-full lg:w-5/12">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                        className="relative"
                      >
                        <div className="editor-card p-6 bg-gradient-to-br from-[#0A1929] to-[#0F1F2E] border-[#00F0FF]/30">
                          <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
                            <div className="vscode-controls">
                              <div className="vscode-control red" />
                              <div className="vscode-control yellow" />
                              <div className="vscode-control green" />
                            </div>
                            <span className="text-xs font-mono text-muted-foreground ml-2">output.log</span>
                          </div>
                          
                          <div className="space-y-2 font-mono text-xs">
                            <div className="text-[#00F0FF]/60">
                              <span className="text-[#00F0FF]">[INFO]</span> Processing step {step.number}...
                            </div>
                            <div className="text-[#00D9FF]/60">
                              <span className="text-[#00D9FF]">[PROGRESS]</span> {step.title}
                            </div>
                            <div className="flex items-center gap-2 text-[#00F0FF]">
                              <span>[SUCCESS]</span>
                              <div className="flex-1 h-1 bg-[#00F0FF]/20 rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  whileInView={{ width: '100%' }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
                                  className="h-full bg-gradient-to-r from-[#00F0FF] to-[#00D9FF]"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Mobile Center Node */}
                  <div className="lg:hidden flex justify-center mt-8">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className="relative"
                    >
                      <div className="absolute inset-0 rounded-full bg-[#00F0FF] blur-xl opacity-40" />
                      <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[#00F0FF] to-[#00D9FF] flex items-center justify-center border-4 border-[#0A1929]">
                        <span className="text-lg font-bold text-[#0A1929]">{step.number}</span>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
