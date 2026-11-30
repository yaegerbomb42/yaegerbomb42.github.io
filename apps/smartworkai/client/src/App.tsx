import { useState, useCallback, useEffect } from 'react';

// ── Client-side prompt generation fallback ──
function generatePromptLocally(field: string, llm: string, task: string): APIResponse {
  const slug = `${llm.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-prompt-for-${field.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${task.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const keywords = `${llm.toLowerCase()} prompts for ${field.toLowerCase()}, how to automate ${task.toLowerCase()} with ai, smartworkai templates`;
  const difficulty = task.length > 30 || field.toLowerCase().includes('developer') || field.toLowerCase().includes('engineer')
    ? 'Advanced'
    : task.toLowerCase().includes('write') || task.toLowerCase().includes('create') || task.toLowerCase().includes('draft')
      ? 'Beginner'
      : 'Intermediate';
  const timeEstimate = difficulty === 'Beginner' ? '30 minutes / task' : difficulty === 'Intermediate' ? '1 hour / task' : '2+ hours / task';
  return {
    seo_metadata: {
      url_slug: slug,
      page_title: `Best ${llm} Prompt for ${field}: ${task} (Free Template)`,
      meta_description: `Boost your productivity as a ${field}. Copy this highly optimized, tested ${llm} prompt blueprint to easily handle ${task} in seconds.`,
      h1_heading: `The Ultimate ${llm} Prompt Workflow for ${field}s`,
      search_keywords: keywords,
    },
    user_facing_content: {
      prompt_title: `The ${task} Specialist Workflow`,
      difficulty_rating: difficulty,
      estimated_time_saved: timeEstimate,
      rendered_prompt_text: `# Role: Elite ${field} AI Assistant

You are a world-class ${field} with 20+ years of experience. Your expertise lies in ${task}. You think step by step and deliver production-grade output.

## Objective
${task} — efficiently, accurately, and with professional polish.

## Context
The user is a ${field} who needs to ${task.toLowerCase()} using ${llm}. They need a structured, repeatable workflow that saves time and ensures high-quality results.

## Execution Framework
Follow these steps precisely:

### Step 1: Analyze Input
- Understand the scope of the ${task.toLowerCase()} task
- Identify key parameters, constraints, and requirements
- Note any domain-specific terminology or conventions

### Step 2: Structure Your Approach
- Break ${task} into logical phases
- Define clear deliverables for each phase
- Establish quality checkpoints

### Step 3: Execute with Precision
- Apply ${field} best practices throughout
- Use ${llm}'s capabilities optimally (token management, context windows, temperature settings)
- Produce output that is immediately usable

### Step 4: Quality Assurance
- Verify completeness against all requirements
- Check for consistency and professional tone
- Ensure all placeholders are clearly marked for user customization

## Output Constraints
- Use clear Markdown formatting with headers, lists, and code blocks where appropriate
- Maintain a professional, authoritative tone
- Include [PLACEHOLDERS] for any user-specific content that needs to be customized
- Keep each section focused and actionable
- Total response should be comprehensive but concise (aim for 300-800 words unless the task requires more depth)

## Template Structure
\`\`\`
# [Output Title]

## Summary
Brief overview of what this output accomplishes

## Deliverables
- [Deliverable 1]: Description
- [Deliverable 2]: Description
- [Deliverable 3]: Description

## Detailed Output

### Section 1: [Name]
[Content with [PLACEHOLDER] values where user input is needed]

### Section 2: [Name]
[Content with [PLACEHOLDER] values where user input is needed]

### Section 3: [Name]
[Content with [PLACEHOLDER] values where user input is needed]

## Notes & Assumptions
- [Assumption 1]
- [Assumption 2]
- [Customization note]
\`\`\`

Begin executing as an elite ${field} handling ${task}.`,
      how_to_use_instructions: `## How to Use This Prompt

1. **Copy the prompt** above using the Copy button
2. **Open ${llm}** in your browser or desktop app
3. **Paste the prompt** into the chat window
4. **Replace placeholders** marked with [BRACKETS] with your actual content
5. **Review the output** — check if the AI followed all constraints
6. **Iterate if needed** — refine your input and regenerate

### Tips for Best Results
- Be specific in any additional context you provide
- If the AI misses the mark, mention which step to re-focus on
- Save frequently used variations as templates`,
      example_input: `Role: ${field}
Task: ${task}
Target Tool: ${llm}

Additional context: [Describe specifics of your ${task.toLowerCase()} task here — paste relevant data, code, or requirements]`,
      expected_output_description: `A structured, production-ready ${task.toLowerCase()} output in Markdown format. The AI will follow a 4-step framework: analyze input, structure approach, execute with precision, and perform quality assurance. The output will include clear sections, placeholders for your custom content, and follow the template structure defined in the prompt.`,
    },
  };
}

interface SEOData {
  url_slug: string;
  page_title: string;
  meta_description: string;
  h1_heading: string;
  search_keywords: string;
}

interface UserContent {
  prompt_title: string;
  difficulty_rating: string;
  estimated_time_saved: string;
  rendered_prompt_text: string;
  how_to_use_instructions: string;
  example_input: string;
  expected_output_description: string;
}

interface APIResponse {
  seo_metadata: SEOData;
  user_facing_content: UserContent;
}

interface LimitInfo {
  limit: number;
  remaining: number;
  resetTime: string;
  isPremium: boolean;
}

type Tab = 'generator' | 'result' | 'browse';

const LLM_OPTIONS = [
  'ChatGPT',
  'Claude',
  'Cursor',
  'Copilot',
  'Gemini',
  'Midjourney',
  'DALL-E',
  'Perplexity',
];

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('generator');
  const [userField, setUserField] = useState('');
  const [targetLlm, setTargetLlm] = useState('');
  const [coreTask, setCoreTask] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<APIResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const [limitInfo, setLimitInfo] = useState<LimitInfo | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [upgradedLocally, setUpgradedLocally] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Fetch rate limit status from server
  const fetchLimitStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/limit-status');
      if (res.ok) {
        const data = await res.json();
        setLimitInfo(data);
      }
    } catch (err) {
      console.warn('Could not fetch limit status:', err);
    }
  }, []);

  // Handle dark mode persistence
  useEffect(() => {
    // Check for saved user preference or use system preference
    const savedMode = localStorage.getItem('smartworkai-theme');
    if (savedMode) {
      setIsDarkMode(savedMode === 'dark');
      document.documentElement.classList.toggle('dark', savedMode === 'dark');
    } else {
      // Use system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
      setIsDarkMode(prefersDark.matches);
      document.documentElement.classList.toggle('dark', prefersDark.matches);
    }
  }, []);

  // Update dark mode when state changes
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    localStorage.setItem('smartworkai-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    fetchLimitStatus();
  }, [fetchLimitStatus]);

  const handleGenerate = useCallback(async () => {
    if (!userField.trim() || !targetLlm.trim() || !coreTask.trim()) {
      setError('All three fields are required.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_field: userField.trim(),
          target_llm: targetLlm.trim(),
          core_task: coreTask.trim(),
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        if (res.status === 429) {
          // Explicitly block and set limit info
          if (errData.limitInfo) {
            setLimitInfo(errData.limitInfo);
          }
          throw new Error(errData.message || 'Rate limit exceeded.');
        }
        throw new Error(errData.error || `HTTP ${res.status}`);
      }

      const data: APIResponse = await res.json();
      setResult(data);
      setActiveTab('result');
      fetchLimitStatus();
    } catch (err: any) {
      console.warn('Generation failed:', err);
      // If it's a rate limit error, do NOT fall back to local generation. Show error.
      if (err.message.includes('limit') || err.message.includes('Rate limit')) {
        setError(err.message);
      } else {
        // Only fall back to local client generation for general offline/server failures
        const localResult = generatePromptLocally(userField.trim(), targetLlm.trim(), coreTask.trim());
        setResult(localResult);
        setActiveTab('result');
      }
    } finally {
      setLoading(false);
    }
  }, [userField, targetLlm, coreTask, fetchLimitStatus]);

  const handleCopy = useCallback(async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.user_facing_content.rendered_prompt_text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = result.user_facing_content.rendered_prompt_text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [result]);

  const handleMockUpgrade = () => {
    setUpgradedLocally(true);
    // Simulating upgrade success
    setLimitInfo(prev => prev ? {
      ...prev,
      isPremium: true,
      limit: 100,
      remaining: 100
    } : null);
    setShowUpgradeModal(false);
  };

  const getResetDateString = () => {
    if (!limitInfo?.resetTime) return 'soon';
    try {
      return new Date(limitInfo.resetTime).toLocaleDateString(undefined, {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'in a week';
    }
  };

  return (
    <div className="flex flex-col justify-between">
      {/* Skip to main content link */}
      <a href="#main-content" className="absolute left-0 top-0 p-2 bg-primary-900 text-primary-50 transform -translate-y-full transition-transform duration-300 focus:translate-y-0 z-20">
        Skip to main content
      </a>
      <div>
        {/* Navigation */}
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-primary-100">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-accent-400 to-accent-500 rounded-2xl flex items-center justify-center font-bold text-white text-xl shadow-medium animate-float">
                <span className="text-2xl">🚀</span>
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-primary-900 flex items-center gap-2">
                  SmartWorkAI
                </h1>
                <p className="text-primary-500 text-xs mt-1">
                  AI Prompt Generator & SEO Engine
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {limitInfo && (
                <div 
                  onClick={() => setShowUpgradeModal(true)}
                  className="hidden sm:flex items-center gap-2 text-xs font-semibold bg-accent-50 text-accent-800 border border-primary-200 px-3 py-1.5 rounded-full cursor-pointer hover:bg-accent-100 transition-colors"
                >
                  <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse"></span>
                  {limitInfo.isPremium ? 'Premium Plan' : 'Free Plan'}: {limitInfo.remaining} / {limitInfo.limit} left
                </div>
              )}

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-full hover:bg-primary-100 transition-colors animate-float"
                title="Toggle dark mode"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <svg className="h-5 w-5 text-primary-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 3c2.076 0 4.05.595 5.646 1.657" />
                  </svg>
                )}
              </button>

              <nav className="flex gap-2 bg-primary-50 p-2 rounded-xl">
                {(['generator', 'result', 'browse'] as Tab[]).map(tab => (
                  <button
                    key={tab}
                    onClick={() => { setActiveTab(tab); if (tab !== 'result') setResult(null); }}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      activeTab === tab
                        ? 'bg-accent-500 text-white shadow-medium'
                        : 'text-primary-500 hover:text-primary-600 hover:bg-primary-100 animate-hover-scale'
                    }`}
                  >
                    {tab === 'generator' ? 'Generator' : tab === 'result' ? 'Result' : 'Browse'}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </header>

        <main id="main-content" className="max-w-6xl mx-auto px-6 py-10 animate-page-in">
          {activeTab === 'generator' && (
            <div className="max-w-2xl mx-auto space-y-10 animate-tab-in">
              {/* Hero */}
              <div className="text-center space-y-6">
                <h1 className="text-3xl font-extrabold tracking-tight text-primary-900 leading-tight mb-2">
                  Generate Production-Ready<br />
                  <span className="bg-gradient-to-r from-accent-400 to-accent-500 bg-clip-text text-transparent">AI Prompts</span>
                </h1>
                <p className="text-primary-500 text-base max-w-2xl mx-auto">
                  Transform your role and task into optimized AI prompts that work. Simply define your profession, choose your AI tool, and describe what you want to accomplish.
                </p>
              </div>

              {/* Form Card */}
              <div className="glass-card space-y-6">
                <div className="space-y-2">
                  <label htmlFor="user-field" className="input-label text-sm">
                    Who are you? (Role / Profession)
                  </label>
                  <input
                    id="user-field"
                    type="text"
                    value={userField}
                    onChange={e => setUserField(e.target.value)}
                    placeholder="e.g., Marketing Lead, React Architect, Copywriter"
                    className="input-field"
                    aria-required="true"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="target-llm" className="input-label text-sm">
                    What tool are we coding for?
                  </label>
                  <div className="relative">
                    <input
                      id="target-llm"
                      type="text"
                      value={targetLlm}
                      onChange={e => setTargetLlm(e.target.value)}
                      placeholder="e.g., ChatGPT, Claude, Midjourney"
                      className="input-field"
                      list="llm-options"
                      aria-required="true"
                    />
                    <datalist id="llm-options">
                      {LLM_OPTIONS.map(o => (
                        <option key={o} value={o} />
                      ))}
                    </datalist>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="core-task" className="input-label text-sm">
                    What is the core task to automate?
                  </label>
                  <input
                    id="core-task"
                    type="text"
                    value={coreTask}
                    onChange={e => setCoreTask(e.target.value)}
                    placeholder="e.g., Drafting weekly newsletter, Refactoring legacy state"
                    className="input-field"
                    aria-required="true"
                  />
                </div>

                {/* Limit Notification Bar */}
                {limitInfo && (
                  <div className={`flex items-center justify-between p-4 bg-primary-50 border border-primary-200 rounded-xl text-primary-600 text-sm ${limitInfo.remaining <= 3 && !limitInfo.isPremium ? 'animate-pulse-slow' : ''}`}>
                    <div className="flex items-center gap-2">
                      <span>💡</span>
                      <span>
                        {limitInfo.isPremium ? (
                          <strong>Weekly Limit:</strong>
                        ) : (
                          <strong>Free limit:</strong>
                        )}{' '}
                        {limitInfo.remaining} / {limitInfo.limit} prompts remaining this week.
                      </span>
                    </div>
                    {limitInfo.remaining <= 3 && !limitInfo.isPremium && (
                      <button 
                        onClick={() => setShowUpgradeModal(true)}
                        className="text-accent-600 font-medium hover:text-accent-700"
                      >
                        Upgrade ($1/mo)
                      </button>
                    )}
                  </div>
                )}

                {error && (
                  <div className="bg-red-50 border border-red-100 rounded-xl p-6 space-y-4">
                    <div className="flex items-center space-y-3">
                      <div className="flex-shrink-0 h-10 w-10 bg-red-100 rounded-xl flex items-center justify-center">
                        <span className="text-red-500">🚨</span>
                      </div>
                      <div className="flex-1 space-y-2">
                        <h3 className="font-semibold text-red-800">Something went wrong</h3>
                        <p className="text-red-600 text-sm">{error}</p>
                        {error.includes('limit') && (
                          <div className="mt-2 space-y-2">
                            <p className="text-xs text-gray-500">
                              Your free allowance resets on <strong>{getResetDateString()}</strong>.
                            </p>
                            <button 
                              onClick={() => setShowUpgradeModal(true)}
                              className="btn-outline w-full"
                            >
                              Unlock 100 requests/week for $1
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleGenerate}
                  disabled={loading || !userField.trim() || !targetLlm.trim() || !coreTask.trim() || (limitInfo !== null && limitInfo.remaining <= 0)}
                  className="btn-primary w-full text-base py-4 flex items-center justify-center gap-3 animate-hover-lift"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Generating your prompt...
                    </>
                  ) : limitInfo && limitInfo.remaining <= 0 ? (
                    'Rate Limit Reached'
                  ) : (
                    'Generate Prompt'
                  )}
                </button>
              </div>

              {/* Steps Illustration */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: '✨', step: '1. Tell Us', desc: 'Define your role and the specific AI task.' },
                  { icon: '🔮', step: '2. AI Crafting', desc: 'Crafts high-fidelity template logic & structure.' },
                  { icon: '🚀', step: '3. Apply', desc: 'Paste into your AI tool and start working!' },
                ].map(item => (
                  <div key={item.step} className="card bg-white border border-primary-100 rounded-xl p-6 space-y-4 animate-hover-lift">
                    <div className="w-14 h-14 bg-accent-50 rounded-xl flex items-center justify-center mx-auto text-2xl shadow-inner mb-3">
                      {item.icon}
                    </div>
                    <h3 className="font-bold text-primary-900 text-base">{item.step}</h3>
                    <p className="text-primary-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'result' && result && (
            <div className="space-y-8 max-w-4xl mx-auto animate-tab-in">
              {/* SEO Block */}
              <div className="glass-card border border-primary-200">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl">📈</span>
                  <h2 className="font-bold text-xl text-primary-900">SEO Preview Metadata</h2>
                </div>
                <div className="space-y-4 text-primary-600 text-sm">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                    <span className="font-medium">URL Slug:</span>
                    <span className="md:col-span-3 font-mono bg-primary-50 px-3 py-1 rounded border border-primary-200/50 select-all">{result.seo_metadata.url_slug}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                    <span className="font-medium">Page Title:</span>
                    <span className="md:col-span-3 text-primary-900 font-medium">{result.seo_metadata.page_title}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                    <span className="font-medium">Meta Desc:</span>
                    <span className="md:col-span-3">{result.seo_metadata.meta_description}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                    <span className="font-medium">Keywords:</span>
                    <span className="md:col-span-3 text-primary-500 font-mono text-[10px]">{result.seo_metadata.search_keywords}</span>
                  </div>
                </div>
              </div>

              {/* Main Prompt */}
              <div className="prompt-card">
                <div className="p-6 border-b border-primary-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-primary-50">
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold text-primary-900">{result.user_facing_content.prompt_title}</h2>
                    <div className="flex flex-wrap gap-3 text-xs">
                      <span className="px-3 py-1 bg-accent-100 text-accent-800 font-medium rounded-lg border border-accent-200/50">
                        ⚡ {result.user_facing_content.difficulty_rating}
                      </span>
                      <span className="px-3 py-1 bg-success-100 text-success-800 font-medium rounded-lg border border-success-200/50">
                        ⏱️ Saves {result.user_facing_content.estimated_time_saved}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="btn-primary py-3 px-6 text-sm flex items-center gap-3"
                  >
                    {copied ? (
                      <>
                        <span>✅</span> Copied!
                      </>
                    ) : (
                      <>
                        <span>📋</span> Copy Prompt
                      </>
                    )}
                  </button>
                </div>

                <div className="p-6 overflow-x-auto bg-primary-50 border-b border-primary-100">
                  <pre className="whitespace-pre-wrap text-sm text-primary-800 font-mono leading-relaxed select-all">
                    {result.user_facing_content.rendered_prompt_text}
                  </pre>
                </div>

                <div className="p-6 space-y-6">
                  {/* How to use */}
                  <div className="space-y-2">
                    <h3 className="font-bold text-primary-900 flex items-center gap-2">
                      <span className="text-xl">📖</span> How to Use This Prompt
                    </h3>
                    <div className="prose prose-sm max-w-none text-primary-600 whitespace-pre-wrap font-sans text-base leading-relaxed">
                      {result.user_facing_content.how_to_use_instructions}
                    </div>
                  </div>

                  <hr className="border-primary-100" />

                  {/* Example Input */}
                  <div className="space-y-2">
                    <h3 className="font-bold text-primary-900 flex items-center gap-2">
                      <span className="text-xl">📥</span> Example Input
                    </h3>
                    <pre className="bg-primary-50 border border-primary-200 rounded-xl p-4 text-sm text-primary-700 font-mono whitespace-pre-wrap select-all">
                      {result.example_input}
                    </pre>
                  </div>

                  <hr className="border-primary-100" />

                  {/* Expected Output */}
                  <div className="space-y-2">
                    <h3 className="font-bold text-primary-900 flex items-center gap-2">
                      <span className="text-xl">📤</span> Expected Output
                    </h3>
                    <p className="text-primary-600 text-sm leading-relaxed">
                      {result.user_facing_content.expected_output_description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action row */}
              <div className="text-center">
                <button
                  onClick={() => { setActiveTab('generator'); setResult(null); }}
                  className="btn-outline animate-hover-lift"
                >
                  ✨ Generate Another Prompt
                </button>
              </div>
            </div>
          )}

          {activeTab === 'browse' && (
            <div className="animate-tab-in">
              <BrowsePrompts />
            </div>
          )}
        </main>
      </div>

      {/* Upgrade / Premium Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-900/50 backdrop-blur-md">
          <div className="bg-white border border-primary-200 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-xl space-y-6 relative animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setShowUpgradeModal(false)}
              className="absolute top-3 right-3 text-primary-400 hover:text-primary-500 text-2xl font-bold"
            >
              ×
            </button>
            <div className="text-center space-y-3">
              <div className="text-4xl">👑</div>
              <h2 className="text-2xl font-bold text-primary-900">Upgrade to Premium</h2>
              <p className="text-primary-500 text-sm">
                Unlock higher limits, get faster generations, and streamline your entire prompt workspace.
              </p>
            </div>

            <div className="bg-accent-50 border border-primary-200 rounded-xl p-4 text-center space-y-3">
              <div className="text-primary-600 text-xs uppercase tracking-wider font-medium">Special Offer</div>
              <div className="text-2xl font-bold text-accent-600">
                $1 <span className="text-xs font-normal text-primary-500">/ month</span>
              </div>
              <ul className="text-primary-500 text-xs space-y-2 text-left list-disc list-inside">
                <li>100 prompt requests per week</li>
                <li>DeepSeek V4 Flash generation</li>
                <li>Unlimited copy-pasting of templates</li>
                <li>Early access to new features</li>
              </ul>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleMockUpgrade}
                className="btn-primary w-full py-3 bg-gradient-to-r from-accent-400 to-accent-500 text-white font-bold animate-hover-lift"
              >
                Upgrade Now ($1)
              </button>
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="w-full text-center text-xs text-primary-400 hover:text-primary-500 py-1.5"
              >
                Maybe later
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-primary-100 mt-16 bg-primary-50">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center text-primary-500 text-xs space-y-2">
          <div>
            SmartWorkAI &copy; {new Date().getFullYear()} &middot; Built with DeepSeek V4 Flash
          </div>
          {upgradedLocally && (
            <div className="text-[10px] text-accent-500 font-semibold uppercase tracking-wider">
              👑 Premium Activated (Local Sandbox Session)
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}

function BrowsePrompts() {
  const [prompts, setPrompts] = useState<Array<{
    url_slug: string;
    page_title: string;
    user_field: string;
    target_llm: string;
    core_task: string;
    created_at: string;
    view_count: number;
  }> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/prompts?limit=50')
      .then(r => r.json())
      .then(d => setPrompts(d.data))
      .catch(() => setPrompts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-extrabold text-primary-900">Explore Shared Prompts</h2>
        <p className="text-primary-500 text-sm">Previously cooked prompts ready for immediate action.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((_, index) => (
            <div key={index} className="prompt-card animate-pulse">
              <div className="p-4 space-y-3">
                <div className="h-4 w-32 bg-primary-200 rounded mb-2"></div>
                <div className="h-4 w-24 bg-primary-200 rounded mb-2"></div>
                <div className="h-4 w-20 bg-primary-200 rounded mb-2"></div>
                <div className="h-4 w-28 bg-primary-200 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      ) : !prompts || prompts.length === 0 ? (
        <div className="card text-center py-16">
          <div className="space-y-4">
            <div className="flex h-12 w-12 items-center justify-center bg-primary-100 rounded-xl mx-auto mb-4">
              <span className="text-primary-500">📝</span>
            </div>
            <h3 className="font-bold text-primary-900">No prompts yet</h3>
            <p className="text-primary-500">
              Be the first to generate a prompt and share it with the community!
            </p>
            <button 
              onClick={() => { setActiveTab('generator'); setResult(null); }}
              className="btn-primary mt-4"
            >
              Create Your First Prompt
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {prompts.map(p => (
            <div key={p.url_slug} className="prompt-card animate-hover-lift">
              <div className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <span className="px-2 py-0.5 bg-accent-50 text-accent-800 text-xs font-medium rounded-full border border-accent-200/50">
                    {p.target_llm}
                  </span>
                  <span className="text-xs text-primary-400 font-medium">👀 {p.view_count} views</span>
                </div>
                <h3 className="font-bold text-primary-900 text-base leading-snug line-clamp-2">{p.page_title}</h3>
                <p className="text-primary-500 text-xs line-clamp-2">
                  By {p.user_field} • {new Date(p.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;