import { useState, useEffect } from 'react'
import './App.css'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sparkles, Layout, Palette, Code, Filter, RefreshCw } from 'lucide-react'

const designTemplates = [
  {
    id: 1,
    name: 'Modern Minimalist',
    category: 'Business',
    style: 'Minimalist',
    colors: ['#000000', '#FFFFFF', '#F5F5F5'],
    description: 'Clean lines, ample whitespace, and a focus on typography',
    preview: 'bg-gradient-to-br from-gray-900 to-gray-700',
    tags: ['Professional', 'Clean', 'Modern']
  },
  {
    id: 2,
    name: 'Vibrant Creative',
    category: 'Portfolio',
    style: 'Bold',
    colors: ['#FF6B6B', '#4ECDC4', '#FFE66D'],
    description: 'Bold colors, dynamic layouts, and eye-catching visuals',
    preview: 'bg-gradient-to-br from-red-400 via-pink-500 to-purple-500',
    tags: ['Creative', 'Colorful', 'Dynamic']
  },
  {
    id: 3,
    name: 'Corporate Professional',
    category: 'Business',
    style: 'Corporate',
    colors: ['#1E3A8A', '#3B82F6', '#DBEAFE'],
    description: 'Trust-building design with structured layouts and professional aesthetics',
    preview: 'bg-gradient-to-br from-blue-900 to-blue-600',
    tags: ['Professional', 'Trustworthy', 'Structured']
  },
  {
    id: 4,
    name: 'Nature Inspired',
    category: 'Lifestyle',
    style: 'Organic',
    colors: ['#10B981', '#34D399', '#D1FAE5'],
    description: 'Earthy tones, organic shapes, and nature-inspired elements',
    preview: 'bg-gradient-to-br from-green-700 to-emerald-400',
    tags: ['Natural', 'Organic', 'Calming']
  },
  {
    id: 5,
    name: 'Tech Futuristic',
    category: 'Technology',
    style: 'Futuristic',
    colors: ['#8B5CF6', '#A78BFA', '#DDD6FE'],
    description: 'Cutting-edge design with gradients, glassmorphism, and modern effects',
    preview: 'bg-gradient-to-br from-purple-900 via-purple-600 to-indigo-500',
    tags: ['Modern', 'Tech', 'Innovative']
  },
  {
    id: 6,
    name: 'Elegant Luxury',
    category: 'E-commerce',
    style: 'Luxury',
    colors: ['#78350F', '#D97706', '#FEF3C7'],
    description: 'Sophisticated design with gold accents and premium feel',
    preview: 'bg-gradient-to-br from-amber-900 to-yellow-600',
    tags: ['Elegant', 'Premium', 'Sophisticated']
  },
  {
    id: 7,
    name: 'Playful Fun',
    category: 'Entertainment',
    style: 'Playful',
    colors: ['#EC4899', '#F472B6', '#FBE2F4'],
    description: 'Fun and energetic design with rounded shapes and bright colors',
    preview: 'bg-gradient-to-br from-pink-600 to-rose-400',
    tags: ['Fun', 'Energetic', 'Playful']
  },
  {
    id: 8,
    name: 'Dark Mode Elite',
    category: 'Technology',
    style: 'Dark',
    colors: ['#0F172A', '#1E293B', '#64748B'],
    description: 'Sleek dark theme with subtle highlights and modern aesthetics',
    preview: 'bg-gradient-to-br from-slate-950 to-slate-700',
    tags: ['Dark', 'Modern', 'Sleek']
  }
]

const aiPromptTemplates = [
  'Create a {style} website design for a {category} company with {color} color scheme',
  'Design a {style} landing page that emphasizes {tag1} and {tag2}',
  'Build a {category} website with {style} aesthetics and modern {tag1} elements',
  'Generate a {style} web interface for {category} with focus on {tag1} experience',
  'Craft a {category} website design that combines {tag1} with {tag2} principles'
]

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [selectedStyle, setSelectedStyle] = useState<string>('All')
  const [selectedDesign, setSelectedDesign] = useState<typeof designTemplates[0] | null>(null)
  const [aiPrompt, setAiPrompt] = useState<string>('')
  const [filteredDesigns, setFilteredDesigns] = useState(designTemplates)

  const generateAIPrompt = (design?: typeof designTemplates[0]) => {
    const template = aiPromptTemplates[Math.floor(Math.random() * aiPromptTemplates.length)]
    const targetDesign = design || designTemplates[Math.floor(Math.random() * designTemplates.length)]
    
    let prompt = template
      .replace('{style}', targetDesign.style.toLowerCase())
      .replace('{category}', targetDesign.category.toLowerCase())
      .replace('{color}', targetDesign.colors[0])
      .replace('{tag1}', targetDesign.tags[0].toLowerCase())
      .replace('{tag2}', targetDesign.tags[1]?.toLowerCase() || targetDesign.tags[0].toLowerCase())
    
    setAiPrompt(prompt)
  }

  useEffect(() => {
    generateAIPrompt()
  }, [])

  useEffect(() => {
    let filtered = designTemplates
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(d => d.category === selectedCategory)
    }
    
    if (selectedStyle !== 'All') {
      filtered = filtered.filter(d => d.style === selectedStyle)
    }
    
    setFilteredDesigns(filtered)
  }, [selectedCategory, selectedStyle])

  const categories = ['All', ...Array.from(new Set(designTemplates.map(d => d.category)))]
  const styles = ['All', ...Array.from(new Set(designTemplates.map(d => d.style)))]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-2 rounded-lg">
                <Layout className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Design Showcase</h1>
                <p className="text-sm text-slate-600">Interactive Web Design Gallery</p>
              </div>
            </div>
            <Button 
              onClick={() => generateAIPrompt()}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Generate AI Prompt
            </Button>
          </div>
        </div>
      </header>

      {/* AI Prompt Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              AI-Generated Design Prompt
            </CardTitle>
            <CardDescription>Use this prompt to generate designs with AI tools</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-white rounded-lg p-4 border border-purple-200">
              <p className="text-lg font-medium text-slate-800">{aiPrompt}</p>
            </div>
            <div className="flex gap-2 mt-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => generateAIPrompt()}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Regenerate
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(aiPrompt)
                }}
              >
                <Code className="w-4 h-4 mr-2" />
                Copy Prompt
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Filter className="w-5 h-5" />
              Filter Designs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-48">
                <label className="text-sm font-medium text-slate-700 mb-2 block">Category</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1 min-w-48">
                <label className="text-sm font-medium text-slate-700 mb-2 block">Style</label>
                <Select value={selectedStyle} onValueChange={setSelectedStyle}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select style" />
                  </SelectTrigger>
                  <SelectContent>
                    {styles.map(style => (
                      <SelectItem key={style} value={style}>{style}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button 
                  variant="outline"
                  onClick={() => {
                    setSelectedCategory('All')
                    setSelectedStyle('All')
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Design Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-12">
        <Tabs defaultValue="gallery" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="gallery">Gallery View</TabsTrigger>
            <TabsTrigger value="list">List View</TabsTrigger>
          </TabsList>
          
          <TabsContent value="gallery" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredDesigns.map(design => (
                <Card 
                  key={design.id} 
                  className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  onClick={() => setSelectedDesign(design)}
                >
                  <div className={`h-48 ${design.preview} rounded-t-lg relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
                      <Palette className="w-12 h-12 text-white opacity-0 hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{design.name}</CardTitle>
                    <CardDescription>{design.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {design.tags.map(tag => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="outline">{design.category}</Badge>
                      <Badge variant="outline">{design.style}</Badge>
                    </div>
                    <div className="flex gap-1 mt-3">
                      {design.colors.map((color, idx) => (
                        <div 
                          key={idx}
                          className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            {filteredDesigns.length === 0 && (
              <div className="text-center py-12">
                <p className="text-slate-500 text-lg">No designs match your filters</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setSelectedCategory('All')
                    setSelectedStyle('All')
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="list" className="mt-6">
            <div className="space-y-4">
              {filteredDesigns.map(design => (
                <Card 
                  key={design.id}
                  className="cursor-pointer hover:shadow-lg transition-all duration-300"
                  onClick={() => setSelectedDesign(design)}
                >
                  <div className="flex flex-col md:flex-row">
                    <div className={`w-full md:w-64 h-48 ${design.preview}`} />
                    <div className="flex-1">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle>{design.name}</CardTitle>
                            <CardDescription>{design.description}</CardDescription>
                          </div>
                          <Button 
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              generateAIPrompt(design)
                            }}
                          >
                            <Sparkles className="w-4 h-4 mr-2" />
                            Generate Prompt
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {design.tags.map(tag => (
                            <Badge key={tag} variant="secondary">{tag}</Badge>
                          ))}
                        </div>
                        <div className="flex gap-2 mb-3">
                          <Badge variant="outline">{design.category}</Badge>
                          <Badge variant="outline">{design.style}</Badge>
                        </div>
                        <div className="flex gap-2">
                          {design.colors.map((color, idx) => (
                            <div 
                              key={idx}
                              className="w-10 h-10 rounded-lg border-2 border-white shadow-sm"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            {filteredDesigns.length === 0 && (
              <div className="text-center py-12">
                <p className="text-slate-500 text-lg">No designs match your filters</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setSelectedCategory('All')
                    setSelectedStyle('All')
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Selected Design Modal */}
      {selectedDesign && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedDesign(null)}
        >
          <Card 
            className="max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`h-64 ${selectedDesign.preview}`} />
            <CardHeader>
              <CardTitle className="text-2xl">{selectedDesign.name}</CardTitle>
              <CardDescription className="text-base">{selectedDesign.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedDesign.tags.map(tag => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Details</h3>
                  <div className="flex gap-2">
                    <Badge variant="outline">{selectedDesign.category}</Badge>
                    <Badge variant="outline">{selectedDesign.style}</Badge>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Color Palette</h3>
                  <div className="flex gap-3">
                    {selectedDesign.colors.map((color, idx) => (
                      <div key={idx} className="text-center">
                        <div 
                          className="w-16 h-16 rounded-lg border-2 border-slate-200 shadow-sm mb-2"
                          style={{ backgroundColor: color }}
                        />
                        <p className="text-xs font-mono text-slate-600">{color}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button 
                    className="flex-1"
                    onClick={() => generateAIPrompt(selectedDesign)}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate AI Prompt
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => setSelectedDesign(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

export default App
