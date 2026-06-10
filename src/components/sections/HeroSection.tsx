import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PixelatedCanvas } from '@/components/ui/PixelatedCanvas';
import { useMemo } from 'react';

export default function HeroSection() {
  // Memoize canvas props to prevent re-renders
  const mobileCanvasProps = useMemo(() => ({
    src: "/hero.png",
    width: 340,
    height: 252,
    className: "w-full h-full",
    cellSize: 4,
    dotScale: 0.85,
    shape: "circle" as const,
    interactive: true,
    distortionMode: "swirl" as const,
    distortionStrength: 5,
    distortionRadius: 100,
    followSpeed: 0.2,
    jitterStrength: 2,
    jitterSpeed: 2.5,
    dropoutStrength: 0.3,
    tintColor: "#00F0FF",
    tintStrength: 0.2,
    fadeOnLeave: true,
    fadeSpeed: 0.08,
    responsive: true,
    objectFit: "cover" as const,
  }), []);

  const desktopCanvasProps = useMemo(() => ({
    src: "/hero.png",
    width: 560,
    height: 460,
    className: "w-full h-full",
    cellSize: 4,
    dotScale: 0.85,
    shape: "circle" as const,
    interactive: true,
    distortionMode: "swirl" as const,
    distortionStrength: 5,
    distortionRadius: 100,
    followSpeed: 0.2,
    jitterStrength: 2,
    jitterSpeed: 2.5,
    dropoutStrength: 0.3,
    tintColor: "#00F0FF",
    tintStrength: 0.2,
    fadeOnLeave: true,
    fadeSpeed: 0.08,
    responsive: false,
    objectFit: "cover" as const,
  }), []);

  return (
    <section id="home" className="relative pt-20 md:pt-32 pb-12 md:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* MacBook Window with Tabs - Parent Container */}
        <div className="rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-b from-[#00D9FF]/50 to-[#0A1929]/50 backdrop-blur-sm border border-[#00F0FF]/30">
          {/* Safari-style Tab Bar */}
          <div className="bg-gradient-to-b from-[#00D9FF]/80 to-[#0A1929]/80 px-4 py-2 border-b border-[#00F0FF]/30">
            <div className="flex items-center gap-2">
              {/* macOS Window Controls */}
              <div className="flex items-center gap-2 pr-4">
                <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors cursor-pointer" />
                <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors cursor-pointer" />
                <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors cursor-pointer" />
              </div>
              
              {/* Active Tab */}
              <div className="relative px-6 py-2 bg-[#0A1929]/90 rounded-t-lg shadow-lg">
                <span className="text-sm font-medium text-[#E0F7FF]">DebtIQ Code Galaxy</span>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00F0FF]" />
              </div>
            </div>
          </div>
          
          {/* Tab Content */}
          <div className="bg-[#0A1929]/95 backdrop-blur-sm p-4 sm:p-6 md:p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Hero Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4 md:space-y-6"
              >
            <div className="inline-block">
              <span className="px-4 py-2 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/20 text-[#00F0FF] text-sm font-mono">
                <span className="animate-glow-pulse">●</span> AI-Powered Code Analysis
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              <span className="text-[#E0F7FF]">Identify</span> and{' '}
              <span className="text-[#00F0FF]">Prioritize</span>
              <br />
              Your Technical Debt
            </h1>
            
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground font-mono leading-relaxed">
              <span className="syntax-comment">// </span>
              Welcome to DebtIQ, Smarter Debt Insights with AI Precision.
We designed to transform code management and optimization to our intelligent dashboard scans to Debt Scores.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://DebtIQ.com/" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-[#00F0FF] hover:bg-[#00D9FF] text-[#0A1929] font-bold shadow-lg shadow-[#00F0FF]/50 hover:shadow-[#00F0FF]/70 transition-all group w-full sm:w-auto">
                  <span className="terminal-text">Begin Here</span>
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a href="#demo">
                <Button size="lg" variant="outline" className="border-[#00F0FF]/50 hover:bg-[#00F0FF]/20 font-semibold text-[#E0F7FF] hover:border-[#00F0FF] transition-all w-full sm:w-auto">
                  Watch Trial
                </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 sm:gap-6 md:gap-8 pt-4 md:pt-8">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#00F0FF]">85%+</div>
                <div className="text-xs sm:text-sm text-muted-foreground font-mono">Refactoring Efficiency</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#00F0FF]">1200+</div>
                <div className="text-xs sm:text-sm text-muted-foreground font-mono">Development Teams</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#00F0FF]">70%</div>
                <div className="text-xs sm:text-sm text-muted-foreground font-mono">Code Maintenance</div>
              </div>
            </div>
          </motion.div>

          {/* Hero Image - MacBook Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mt-8 lg:mt-0 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-none mx-auto"
          >
            {/* MacBook Pro Mockup */}
            <div className="relative group hover-lift">
              {/* MacBook Screen Bezel */}
              <div className="relative rounded-xl md:rounded-2xl bg-gradient-to-b from-[#00D9FF] to-[#0A1929] p-2 md:p-3 shadow-2xl">
                {/* Screen Notch (MacBook Pro style) - Hidden on mobile */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 md:w-32 h-4 md:h-6 bg-[#0A1929] rounded-b-xl md:rounded-b-2xl z-10 hidden sm:block" />
                
                {/* Screen */}
                <div className="relative rounded-lg overflow-hidden bg-[#0A1929]">
                  {/* Apple Browser Window */}
                  <div className="bg-[#0A1929]/95 backdrop-blur-sm">
                    {/* Browser Header with macOS Controls */}
                    <div className="bg-gradient-to-b from-[#00D9FF]/50 to-[#0A1929]/30 px-2 sm:px-4 py-2 sm:py-3 border-b border-[#00F0FF]/30">
                      <div className="flex items-center gap-2 sm:gap-3">
                        {/* macOS Window Controls */}
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors cursor-pointer shadow-sm" />
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors cursor-pointer shadow-sm" />
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors cursor-pointer shadow-sm" />
                        </div>
                        
                        {/* Browser Tab */}
                        <div className="flex-1 flex items-center justify-center max-w-md mx-auto">
                          <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-1 sm:py-1.5 rounded-lg bg-[#0A1929]/80 border border-[#00F0FF]/50 shadow-sm w-full">
                            <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E0F7FF]/60 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            <span className="text-[10px] sm:text-xs font-mono text-[#E0F7FF]/60 truncate">
                              debtiq.com
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Browser Content */}
                    <div className="bg-[#0A1929] w-full h-[270px] sm:h-[500px] flex items-center justify-center overflow-hidden">
                      {/* Mobile Canvas */}
                      <div className="block sm:hidden w-[365px] h-[270px]">
                        <PixelatedCanvas {...mobileCanvasProps} />
                      </div>
                      {/* Desktop Canvas */}
                      <div className="hidden sm:block w-full h-full">
                        <PixelatedCanvas {...desktopCanvasProps} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* MacBook Base/Keyboard */}
              <div className="relative h-2 sm:h-3 md:h-4 bg-gradient-to-b from-[#00D9FF] to-[#0A1929] rounded-b-lg md:rounded-b-xl shadow-xl">
                <div className="absolute inset-x-0 top-0 h-0.5 sm:h-1 bg-gradient-to-b from-[#00F0FF]/50 to-transparent" />
              </div>
              
              {/* MacBook Bottom Shadow */}
              <div className="absolute -bottom-4 sm:-bottom-6 md:-bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-4 sm:h-6 md:h-8 bg-[#0A1929]/40 blur-2xl rounded-full" />
            </div>
            
            {/* Glow Effect */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#00F0FF]/20 rounded-full blur-3xl animate-pulse" />
          </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
