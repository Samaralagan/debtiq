export default function CodeBefore() {
  return (
    <div className="w-full h-full bg-[#1e1e1e] p-6 overflow-auto font-mono text-sm">
      {/* VS Code Style Header */}
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-700">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-gray-400 text-xs ml-2">legacy_code.tsx</span>
      </div>

      {/* Code Content - Before (Messy Code) */}
      <div className="space-y-1">
        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">1</span>
          <span className="text-purple-400">import</span>
          <span className="text-white"> * </span>
          <span className="text-purple-400">as</span>
          <span className="text-white"> React </span>
          <span className="text-purple-400">from</span>
          <span className="text-green-400"> 'react'</span>
          <span className="text-white">;</span>
        </div>
        
        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">2</span>
          <span className="text-purple-400">import</span>
          <span className="text-white"> {'{'} useState, useEffect, useCallback {'}'} </span>
          <span className="text-purple-400">from</span>
          <span className="text-green-400"> 'react'</span>
          <span className="text-white">;</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">3</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">4</span>
          <span className="text-gray-500">// TODO: Fix this mess</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">5</span>
          <span className="text-purple-400">function</span>
          <span className="text-yellow-300"> UserDashboard</span>
          <span className="text-white">() {'{'}</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">6</span>
          <span className="text-white ml-4">  </span>
          <span className="text-purple-400">const</span>
          <span className="text-white"> [data, setData] = </span>
          <span className="text-yellow-300">useState</span>
          <span className="text-white">(</span>
          <span className="text-orange-400">null</span>
          <span className="text-white">);</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">7</span>
          <span className="text-white ml-4">  </span>
          <span className="text-purple-400">const</span>
          <span className="text-white"> [loading, setLoading] = </span>
          <span className="text-yellow-300">useState</span>
          <span className="text-white">(</span>
          <span className="text-orange-400">false</span>
          <span className="text-white">);</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">8</span>
          <span className="text-white ml-4">  </span>
          <span className="text-purple-400">const</span>
          <span className="text-white"> [error, setError] = </span>
          <span className="text-yellow-300">useState</span>
          <span className="text-white">(</span>
          <span className="text-orange-400">null</span>
          <span className="text-white">);</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">9</span>
          <span className="text-white ml-4">  </span>
          <span className="text-purple-400">const</span>
          <span className="text-white"> [users, setUsers] = </span>
          <span className="text-yellow-300">useState</span>
          <span className="text-white">([]);</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">10</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">11</span>
          <span className="text-white ml-4">  </span>
          <span className="text-gray-500">// Duplicate API calls</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">12</span>
          <span className="text-white ml-4">  </span>
          <span className="text-yellow-300">useEffect</span>
          <span className="text-white">(() =&gt; {'{'}</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">13</span>
          <span className="text-white ml-8">    </span>
          <span className="text-yellow-300">fetch</span>
          <span className="text-white">(</span>
          <span className="text-green-400">'/api/users'</span>
          <span className="text-white">)</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">14</span>
          <span className="text-white ml-8">      .</span>
          <span className="text-yellow-300">then</span>
          <span className="text-white">(res =&gt; res.</span>
          <span className="text-yellow-300">json</span>
          <span className="text-white">())</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">15</span>
          <span className="text-white ml-8">      .</span>
          <span className="text-yellow-300">then</span>
          <span className="text-white">(data =&gt; </span>
          <span className="text-yellow-300">setData</span>
          <span className="text-white">(data))</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">16</span>
          <span className="text-white ml-8">      .</span>
          <span className="text-yellow-300">catch</span>
          <span className="text-white">(err =&gt; </span>
          <span className="text-blue-400">console</span>
          <span className="text-white">.</span>
          <span className="text-yellow-300">log</span>
          <span className="text-white">(err));</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">17</span>
          <span className="text-white ml-4">  {'}'}, []);</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">18</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">19</span>
          <span className="text-white ml-4">  </span>
          <span className="text-yellow-300">useEffect</span>
          <span className="text-white">(() =&gt; {'{'}</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">20</span>
          <span className="text-white ml-8">    </span>
          <span className="text-yellow-300">fetch</span>
          <span className="text-white">(</span>
          <span className="text-green-400">'/api/users'</span>
          <span className="text-white">)</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">21</span>
          <span className="text-white ml-8">      .</span>
          <span className="text-yellow-300">then</span>
          <span className="text-white">(res =&gt; res.</span>
          <span className="text-yellow-300">json</span>
          <span className="text-white">())</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">22</span>
          <span className="text-white ml-8">      .</span>
          <span className="text-yellow-300">then</span>
          <span className="text-white">(users =&gt; </span>
          <span className="text-yellow-300">setUsers</span>
          <span className="text-white">(users));</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">23</span>
          <span className="text-white ml-4">  {'}'}, []);</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">24</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">25</span>
          <span className="text-white ml-4">  </span>
          <span className="text-purple-400">return</span>
          <span className="text-white"> (</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">26</span>
          <span className="text-white ml-8">    &lt;</span>
          <span className="text-green-300">div</span>
          <span className="text-white">&gt;{'{'}</span>
          <span className="text-white">data</span>
          <span className="text-white">{'}'}&lt;/</span>
          <span className="text-green-300">div</span>
          <span className="text-white">&gt;</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">27</span>
          <span className="text-white ml-4">  );</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">28</span>
          <span className="text-white">{'}'}</span>
        </div>
      </div>

      {/* Error Indicators */}
      <div className="mt-6 space-y-2">
        <div className="flex items-center gap-2 text-red-400 text-xs">
          <span className="w-2 h-2 rounded-full bg-red-500" />
          <span>3 duplicate API calls detected</span>
        </div>
        <div className="flex items-center gap-2 text-yellow-400 text-xs">
          <span className="w-2 h-2 rounded-full bg-yellow-500" />
          <span>Poor error handling</span>
        </div>
        <div className="flex items-center gap-2 text-orange-400 text-xs">
          <span className="w-2 h-2 rounded-full bg-orange-500" />
          <span>Unused state variables</span>
        </div>
      </div>
    </div>
  );
}
