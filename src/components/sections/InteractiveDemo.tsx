import { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Sparkles, AlertTriangle, CheckCircle2, XCircle, TrendingDown, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

type TabType = 'debt' | 'quality';

interface DebtAnalysis {
  score: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  issues: Array<{
    type: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
  }>;
  metrics: {
    complexity: number;
    maintainability: number;
    duplicateCode: number;
  };
}

interface QualityAnalysis {
  score: number;
  metrics: {
    complexity: number;
    maintainability: number;
    testability: number;
    security: number;
  };
  issues: Array<{
    type: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    line?: number;
  }>;
  suggestions: string[];
}

const InteractiveDemo = memo(function InteractiveDemo() {
  const [activeTab, setActiveTab] = useState<TabType>('debt');
  const [code, setCode] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [debtResult, setDebtResult] = useState<DebtAnalysis | null>(null);
  const [qualityResult, setQualityResult] = useState<QualityAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadSampleCode = () => {
    const sample = `function getUserData(userId) {
  var data = null;
  var error = null;
  
  // TODO: Fix this
  fetch('/api/users/' + userId)
    .then(response => response.json())
    .then(result => {
      data = result;
    })
    .catch(err => {
      error = err;
    });
  
  // Duplicate code
  fetch('/api/users/' + userId)
    .then(response => response.json())
    .then(result => {
      console.log(result);
    });
  
  return data;
}`;
    setCode(sample);
  };

  const analyzeDebt = async () => {
    if (!code.trim()) {
      setError('Please enter some code to analyze');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setDebtResult(null);

    try {
      console.log('🚀 Starting Technical Debt analysis...');
      console.log('📝 Code length:', code.length, 'characters');
      
      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            {
              role: 'system',
              content: `You are an expert at analyzing technical debt. Analyze the code and return ONLY valid JSON with this structure:
{
  "score": number (0-100, higher means less debt),
  "riskLevel": "low" | "medium" | "high" | "critical",
  "issues": [
    {
      "type": string,
      "severity": "low" | "medium" | "high" | "critical",
      "description": string
    }
  ],
  "metrics": {
    "complexity": number (0-100),
    "maintainability": number (0-100),
    "duplicateCode": number (0-100, percentage of duplicate code)
  }
}

Focus on: code complexity, duplicate code, outdated patterns, maintainability issues, and technical debt indicators. Return ONLY the JSON, no markdown.`
            },
            {
              role: 'user',
              content: `Analyze technical debt in this code:\n\n${code}`
            }
          ],
          temperature: 0.3,
          max_tokens: 1500,
        }),
      });

      console.log('📡 API Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ API Error:', errorText);
        throw new Error(`API error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log('📦 Raw API response:', data);
      
      const analysisText = data.choices[0]?.message?.content;
      console.log('📄 Analysis text:', analysisText);
      
      if (!analysisText) {
        throw new Error('No content in API response');
      }

      const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        console.error('❌ Could not extract JSON from:', analysisText);
        throw new Error('Invalid response format - no JSON found');
      }

      console.log('🔍 Extracted JSON:', jsonMatch[0]);
      const analysis: DebtAnalysis = JSON.parse(jsonMatch[0]);
      console.log('✅ Parsed analysis:', analysis);
      
      setDebtResult(analysis);
    } catch (err) {
      console.error('💥 Analysis error:', err);
      setError(err instanceof Error ? err.message : 'Failed to analyze code');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const analyzeQuality = async () => {
    if (!code.trim()) {
      setError('Please enter some code to analyze');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setQualityResult(null);

    try {
      console.log('🚀 Starting Code Quality analysis...');
      console.log('📝 Code length:', code.length, 'characters');
      
      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            {
              role: 'system',
              content: `You are an expert code quality analyzer. Analyze the code and return ONLY valid JSON with this structure:
{
  "score": number (0-100, higher is better),
  "metrics": {
    "complexity": number (0-100),
    "maintainability": number (0-100),
    "testability": number (0-100),
    "security": number (0-100)
  },
  "issues": [
    {
      "type": string,
      "severity": "low" | "medium" | "high" | "critical",
      "description": string,
      "line": number (optional)
    }
  ],
  "suggestions": [string]
}

Analyze for: code quality, best practices, security issues, performance, maintainability, and testability. Return ONLY the JSON, no markdown.`
            },
            {
              role: 'user',
              content: `Analyze code quality and risks:\n\n${code}`
            }
          ],
          temperature: 0.3,
          max_tokens: 1500,
        }),
      });

      console.log('📡 API Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ API Error:', errorText);
        throw new Error(`API error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log('📦 Raw API response:', data);
      
      const analysisText = data.choices[0]?.message?.content;
      console.log('📄 Analysis text:', analysisText);
      
      if (!analysisText) {
        throw new Error('No content in API response');
      }

      const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        console.error('❌ Could not extract JSON from:', analysisText);
        throw new Error('Invalid response format - no JSON found');
      }

      console.log('🔍 Extracted JSON:', jsonMatch[0]);
      const analysis: QualityAnalysis = JSON.parse(jsonMatch[0]);
      console.log('✅ Parsed analysis:', analysis);
      
      setQualityResult(analysis);
    } catch (err) {
      console.error('💥 Analysis error:', err);
      setError(err instanceof Error ? err.message : 'Failed to analyze code');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAnalyze = () => {
    if (activeTab === 'debt') {
      analyzeDebt();
    } else {
      analyzeQuality();
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-400 bg-green-500/10 border-green-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      case 'high': return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
      case 'critical': return 'text-red-400 bg-red-500/10 border-red-500/30';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'low': return <CheckCircle2 className="w-4 h-4 text-green-400" />;
      case 'medium': return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      case 'high': return <AlertTriangle className="w-4 h-4 text-orange-400" />;
      case 'critical': return <XCircle className="w-4 h-4 text-red-400" />;
      default: return null;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
      {/* Left: Code Input */}
      <div className="space-y-4 order-1">
        {/* Tabs */}
        <div className="flex gap-2 p-1 bg-[#0A1929]/50 rounded-lg border border-[#00F0FF]/20">
          <button
            onClick={() => setActiveTab('debt')}
            className={`flex-1 flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 sm:py-3 rounded-md font-mono text-xs sm:text-sm transition-all ${
              activeTab === 'debt'
                ? 'bg-[#00F0FF] text-[#0A1929] font-semibold'
                : 'text-[#E0F7FF] hover:bg-[#00F0FF]/10'
            }`}
          >
            <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
            <span className="hidden sm:inline">Technical Debt Score</span>
            <span className="sm:hidden">Debt Score</span>
          </button>
          <button
            onClick={() => setActiveTab('quality')}
            className={`flex-1 flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 sm:py-3 rounded-md font-mono text-xs sm:text-sm transition-all ${
              activeTab === 'quality'
                ? 'bg-[#00F0FF] text-[#0A1929] font-semibold'
                : 'text-[#E0F7FF] hover:bg-[#00F0FF]/10'
            }`}
          >
            <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
            <span className="hidden sm:inline">Code Quality & Risk</span>
            <span className="sm:hidden">Quality & Risk</span>
          </button>
        </div>

        {/* Code Editor */}
        <div className="editor-card p-4 border-2 border-[#00F0FF]/40 shadow-[0_0_30px_rgba(0,240,255,0.2)]">
          <div className="flex items-center gap-2 pb-3 mb-4 border-b border-[#00F0FF]/30">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-xs font-mono text-muted-foreground ml-2">your_code.tsx</span>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="// Paste your code here for AI analysis..."
            className="w-full h-64 sm:h-80 lg:h-96 bg-[#1e1e1e] text-[#E0F7FF] font-mono text-xs sm:text-sm p-3 sm:p-4 rounded-lg border-2 border-[#00F0FF]/60 focus:border-[#00F0FF] focus:outline-none focus:ring-2 focus:ring-[#00F0FF]/30 resize-none shadow-[0_0_20px_rgba(0,240,255,0.2)]"
            disabled={isAnalyzing}
          />
          <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            
            <Button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !code.trim()}
              className="bg-[#00F0FF] hover:bg-[#00D9FF] text-[#0A1929] font-semibold w-full sm:w-auto"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Analyze Code
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Right: Results */}
      <div className="space-y-4 order-2">
        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="editor-card p-4 border-red-500/30"
            >
              <div className="flex items-center gap-2 text-red-400">
                <XCircle className="w-5 h-5" />
                <span className="font-mono text-sm">{error}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Technical Debt Results */}
        <AnimatePresence mode="wait">
          {activeTab === 'debt' && debtResult && (
            <motion.div
              key="debt-results"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {/* Score Card */}
              <div className="editor-card p-4 sm:p-6">
                <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground ml-2">debt_score.json</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl sm:text-5xl font-bold text-[#00F0FF]">{debtResult.score}</span>
                      <span className="text-xl sm:text-2xl text-muted-foreground">/100</span>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-muted-foreground">
                      <span className="syntax-comment">// </span>
                      Technical Debt Score
                    </p>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${debtResult.score}%` }}
                      transition={{ duration: 1 }}
                      className="h-full bg-gradient-to-r from-[#00F0FF] to-[#00D9FF]"
                    />
                  </div>
                </div>
              </div>

              {/* Risk Level */}
              <div className="editor-card p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#E0F7FF] mb-2">Risk Level</h3>
                    <p className="text-xs sm:text-sm font-mono text-muted-foreground">
                      <span className="syntax-comment">// </span>
                      Overall technical debt risk
                    </p>
                  </div>
                  <div className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full border ${getRiskColor(debtResult.riskLevel)}`}>
                    <span className="text-base sm:text-lg font-bold uppercase">{debtResult.riskLevel}</span>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="editor-card p-4 sm:p-6">
                <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground ml-2">metrics.json</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-mono text-muted-foreground">Complexity</span>
                    <span className="text-base sm:text-lg font-bold text-[#00F0FF]">{debtResult.metrics.complexity}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-mono text-muted-foreground">Maintainability</span>
                    <span className="text-base sm:text-lg font-bold text-[#00F0FF]">{debtResult.metrics.maintainability}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-mono text-muted-foreground">Duplicate Code</span>
                    <span className="text-base sm:text-lg font-bold text-orange-400">{debtResult.metrics.duplicateCode}%</span>
                  </div>
                </div>
              </div>

              {/* Issues */}
              {debtResult.issues.length > 0 && (
                <div className="editor-card p-4 sm:p-6">
                  <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground ml-2">issues.json</span>
                  </div>
                  <div className="space-y-3">
                    {debtResult.issues.map((issue, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border ${getRiskColor(issue.severity)}`}
                      >
                        <div className="flex items-start gap-2 sm:gap-3">
                          {getSeverityIcon(issue.severity)}
                          <div className="flex-1 min-w-0">
                            <div className="font-mono text-xs sm:text-sm font-semibold mb-1 break-words">{issue.type}</div>
                            <p className="text-xs font-mono text-muted-foreground break-words">{issue.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Quality Results */}
          {activeTab === 'quality' && qualityResult && (
            <motion.div
              key="quality-results"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {/* Score Card */}
              <div className="editor-card p-4 sm:p-6">
                <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground ml-2">quality_score.json</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl sm:text-5xl font-bold text-[#00F0FF]">{qualityResult.score}</span>
                      <span className="text-xl sm:text-2xl text-muted-foreground">/100</span>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-muted-foreground">
                      <span className="syntax-comment">// </span>
                      Code Quality Score
                    </p>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${qualityResult.score}%` }}
                      transition={{ duration: 1 }}
                      className="h-full bg-gradient-to-r from-[#00F0FF] to-[#00D9FF]"
                    />
                  </div>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="editor-card p-4 sm:p-6">
                <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground ml-2">metrics.json</span>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {Object.entries(qualityResult.metrics).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-2xl sm:text-3xl font-bold text-[#00F0FF] mb-1">{value}</div>
                      <div className="text-[10px] sm:text-xs font-mono text-muted-foreground capitalize">{key}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Issues */}
              {qualityResult.issues.length > 0 && (
                <div className="editor-card p-4 sm:p-6">
                  <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground ml-2">issues.json</span>
                  </div>
                  <div className="space-y-3">
                    {qualityResult.issues.map((issue, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border ${getRiskColor(issue.severity)}`}
                      >
                        <div className="flex items-start gap-2 sm:gap-3">
                          {getSeverityIcon(issue.severity)}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <span className="font-mono text-xs sm:text-sm font-semibold break-words">{issue.type}</span>
                              {issue.line && (
                                <span className="text-xs font-mono text-muted-foreground">Line {issue.line}</span>
                              )}
                            </div>
                            <p className="text-xs font-mono text-muted-foreground break-words">{issue.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Suggestions */}
              {qualityResult.suggestions.length > 0 && (
                <div className="editor-card p-4 sm:p-6">
                  <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground ml-2">suggestions.json</span>
                  </div>
                  <div className="space-y-2">
                    {qualityResult.suggestions.map((suggestion, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-3 rounded-lg bg-[#00F0FF]/5 border border-[#00F0FF]/10"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00F0FF] flex-shrink-0 mt-0.5" />
                        <p className="text-sm font-mono text-muted-foreground">{suggestion}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!debtResult && !qualityResult && !error && !isAnalyzing && (
          <div className="editor-card p-12 text-center">
            <Sparkles className="w-12 h-12 text-[#00F0FF]/30 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-[#E0F7FF] mb-2">Ready to Analyze</h3>
            <p className="text-sm font-mono text-muted-foreground">
              <span className="syntax-comment">// </span>
              Paste your code and click "Analyze Code"
            </p>
          </div>
        )}
      </div>
    </div>
  );
});

export default InteractiveDemo;
