'use client'

import { useState } from 'react'
import { TrendingUp, BarChart3, Search, AlertCircle, CheckCircle, Loader2 } from 'lucide-react'

interface CompanyAnalysis {
  company: string
  ticker: string
  score: number
  potential: string
  strengths: string[]
  risks: string[]
  sector: string
  marketCap: string
}

export default function Home() {
  const [analyzing, setAnalyzing] = useState(false)
  const [results, setResults] = useState<CompanyAnalysis[]>([])
  const [sector, setSector] = useState('all')

  const analyzeMarket = async () => {
    setAnalyzing(true)
    setResults([])

    // Simulate AI analysis with realistic delay
    await new Promise(resolve => setTimeout(resolve, 2500))

    const allCompanies: CompanyAnalysis[] = [
      {
        company: 'Tata Elxsi',
        ticker: 'TATAELXSI',
        score: 92,
        potential: 'बहुत उच्च (5-10x in 5 years)',
        sector: 'Technology',
        marketCap: '₹45,000 Cr',
        strengths: [
          'EV और Autonomous Driving में मजबूत position',
          'Global clients के साथ long-term contracts',
          'R&D में heavy investment',
          'Profit margins बढ़ रहे हैं लगातार'
        ],
        risks: [
          'Global recession का असर',
          'High valuation',
          'Competition बढ़ रही है'
        ]
      },
      {
        company: 'Dixon Technologies',
        ticker: 'DIXON',
        score: 89,
        potential: 'उच्च (4-8x in 5 years)',
        sector: 'Manufacturing',
        marketCap: '₹58,000 Cr',
        strengths: [
          'Make in India से सीधा फायदा',
          'Mobile और Electronics manufacturing leader',
          'PLI scheme का लाभ',
          'Revenue growth 40%+ annually'
        ],
        risks: [
          'Component import पर निर्भरता',
          'Margin pressure',
          'Working capital requirements'
        ]
      },
      {
        company: 'Zomato',
        ticker: 'ZOMATO',
        score: 85,
        potential: 'उच्च (3-7x in 5 years)',
        sector: 'Consumer Tech',
        marketCap: '₹1,75,000 Cr',
        strengths: [
          'Quick commerce में तेजी से growth',
          'Blinkit integration सफल',
          'Operating leverage बढ़ रहा है',
          'Market leadership position'
        ],
        risks: [
          'Competition from Swiggy, Zepto',
          'Profitability maintain करना',
          'Regulatory changes'
        ]
      },
      {
        company: 'Polycab India',
        ticker: 'POLYCAB',
        score: 87,
        potential: 'उच्च (4-7x in 5 years)',
        sector: 'Infrastructure',
        marketCap: '₹85,000 Cr',
        strengths: [
          'Infrastructure boom से फायदा',
          'Cables और wires में market leader',
          'FMEG segment में expansion',
          'Strong distribution network'
        ],
        risks: [
          'Commodity price volatility',
          'Working capital intensive',
          'Competition in FMEG'
        ]
      },
      {
        company: 'Bharat Electronics',
        ticker: 'BEL',
        score: 88,
        potential: 'उच्च (4-8x in 5 years)',
        sector: 'Defense',
        marketCap: '₹2,05,000 Cr',
        strengths: [
          'Defense budget बढ़ रहा है',
          'Make in India defense initiative',
          'Strong order book (₹70,000+ Cr)',
          'PSU होने से government support'
        ],
        risks: [
          'Execution delays',
          'PSU-related bureaucracy',
          'Project approval में समय'
        ]
      },
      {
        company: 'Avenue Supermarts (DMart)',
        ticker: 'DMART',
        score: 84,
        potential: 'मध्यम-उच्च (3-6x in 5 years)',
        sector: 'Retail',
        marketCap: '₹2,15,000 Cr',
        strengths: [
          'Proven business model',
          'Store expansion plans aggressive',
          'Strong cash flow generation',
          'Customer loyalty high'
        ],
        risks: [
          'E-commerce competition',
          'Real estate costs बढ़ रहे हैं',
          'Quick commerce threat'
        ]
      },
      {
        company: 'Kalyan Jewellers',
        ticker: 'KALYANKJIL',
        score: 86,
        potential: 'उच्च (4-7x in 5 years)',
        sector: 'Retail',
        marketCap: '₹45,000 Cr',
        strengths: [
          'Jewelry retail में organized player',
          'Pan-India expansion',
          'Brand recognition strong',
          'Digital initiatives promising'
        ],
        risks: [
          'Gold price volatility',
          'High working capital',
          'Regional competition'
        ]
      },
      {
        company: 'Cello World',
        ticker: 'CELLO',
        score: 83,
        potential: 'मध्यम-उच्च (3-6x in 5 years)',
        sector: 'Consumer Goods',
        marketCap: '₹25,000 Cr',
        strengths: [
          'Consumer products में diverse portfolio',
          'Export growth strong',
          'Brand recall excellent',
          'Innovation में focus'
        ],
        risks: [
          'Raw material cost pressure',
          'Market fragmentation',
          'Competition from Chinese products'
        ]
      }
    ]

    const filtered = sector === 'all'
      ? allCompanies
      : allCompanies.filter(c => c.sector.toLowerCase() === sector.toLowerCase())

    setResults(filtered.sort((a, b) => b.score - a.score))
    setAnalyzing(false)
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-400'
    if (score >= 85) return 'text-green-300'
    if (score >= 80) return 'text-yellow-300'
    return 'text-orange-300'
  }

  const getScoreBg = (score: number) => {
    if (score >= 90) return 'bg-green-500/20 border-green-500/50'
    if (score >= 85) return 'bg-green-500/10 border-green-500/30'
    if (score >= 80) return 'bg-yellow-500/10 border-yellow-500/30'
    return 'bg-orange-500/10 border-orange-500/30'
  }

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-3 mb-4">
            <TrendingUp className="w-12 h-12 text-yellow-300" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Multibagger AI Agent
            </h1>
          </div>
          <p className="text-xl text-white/90 mb-2">
            Indian Stock Market के छुपे हुए gems खोजें
          </p>
          <p className="text-sm text-white/70">
            AI-powered analysis से जानें कौन सी companies बन सकती हैं अगली multibagger
          </p>
        </div>

        {/* Analysis Controls */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/20">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-white font-medium mb-2">
                Sector चुनें
              </label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-300"
              >
                <option value="all" className="text-gray-900">All Sectors</option>
                <option value="technology" className="text-gray-900">Technology</option>
                <option value="manufacturing" className="text-gray-900">Manufacturing</option>
                <option value="consumer tech" className="text-gray-900">Consumer Tech</option>
                <option value="infrastructure" className="text-gray-900">Infrastructure</option>
                <option value="defense" className="text-gray-900">Defense</option>
                <option value="retail" className="text-gray-900">Retail</option>
                <option value="consumer goods" className="text-gray-900">Consumer Goods</option>
              </select>
            </div>

            <button
              onClick={analyzeMarket}
              disabled={analyzing}
              className="px-8 py-3 bg-yellow-400 hover:bg-yellow-300 disabled:bg-gray-400 text-purple-900 font-bold rounded-lg transition-all transform hover:scale-105 disabled:scale-100 flex items-center gap-2 shadow-lg"
            >
              {analyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analysis चल रही है...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Multibagger खोजें
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results */}
        {analyzing && (
          <div className="text-center py-12">
            <Loader2 className="w-16 h-16 animate-spin text-yellow-300 mx-auto mb-4" />
            <p className="text-white text-xl">AI Agent market data analyze कर रहा है...</p>
            <p className="text-white/70 mt-2">कृपया प्रतीक्षा करें</p>
          </div>
        )}

        {results.length > 0 && !analyzing && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-white mb-4">
              <BarChart3 className="w-6 h-6 text-yellow-300" />
              <h2 className="text-2xl font-bold">
                {results.length} Potential Multibagger Companies मिली
              </h2>
            </div>

            {results.map((company, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:border-yellow-300/50 transition-all"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold text-white">
                        {company.company}
                      </h3>
                      <span className="px-3 py-1 bg-purple-500/30 text-purple-200 rounded-full text-sm font-medium">
                        {company.ticker}
                      </span>
                    </div>
                    <div className="flex gap-4 text-sm text-white/80">
                      <span>Sector: {company.sector}</span>
                      <span>•</span>
                      <span>Market Cap: {company.marketCap}</span>
                    </div>
                  </div>

                  <div className={`${getScoreBg(company.score)} border-2 rounded-xl px-6 py-3 text-center`}>
                    <div className={`text-3xl font-bold ${getScoreColor(company.score)}`}>
                      {company.score}
                    </div>
                    <div className="text-xs text-white/70 mt-1">AI Score</div>
                  </div>
                </div>

                <div className="mb-4 p-4 bg-green-500/20 border border-green-500/30 rounded-lg">
                  <div className="text-green-300 font-semibold mb-1">Growth Potential:</div>
                  <div className="text-white text-lg">{company.potential}</div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <h4 className="font-semibold text-white">मुख्य ताकत</h4>
                    </div>
                    <ul className="space-y-2">
                      {company.strengths.map((strength, i) => (
                        <li key={i} className="text-white/90 text-sm flex items-start gap-2">
                          <span className="text-green-400 mt-1">✓</span>
                          <span>{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertCircle className="w-5 h-5 text-orange-400" />
                      <h4 className="font-semibold text-white">जोखिम</h4>
                    </div>
                    <ul className="space-y-2">
                      {company.risks.map((risk, i) => (
                        <li key={i} className="text-white/90 text-sm flex items-start gap-2">
                          <span className="text-orange-400 mt-1">⚠</span>
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {results.length === 0 && !analyzing && (
          <div className="text-center py-12 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
            <TrendingUp className="w-16 h-16 text-white/50 mx-auto mb-4" />
            <p className="text-white text-xl mb-2">Sector चुनें और "Multibagger खोजें" पर क्लिक करें</p>
            <p className="text-white/70">AI Agent आपके लिए best opportunities ढूंढेगा</p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-8 p-6 bg-red-500/20 border border-red-500/50 rounded-xl">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-red-300 flex-shrink-0 mt-1" />
            <div className="text-white/90 text-sm">
              <strong className="block mb-2">महत्वपूर्ण सूचना:</strong>
              यह AI analysis केवल educational purpose के लिए है। किसी भी investment के पहले अपने financial advisor से सलाह लें।
              Stock market में निवेश जोखिम के अधीन है। Past performance future results की गारंटी नहीं है।
              हमेशा अपना खुद का research करें और diversified portfolio बनाएं।
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-white/60 text-sm">
          <p>Made with AI • Data is illustrative and for educational purposes only</p>
        </div>
      </div>
    </main>
  )
}
