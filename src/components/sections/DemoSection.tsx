import { motion } from 'framer-motion';
import React, { useState, useRef, useCallback, useEffect, memo } from 'react';
import { MoreVertical } from 'lucide-react';
import InteractiveDemo from './InteractiveDemo';

// Inline CompareCodeView Component
const CompareCodeView = memo(function CompareCodeView() {
  const [sliderXPercent, setSliderXPercent] = useState(50);
  const [isHovered, setIsHovered] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  // Auto-play animation
  useEffect(() => {
    if (isHovered) return;

    const startTime = Date.now();
    const duration = 4000; // 4 seconds for one complete cycle

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = (elapsed % (duration * 2)) / duration;
      
      // Create smooth back-and-forth animation
      const percentage = progress <= 1 
        ? progress * 100  // 0 to 100
        : (2 - progress) * 100; // 100 to 0

      setSliderXPercent(percentage);
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isHovered]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!sliderRef.current || !isHovered) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = (x / rect.width) * 100;
    setSliderXPercent(Math.max(0, Math.min(100, percent)));
  }, [isHovered]);

  return (
    <div
      ref={sliderRef}
      className="relative w-full h-[500px] md:h-[600px] rounded-2xl overflow-hidden cursor-col-resize"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Slider Line */}
      <div
        className="absolute top-0 h-full w-px bg-gradient-to-b from-transparent via-[#00F0FF] to-transparent z-30"
        style={{ left: `${sliderXPercent}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -right-2.5 h-8 w-5 rounded-md bg-[#00F0FF] flex items-center justify-center shadow-lg">
          <MoreVertical className="h-4 w-4 text-[#0A1929]" />
        </div>
      </div>

      {/* After (Right side - shows when slider moves left) */}
      <div className="absolute inset-0 z-10">
        <CodeAfter />
      </div>

      {/* Before (Left side - clips based on slider) */}
      <div
        className="absolute inset-0 z-20"
        style={{
          clipPath: `inset(0 ${100 - sliderXPercent}% 0 0)`,
        }}
      >
        <CodeBefore />
      </div>
    </div>
  );
});

// Code Before Component (Inline)
const CodeBefore = memo(function CodeBefore() {
  return (
    <div className="w-full h-full bg-[#1e1e1e] p-4 md:p-6 overflow-hidden font-mono flex flex-col">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-700 flex-shrink-0">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-gray-400 text-xs ml-2">legacy_code.tsx</span>
      </div>

      <div className="space-y-0.5 text-[10px] md:text-xs flex-1 overflow-hidden">
        <div><span className="text-gray-600">1</span> <span className="text-purple-400">import</span> <span className="text-white">* </span><span className="text-purple-400">as</span> <span className="text-white">React </span><span className="text-purple-400">from</span> <span className="text-green-400">'react'</span>;</div>
        <div><span className="text-gray-600">2</span> <span className="text-purple-400">import</span> <span className="text-white">{'{'} useState, useEffect {'}'} </span><span className="text-purple-400">from</span> <span className="text-green-400">'react'</span>;</div>
        <div><span className="text-gray-600">3</span></div>
        <div><span className="text-gray-600">4</span> <span className="text-gray-500">// TODO: Fix this mess</span></div>
        <div><span className="text-gray-600">5</span> <span className="text-purple-400">function</span> <span className="text-yellow-300">UserDashboard</span>() {'{'}</div>
        <div><span className="text-gray-600">6</span>   <span className="text-purple-400">const</span> [data, setData] = <span className="text-yellow-300">useState</span>(<span className="text-orange-400">null</span>);</div>
        <div><span className="text-gray-600">7</span>   <span className="text-purple-400">const</span> [loading, setLoading] = <span className="text-yellow-300">useState</span>(<span className="text-orange-400">false</span>);</div>
        <div><span className="text-gray-600">8</span>   <span className="text-purple-400">const</span> [error, setError] = <span className="text-yellow-300">useState</span>(<span className="text-orange-400">null</span>);</div>
        <div><span className="text-gray-600">9</span>   <span className="text-purple-400">const</span> [users, setUsers] = <span className="text-yellow-300">useState</span>([]);</div>
        <div><span className="text-gray-600">10</span></div>
        <div><span className="text-gray-600">11</span>   <span className="text-gray-500">// Duplicate API calls</span></div>
        <div><span className="text-gray-600">12</span>   <span className="text-yellow-300">useEffect</span>(() =&gt; {'{'}</div>
        <div><span className="text-gray-600">13</span>     <span className="text-yellow-300">fetch</span>(<span className="text-green-400">'/api/users'</span>)</div>
        <div><span className="text-gray-600">14</span>       .<span className="text-yellow-300">then</span>(res =&gt; res.<span className="text-yellow-300">json</span>())</div>
        <div><span className="text-gray-600">15</span>       .<span className="text-yellow-300">then</span>(data =&gt; <span className="text-yellow-300">setData</span>(data))</div>
        <div><span className="text-gray-600">16</span>       .<span className="text-yellow-300">catch</span>(err =&gt; <span className="text-blue-400">console</span>.<span className="text-yellow-300">log</span>(err));</div>
        <div><span className="text-gray-600">17</span>   {'}'}, []);</div>
        <div><span className="text-gray-600">18</span></div>
        <div><span className="text-gray-600">19</span>   <span className="text-yellow-300">useEffect</span>(() =&gt; {'{'}</div>
        <div><span className="text-gray-600">20</span>     <span className="text-yellow-300">fetch</span>(<span className="text-green-400">'/api/users'</span>)</div>
        <div><span className="text-gray-600">21</span>       .<span className="text-yellow-300">then</span>(res =&gt; res.<span className="text-yellow-300">json</span>())</div>
        <div><span className="text-gray-600">22</span>       .<span className="text-yellow-300">then</span>(users =&gt; <span className="text-yellow-300">setUsers</span>(users));</div>
        <div><span className="text-gray-600">23</span>   {'}'}, []);</div>
        <div><span className="text-gray-600">24</span></div>
        <div><span className="text-gray-600">25</span>   <span className="text-purple-400">return</span> (&lt;<span className="text-green-300">div</span>&gt;{'{'}data{'}'}&lt;/<span className="text-green-300">div</span>&gt;);</div>
        <div><span className="text-gray-600">26</span> {'}'}</div>
      </div>

      <div className="mt-auto pt-3 space-y-1.5 flex-shrink-0">
        <div className="flex items-center gap-2 text-red-400 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
          <span>3 duplicate API calls</span>
        </div>
        <div className="flex items-center gap-2 text-yellow-400 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
          <span>Poor error handling</span>
        </div>
      </div>
    </div>
  );
});

// Code After Component (Inline)
const CodeAfter = memo(function CodeAfter() {
  return (
    <div className="w-full h-full bg-[#1e1e1e] p-4 md:p-6 overflow-hidden font-mono flex flex-col">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-700 flex-shrink-0">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-gray-400 text-xs ml-2">optimized_code.tsx</span>
      </div>

      <div className="space-y-0.5 text-[10px] md:text-xs flex-1 overflow-hidden">
        <div><span className="text-gray-600">1</span> <span className="text-purple-400">import</span> <span className="text-white">{'{'} useState {'}'} </span><span className="text-purple-400">from</span> <span className="text-green-400">'react'</span>;</div>
        <div><span className="text-gray-600">2</span> <span className="text-purple-400">import</span> <span className="text-white">{'{'} useQuery {'}'} </span><span className="text-purple-400">from</span> <span className="text-green-400">'@tanstack/react-query'</span>;</div>
        <div><span className="text-gray-600">3</span></div>
        <div><span className="text-gray-600">4</span> <span className="text-gray-500">/**</span></div>
        <div><span className="text-gray-600">5</span> <span className="text-gray-500"> * Optimized user dashboard</span></div>
        <div><span className="text-gray-600">6</span> <span className="text-gray-500"> */</span></div>
        <div><span className="text-gray-600">7</span> <span className="text-purple-400">function</span> <span className="text-yellow-300">UserDashboard</span>() {'{'}</div>
        <div><span className="text-gray-600">8</span>   <span className="text-purple-400">const</span> {'{'} data, isLoading, error {'}'} = <span className="text-yellow-300">useQuery</span>({'{'}</div>
        <div><span className="text-gray-600">9</span>     queryKey: [<span className="text-green-400">'users'</span>],</div>
        <div><span className="text-gray-600">10</span>     queryFn: <span className="text-purple-400">async</span> () =&gt; {'{'}</div>
        <div><span className="text-gray-600">11</span>       <span className="text-purple-400">const</span> response = <span className="text-purple-400">await</span> <span className="text-yellow-300">fetch</span>(<span className="text-green-400">'/api/users'</span>);</div>
        <div><span className="text-gray-600">12</span>       <span className="text-purple-400">if</span> (!response.ok) {'{'}</div>
        <div><span className="text-gray-600">13</span>         <span className="text-purple-400">throw new</span> <span className="text-yellow-300">Error</span>(<span className="text-green-400">'Failed'</span>);</div>
        <div><span className="text-gray-600">14</span>       {'}'}</div>
        <div><span className="text-gray-600">15</span>       <span className="text-purple-400">return</span> response.<span className="text-yellow-300">json</span>();</div>
        <div><span className="text-gray-600">16</span>     {'}'},</div>
        <div><span className="text-gray-600">17</span>     staleTime: <span className="text-orange-400">5000</span>,</div>
        <div><span className="text-gray-600">18</span>   {'}'});</div>
        <div><span className="text-gray-600">19</span></div>
        <div><span className="text-gray-600">20</span>   <span className="text-purple-400">if</span> (isLoading) <span className="text-purple-400">return</span> &lt;<span className="text-green-300">LoadingSpinner</span> /&gt;;</div>
        <div><span className="text-gray-600">21</span>   <span className="text-purple-400">if</span> (error) <span className="text-purple-400">return</span> &lt;<span className="text-green-300">ErrorMessage</span> /&gt;;</div>
        <div><span className="text-gray-600">22</span></div>
        <div><span className="text-gray-600">23</span>   <span className="text-purple-400">return</span> &lt;<span className="text-green-300">UserList</span> users={'{'}data{'}'} /&gt;;</div>
        <div><span className="text-gray-600">24</span> {'}'}</div>
      </div>

      <div className="mt-auto pt-3 space-y-1.5 flex-shrink-0">
        <div className="flex items-center gap-2 text-green-400 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span>✓ Single optimized API call</span>
        </div>
        <div className="flex items-center gap-2 text-green-400 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span>✓ Proper error handling</span>
        </div>
        <div className="flex items-center gap-2 text-green-400 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span>✓ Automatic caching</span>
        </div>
      </div>
    </div>
  );
});

export default function DemoSection() {
  return (
    <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#00F0FF08,transparent_50%)]" />
      
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-[#00F0FF]">See</span> The Transformation
          </h2>
          <p className="text-xl text-muted-foreground font-mono max-w-2xl mx-auto">
            <span className="syntax-comment">// </span>
            Drag the slider to compare code before and after AI analysis
          </p>
        </motion.div>

        {/* Compare Component */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <div className="w-full flex items-center justify-center [perspective:1000px] [transform-style:preserve-3d]">
            <div
              style={{
                transform: "rotateX(5deg) translateZ(60px)",
              }}
              className="p-1.5 md:p-3 border-2 rounded-2xl bg-[#0A1929] border-[#00F0FF]/60 mx-auto w-full max-w-4xl shadow-[0_0_30px_rgba(0,240,255,0.4)] ring-1 ring-[#00F0FF]/20"
            >
              <CompareCodeView />
            </div>
          </div>
        </motion.div>

        {/* Labels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-between max-w-4xl mx-auto mb-8 px-4"
        >
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-full">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-sm font-mono text-red-400">Before: Technical Debt</span>
            </div>
            <p className="text-xs text-muted-foreground font-mono mt-2 ml-4">
              <span className="syntax-comment">// </span>
              Complex, hard to maintain
            </p>
          </div>
          <div className="text-right">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-mono text-green-400">After: Optimized</span>
            </div>
            <p className="text-xs text-muted-foreground font-mono mt-2 mr-4">
              <span className="syntax-comment">// </span>
              Clean, efficient code
            </p>
          </div>
        </motion.div>

        {/* Interactive Demo Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-[#00F0FF]">Try It</span> Live
            </h2>
            <p className="text-xl text-muted-foreground font-mono max-w-2xl mx-auto">
              <span className="syntax-comment">// </span>
              Paste your code and get real-time AI analysis
            </p>
          </div>
          <InteractiveDemo />
        </motion.div>

      </div>
    </section>
  );
}
