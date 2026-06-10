import { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Sparkles, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

interface AnalysisResult {
  technicalDebtScore: number;
  codeQualityScore: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  issues: Array<{
    type: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    line?: number;
  }>;
  suggestions: string[];
  metrics: {
    complexity: number;
    maintainability: number;
    testability: number;
    security: number;
  };
}

const LiveCodeAnalysis = memo(function LiveCodeAnalysis() {
  const [code, setCode] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const analyzeCode = async () => {
    if (!code.trim()) {
      setError('Please enter some code to analyze');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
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
              content: `You are an expert code analyzer. Analyze the provided code and return a JSON response with the following structure:
{
  "technicalDebtScore": number (0-100, higher is better),
  "codeQualityScore": number (0-100, higher is better),
  "riskLevel": "low" | "medium" | "high" | "critical",
  "issues": [
    {
      "type": string,
      "severity": "low" | "medium" | "high" | "critical",
      "description": string,
      "line": number (optional)
    }
  ],
  "suggestions": [string],
  "metrics": {
    "complexity": number (0-100),
    "maintainability": number (0-100),
    "testability": number (0-100),
    "security": number (0-100)
  }
}

Analyze for: code quality, technical debt, security issues, performance problems, maintainability, complexity, best practices, and potential bugs. Return ONLY valid JSON, no markdown or explanation.`
            },
            {
              role: 'user',
              content: `Analyze this code:\n\n${code}`
            }
          ],
          temperature: 0.3,
          max_tokens: 2000,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      const analysisText = data.choices[0]?.message?.content;

      if (!analysisText) {
        throw new Error('No analysis received from API');
      }

      // Parse the JSON response
      const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Invalid response format');
      }

      const analysis: AnalysisResult = JSON.parse(jsonMatch[0]);
      setResult(analysis);
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err instanceof Error ? err.message : 'Failed to analyze code');
    } finally {
      setIsAnalyzing(false);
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
    <div className="w-full space-y-6">
      {/* Code Input */}
      <div className="editor-card p-4">
        <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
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
          className="w-full h-64 bg-[#1e1e1e] text-[#E0F7FF] font-mono text-sm p-4 rounded-lg border border-border/30 focus:border-[#00F0FF]/50 focus:outline-none resize-none"
          disabled={isAnalyzing}
        />
        <div className="mt-4 flex items-center justify-between">
          
          <Button
            onClick={analyzeCode}
            disabled={isAnalyzing || !code.trim()}
            className="bg-[#00F0FF] hover:bg-[#00D9FF] text-[#0A1929] font-semibold"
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

      {/* Analysis Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="space-y-6"
          >
            {/* Scores */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Technical Debt Score */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="editor-card p-6"
              >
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
                      <span className="text-5xl font-bold text-[#00F0FF]">{result.technicalDebtScore}</span>
                      <span className="text-2xl text-muted-foreground">/100</span>
                    </div>
                    <p className="text-sm font-mono text-muted-foreground">
                      <span className="syntax-comment">// </span>
                      Technical Debt Score
                    </p>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.technicalDebtScore}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-gradient-to-r from-[#00F0FF] to-[#00D9FF]"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Code Quality Score */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="editor-card p-6"
              >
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
                      <span className="text-5xl font-bold text-[#00F0FF]">{result.codeQualityScore}</span>
                      <span className="text-2xl text-muted-foreground">/100</span>
                    </div>
                    <p className="text-sm font-mono text-muted-foreground">
                      <span className="syntax-comment">// </span>
                      Code Quality Score
                    </p>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.codeQualityScore}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-gradient-to-r from-[#00F0FF] to-[#00D9FF]"
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Risk Level */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="editor-card p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#E0F7FF] mb-2">Risk Assessment</h3>
                  <p className="text-sm font-mono text-muted-foreground">
                    <span className="syntax-comment">// </span>
                    Overall risk level based on analysis
                  </p>
                </div>
                <div className={`px-6 py-3 rounded-full border ${getRiskColor(result.riskLevel)}`}>
                  <span className="text-lg font-bold uppercase">{result.riskLevel}</span>
                </div>
              </div>
            </motion.div>

            {/* Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="editor-card p-6"
            >
              <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-xs font-mono text-muted-foreground ml-2">metrics.json</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(result.metrics).map(([key, value], index) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-3xl font-bold text-[#00F0FF] mb-1">{value}</div>
                    <div className="text-xs font-mono text-muted-foreground capitalize">{key}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Issues */}
            {result.issues.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="editor-card p-6"
              >
                <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground ml-2">issues.json</span>
                </div>
                <div className="space-y-3">
                  {result.issues.map((issue, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className={`p-4 rounded-lg border ${getRiskColor(issue.severity)}`}
                    >
                      <div className="flex items-start gap-3">
                        {getSeverityIcon(issue.severity)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono text-sm font-semibold">{issue.type}</span>
                            {issue.line && (
                              <span className="text-xs font-mono text-muted-foreground">Line {issue.line}</span>
                            )}
                          </div>
                          <p className="text-sm font-mono text-muted-foreground">{issue.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Suggestions */}
            {result.suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="editor-card p-6"
              >
                <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border/30">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground ml-2">suggestions.json</span>
                </div>
                <div className="space-y-2">
                  {result.suggestions.map((suggestion, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-lg bg-[#00F0FF]/5 border border-[#00F0FF]/10"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00F0FF] flex-shrink-0 mt-0.5" />
                      <p className="text-sm font-mono text-muted-foreground">{suggestion}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

export default LiveCodeAnalysis;
