export default function CodeAfter() {
  return (
    <div className="w-full h-full bg-[#1e1e1e] p-6 overflow-auto font-mono text-sm">
      {/* VS Code Style Header */}
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-700">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-gray-400 text-xs ml-2">optimized_code.tsx</span>
      </div>

      {/* Code Content - After (Clean Code) */}
      <div className="space-y-1">
        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">1</span>
          <span className="text-purple-400">import</span>
          <span className="text-white"> {'{'} useState, useEffect {'}'} </span>
          <span className="text-purple-400">from</span>
          <span className="text-green-400"> 'react'</span>
          <span className="text-white">;</span>
        </div>
        
        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">2</span>
          <span className="text-purple-400">import</span>
          <span className="text-white"> {'{'} useQuery {'}'} </span>
          <span className="text-purple-400">from</span>
          <span className="text-green-400"> '@tanstack/react-query'</span>
          <span className="text-white">;</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">3</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">4</span>
          <span className="text-gray-500">/**</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">5</span>
          <span className="text-gray-500"> * Optimized user dashboard with proper</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">6</span>
          <span className="text-gray-500"> * error handling and caching</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">7</span>
          <span className="text-gray-500"> */</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">8</span>
          <span className="text-purple-400">function</span>
          <span className="text-yellow-300"> UserDashboard</span>
          <span className="text-white">() {'{'}</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">9</span>
          <span className="text-white ml-4">  </span>
          <span className="text-purple-400">const</span>
          <span className="text-white"> {'{'} data, isLoading, error {'}'} = </span>
          <span className="text-yellow-300">useQuery</span>
          <span className="text-white">({'{'}</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">10</span>
          <span className="text-white ml-8">    queryKey: [</span>
          <span className="text-green-400">'users'</span>
          <span className="text-white">],</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">11</span>
          <span className="text-white ml-8">    queryFn: </span>
          <span className="text-purple-400">async</span>
          <span className="text-white"> () =&gt; {'{'}</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">12</span>
          <span className="text-white ml-12">      </span>
          <span className="text-purple-400">const</span>
          <span className="text-white"> response = </span>
          <span className="text-purple-400">await</span>
          <span className="text-white"> </span>
          <span className="text-yellow-300">fetch</span>
          <span className="text-white">(</span>
          <span className="text-green-400">'/api/users'</span>
          <span className="text-white">);</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">13</span>
          <span className="text-white ml-12">      </span>
          <span className="text-purple-400">if</span>
          <span className="text-white"> (!response.ok) {'{'}</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">14</span>
          <span className="text-white ml-16">        </span>
          <span className="text-purple-400">throw</span>
          <span className="text-white"> </span>
          <span className="text-purple-400">new</span>
          <span className="text-white"> </span>
          <span className="text-yellow-300">Error</span>
          <span className="text-white">(</span>
          <span className="text-green-400">'Failed to fetch'</span>
          <span className="text-white">);</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">15</span>
          <span className="text-white ml-12">      {'}'}</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">16</span>
          <span className="text-white ml-12">      </span>
          <span className="text-purple-400">return</span>
          <span className="text-white"> response.</span>
          <span className="text-yellow-300">json</span>
          <span className="text-white">();</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">17</span>
          <span className="text-white ml-8">    {'}'},</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">18</span>
          <span className="text-white ml-8">    staleTime: </span>
          <span className="text-orange-400">5000</span>
          <span className="text-white">,</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">19</span>
          <span className="text-white ml-4">  {'}'});</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">20</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">21</span>
          <span className="text-white ml-4">  </span>
          <span className="text-purple-400">if</span>
          <span className="text-white"> (isLoading) </span>
          <span className="text-purple-400">return</span>
          <span className="text-white"> &lt;</span>
          <span className="text-green-300">LoadingSpinner</span>
          <span className="text-white"> /&gt;;</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">22</span>
          <span className="text-white ml-4">  </span>
          <span className="text-purple-400">if</span>
          <span className="text-white"> (error) </span>
          <span className="text-purple-400">return</span>
          <span className="text-white"> &lt;</span>
          <span className="text-green-300">ErrorMessage</span>
          <span className="text-white"> error={'{'}</span>
          <span className="text-white">error</span>
          <span className="text-white">{'}'} /&gt;;</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">23</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">24</span>
          <span className="text-white ml-4">  </span>
          <span className="text-purple-400">return</span>
          <span className="text-white"> (</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">25</span>
          <span className="text-white ml-8">    &lt;</span>
          <span className="text-green-300">UserList</span>
          <span className="text-white"> users={'{'}</span>
          <span className="text-white">data</span>
          <span className="text-white">{'}'} /&gt;</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">26</span>
          <span className="text-white ml-4">  );</span>
        </div>

        <div className="flex">
          <span className="text-gray-600 w-8 text-right mr-4">27</span>
          <span className="text-white">{'}'}</span>
        </div>
      </div>

      {/* Success Indicators */}
      <div className="mt-6 space-y-2">
        <div className="flex items-center gap-2 text-green-400 text-xs">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span>✓ Single optimized API call</span>
        </div>
        <div className="flex items-center gap-2 text-green-400 text-xs">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span>✓ Proper error handling</span>
        </div>
        <div className="flex items-center gap-2 text-green-400 text-xs">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span>✓ Automatic caching & revalidation</span>
        </div>
      </div>
    </div>
  );
}
