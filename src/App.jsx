import React, { useState } from 'react';
import { 
  Sparkles, 
  Layers, 
  Grid, 
  Map, 
  Search, 
  ChevronRight, 
  ExternalLink,
  Info,
  AlertCircle,
  WifiOff,
  RefreshCw,
  FolderOpen,
  CheckCircle
} from 'lucide-react';
import { bookmarks } from './data/bookmarks';
import { componentMap } from './data/componentMap';
import { openSystems } from './data/openSystems';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [activeSubTab, setActiveSubTab] = useState('bookmarks'); // 'bookmarks' or 'matrix'
  
  // Bookmarks State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Spacing playground state
  const [spacingMode, setSpacingMode] = useState('standard'); // 'standard' or 'visual'
  
  // 8 States playground state
  const [cardState, setCardState] = useState('loaded'); // loaded, loading, empty, error, partial, offline, disabled, overflow, conflict
  
  // Anatomy Inspector state
  const [hoveredElement, setHoveredElement] = useState(null);

  // Unique categories list
  const categories = ['All', ...new Set(bookmarks.map(b => b.category))];

  // Filtering bookmarks
  const filteredBookmarks = bookmarks.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const phases = [
    { num: '0', name: 'Frame', desc: 'Product thinking & JTBD' },
    { num: '1', name: 'Research', desc: 'UX laws & User psychology' },
    { num: '2', name: 'Architect', desc: 'IA & Scope discipline' },
    { num: '3', name: 'Direct', desc: 'Taste & Visual direction' },
    { num: '4', name: 'Systemize', desc: 'Design tokens & Components' },
    { num: '5', name: 'Write', desc: 'Content & Microcopy specs' },
    { num: '6', name: 'Interact', desc: 'Motion & Physics' },
    { num: '7', name: 'Build', desc: 'Vite/React translation' },
    { num: '8', name: 'Harden', desc: 'Backend & Data spec' },
    { num: '9', name: 'Verify', desc: 'AccessLint & Audits' },
    { num: '10', name: 'Ship & Learn', desc: 'Logs & A/B loops' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Background Glows */}
      <div style={{
        position: 'fixed',
        top: '-10%',
        left: '20%',
        width: '50%',
        height: '50%',
        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, rgba(0,0,0,0) 70%)',
        zIndex: -1,
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'fixed',
        bottom: '-10%',
        right: '10%',
        width: '50%',
        height: '50%',
        background: 'radial-gradient(circle, rgba(236, 72, 153, 0.06) 0%, rgba(0,0,0,0) 70%)',
        zIndex: -1,
        pointerEvents: 'none'
      }} />

      {/* Navigation Bar */}
      <header className="glass-panel" style={{
        margin: '20px',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: '20px',
        zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)',
            width: '40px',
            height: '40px',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px hsl(var(--primary) / 0.3)'
          }}>
            <Sparkles size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: '800', tracking: '-0.02em', margin: 0 }}>RUDY'S PLAYBOOK</h1>
            <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))', letterSpacing: '0.05em' }}>AI-NATIVE DESIGN SYSTEM & WORKFLOW</p>
          </div>
        </div>

        <nav style={{ display: 'flex', gap: '8px' }}>
          {[
            { id: 'overview', label: 'Conductor Overview', icon: Map },
            { id: 'bookmarks', label: 'Component & Bookmarks', icon: Grid },
            { id: 'anatomy', label: 'Anatomy Inspector', icon: Layers },
            { id: 'playground', label: 'Spacing & States', icon: Sparkles }
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  background: active ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                  color: active ? 'hsl(var(--text-primary))' : 'hsl(var(--text-secondary))',
                  fontWeight: active ? '600' : '400',
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}
              >
                <Icon size={16} color={active ? 'hsl(var(--primary))' : 'currentColor'} />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Body */}
      <main style={{ flex: 1, padding: '0 20px 40px 20px', maxWidth: '1400px', width: '100%', margin: '0 auto' }}>
        
        {/* VIEW 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'hsl(var(--primary))' }}>
                <Sparkles size={20} />
                <span style={{ fontSize: '12px', fontWeight: '800', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Workflow Platform</span>
              </div>
              <h2 className="gradient-text" style={{ fontSize: '36px', fontWeight: '800', lineHeight: '1.1' }}>
                The AI Conductor: Enforcing Meta & Google Standards programmatically.
              </h2>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '16px', maxWidth: '800px', lineHeight: '1.6' }}>
                Design OS is a manifest-driven compiler that actively guides AI coding assistants. Instead of relying on vague prompts ("vibe-coding"), the system enforces a strict 11-phase workflow, validates component schemas, and reviews UI/UX compliance automatically at build time.
              </p>
              
              <div style={{ display: 'flex', gap: '24px', marginTop: '12px' }}>
                <div style={{ padding: '16px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: 'var(--radius-md)', border: '1px solid hsl(var(--border))', minWidth: '160px' }}>
                  <div style={{ fontSize: '28px', fontWeight: '800', color: 'white' }}>46</div>
                  <div style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))' }}>Specialist Skills</div>
                </div>
                <div style={{ padding: '16px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: 'var(--radius-md)', border: '1px solid hsl(var(--border))', minWidth: '160px' }}>
                  <div style={{ fontSize: '28px', fontWeight: '800', color: 'white' }}>11</div>
                  <div style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))' }}>Pipeline Phases</div>
                </div>
                <div style={{ padding: '16px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: 'var(--radius-md)', border: '1px solid hsl(var(--border))', minWidth: '160px' }}>
                  <div style={{ fontSize: '28px', fontWeight: '800', color: 'hsl(var(--success))' }}>100%</div>
                  <div style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))' }}>Test Coverage</div>
                </div>
              </div>
            </div>

            {/* Interactive Timeline */}
            <div className="glass-panel" style={{ padding: '30px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px' }}>The 11-Phase Conductor Flow</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                {phases.map((p, idx) => (
                  <div key={p.num} style={{ 
                    padding: '20px', 
                    background: 'rgba(255,255,255,0.02)', 
                    border: '1px solid hsl(var(--border))', 
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ 
                        fontSize: '11px', 
                        fontWeight: '700', 
                        padding: '2px 8px', 
                        background: 'rgba(124, 58, 237, 0.1)', 
                        color: 'hsl(var(--primary))',
                        borderRadius: 'var(--radius-full)'
                      }}>
                        Phase {p.num}
                      </span>
                      <span style={{ fontSize: '11px', color: 'hsl(var(--text-muted))' }}>{idx + 1}/11</span>
                    </div>
                    <div style={{ fontSize: '15px', fontWeight: '700', color: 'white' }}>{p.name}</div>
                    <p style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))', lineHeight: '1.4' }}>{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: BOOKMARKS & DIRECTORY */}
        {activeTab === 'bookmarks' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Header Controls */}
            <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '800' }}>Component Directory & Bookmarks</h2>
                <p style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))' }}>Quickly search and jump directly to documentation for similar UI elements.</p>
              </div>

              {/* Sub-tab Switcher */}
              <div style={{ display: 'flex', background: 'rgba(255,255,255,0.03)', padding: '4px', borderRadius: 'var(--radius-sm)', border: '1px solid hsl(var(--border))' }}>
                <button
                  onClick={() => setActiveSubTab('bookmarks')}
                  style={{
                    padding: '6px 12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    border: 'none',
                    borderRadius: '4px',
                    background: activeSubTab === 'bookmarks' ? 'hsl(var(--primary))' : 'transparent',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'var(--transition)'
                  }}
                >
                  Resource Links
                </button>
                <button
                  onClick={() => setActiveSubTab('matrix')}
                  style={{
                    padding: '6px 12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    border: 'none',
                    borderRadius: '4px',
                    background: activeSubTab === 'matrix' ? 'hsl(var(--accent))' : 'transparent',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'var(--transition)'
                  }}
                >
                  Visual Component Map
                </button>
                <button
                  onClick={() => setActiveSubTab('systems')}
                  style={{
                    padding: '6px 12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    border: 'none',
                    borderRadius: '4px',
                    background: activeSubTab === 'systems' ? 'hsl(var(--success))' : 'transparent',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'var(--transition)'
                  }}
                >
                  App-Specific Design Systems
                </button>
              </div>
            </div>

            {/* RENDER TAB 2.1: RESOURCE LINKS BOOKMARKS */}
            {activeSubTab === 'bookmarks' && (
              <>
                {/* Search & Filters */}
                <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ position: 'relative', minWidth: '280px' }}>
                    <Search size={16} color="hsl(var(--text-secondary))" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                    <input
                      type="text"
                      placeholder="Search bookmarks or tags..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{
                        width: '100%',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: 'var(--radius-sm)',
                        padding: '10px 12px 10px 38px',
                        color: 'white',
                        fontSize: '13px',
                        outline: 'none'
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', maxWidth: '100%' }}>
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        style={{
                          padding: '6px 12px',
                          fontSize: '12px',
                          fontWeight: '500',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid',
                          borderColor: selectedCategory === cat ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                          background: selectedCategory === cat ? 'hsl(var(--primary-glow))' : 'transparent',
                          color: selectedCategory === cat ? 'white' : 'hsl(var(--text-secondary))',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                  {filteredBookmarks.map(b => (
                    <a 
                      key={b.name} 
                      href={b.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="glass-panel" 
                      style={{
                        padding: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        textDecoration: 'none',
                        color: 'inherit',
                        transition: 'var(--transition)'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ 
                          fontSize: '10px', 
                          fontWeight: '700', 
                          padding: '2px 8px', 
                          background: 'rgba(255,255,255,0.05)', 
                          borderRadius: 'var(--radius-full)',
                          color: 'hsl(var(--text-secondary))'
                        }}>
                          {b.category}
                        </span>
                        <ExternalLink size={14} color="hsl(var(--text-muted))" />
                      </div>
                      
                      <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'white' }}>{b.name}</h3>
                      <p style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))', lineHeight: '1.4', flex: 1 }}>{b.description}</p>
                      
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {b.tags.map(t => (
                          <span key={t} style={{ fontSize: '9px', color: 'hsl(var(--primary))', background: 'hsl(var(--primary-glow))', padding: '1px 6px', borderRadius: '4px' }}>
                            #{t}
                          </span>
                        ))}
                      </div>
                    </a>
                  ))}
                </div>
              </>
            )}

            {/* RENDER TAB 2.2: VISUAL COMPONENT MAP */}
            {activeSubTab === 'matrix' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                {componentMap.map(categoryGroup => (
                  <div key={categoryGroup.category}>
                    <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '16px', borderBottom: '1px solid hsl(var(--border))', paddingBottom: '8px', color: 'hsl(var(--accent))' }}>
                      {categoryGroup.category}
                    </h3>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
                      {categoryGroup.items.map(item => (
                        <div 
                          key={item.name} 
                          className="glass-panel" 
                          style={{ 
                            padding: '20px', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            justifyContent: 'space-between',
                            height: '280px'
                          }}
                        >
                          {/* Live CSS Preview Container */}
                          <div className="demo-preview-box">
                            {item.styleType === 'standard-btn' && (
                              <button className="standard-btn">Standard button</button>
                            )}
                            {item.styleType === 'gradient-border-btn' && (
                              <button className="gradient-border-btn">Gradient Border</button>
                            )}
                            {item.styleType === 'shiny-btn' && (
                              <button className="shiny-btn">Shiny Hover</button>
                            )}
                            {item.styleType === 'creative-uiverse-btn' && (
                              <button className="creative-uiverse-btn">Bounce Up</button>
                            )}
                            {item.styleType === 'standard-card' && (
                              <div className="standard-card" />
                            )}
                            {item.styleType === 'neon-card' && (
                              <div className="neon-card" />
                            )}
                            {item.styleType === 'brutalist-card' && (
                              <div className="brutalist-card" />
                            )}
                            {item.styleType === 'spotlight-card' && (
                              <div className="spotlight-card" />
                            )}
                            {item.styleType === 'aurora-bg' && (
                              <div className="aurora-bg" />
                            )}
                            {item.styleType === 'shader-bg' && (
                              <div className="shader-bg" />
                            )}
                            {item.styleType === 'particle-bg' && (
                              <div className="particle-bg" />
                            )}
                            {item.styleType === 'standard-tabs' && (
                              <div className="standard-tabs">
                                <span className="tab-node active">Tab A</span>
                                <span className="tab-node">Tab B</span>
                              </div>
                            )}
                            {item.styleType === 'floating-dock-preview' && (
                              <div className="floating-dock-preview">
                                <div className="dock-icon" />
                                <div className="dock-icon" />
                                <div className="dock-icon" />
                              </div>
                            )}
                            {item.styleType === 'sidebar-preview' && (
                              <div className="sidebar-preview">
                                <div className="sidebar-node" style={{ width: '80%' }} />
                                <div className="sidebar-node" style={{ width: '50%' }} />
                                <div className="sidebar-node" style={{ width: '60%' }} />
                              </div>
                            )}
                            {item.styleType === 'math-loader' && (
                              <div className="math-loader" />
                            )}
                            {item.styleType === 'shimmer-loader-preview' && (
                              <div className="shimmer-loader-preview" />
                            )}
                            {item.styleType === 'status-banner-preview' && (
                              <div className="status-banner-preview">OFFLINE MODE</div>
                            )}
                            {item.styleType === 'kinetic-text' && (
                              <div className="kinetic-text">TWIST</div>
                            )}
                            {item.styleType === 'shiver-text' && (
                              <div className="shiver-text">SHIVER</div>
                            )}
                            {item.styleType === 'code-token' && (
                              <div className="code-token">sys.space.gap</div>
                            )}
                          </div>

                          {/* Metadata */}
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <h4 style={{ fontSize: '15px', fontWeight: '700', color: 'white' }}>{item.name}</h4>
                              <span style={{ fontSize: '10px', color: 'hsl(var(--text-secondary))', fontWeight: '500' }}>{item.library}</span>
                            </div>
                            <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))', marginTop: '6px', lineHeight: '1.4' }}>
                              {item.description}
                            </p>
                          </div>

                          {/* Redirect trigger */}
                          <a 
                            href={item.url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            style={{ 
                              marginTop: '12px',
                              display: 'flex', 
                              alignItems: 'center', 
                              justifyContent: 'center', 
                              gap: '6px', 
                              padding: '8px 12px', 
                              background: 'rgba(255,255,255,0.03)', 
                              border: '1px solid hsl(var(--border))', 
                              borderRadius: 'var(--radius-sm)', 
                              color: 'white', 
                              fontSize: '11px', 
                              fontWeight: '600', 
                              textDecoration: 'none',
                              transition: 'var(--transition)'
                            }}
                          >
                            <ExternalLink size={12} /> View Documentation
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* RENDER TAB 2.3: APP-SPECIFIC DESIGN SYSTEMS */}
            {activeSubTab === 'systems' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div className="glass-panel" style={{ padding: '20px', display: 'flex', gap: '12px', alignItems: 'center', background: 'rgba(16, 185, 129, 0.02)', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
                  <Info size={16} color="hsl(var(--success))" />
                  <p style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))', margin: 0 }}>
                    These brand-grade design systems are sourced directly from the <strong>open-design.ai</strong> repository. Use them to match your AI coding agent's visual output (colors, layouts, spacing tokens) to specific app styles.
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
                  {openSystems.map(sys => (
                    <div 
                      key={sys.name} 
                      className="glass-panel" 
                      style={{ 
                        padding: '24px', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        justifyContent: 'space-between',
                        gap: '16px',
                        borderLeft: '4px solid hsl(var(--success))'
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'white', margin: 0 }}>{sys.name}</h3>
                          <span style={{ 
                            fontSize: '10px', 
                            fontWeight: '700', 
                            padding: '2px 8px', 
                            background: 'rgba(16, 185, 129, 0.1)', 
                            color: 'hsl(var(--success))',
                            borderRadius: 'var(--radius-full)'
                          }}>
                            {sys.category}
                          </span>
                        </div>
                        <p style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))', lineHeight: '1.5' }}>
                          {sys.desc}
                        </p>
                      </div>

                      <div style={{ padding: '10px', background: 'rgba(0,0,0,0.2)', borderRadius: '4px', border: '1px solid hsl(var(--border))' }}>
                        <div style={{ fontSize: '9px', color: 'hsl(var(--text-muted))', fontWeight: '700', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Visual Signature</div>
                        <div style={{ fontSize: '11px', color: 'white', marginTop: '2px', fontWeight: '500' }}>{sys.brandStyle}</div>
                      </div>

                      <a 
                        href={sys.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          gap: '6px', 
                          padding: '10px 14px', 
                          background: 'rgba(255,255,255,0.03)', 
                          border: '1px solid hsl(var(--border))', 
                          borderRadius: 'var(--radius-sm)', 
                          color: 'white', 
                          fontSize: '12px', 
                          fontWeight: '600', 
                          textDecoration: 'none',
                          transition: 'var(--transition)'
                        }}
                      >
                        <ExternalLink size={14} /> Get open-design Files
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: ANATOMY INSPECTOR */}
        {activeTab === 'anatomy' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px' }}>
            
            {/* The Blueprint Card Canvas */}
            <div className="glass-panel" style={{ padding: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255, 255, 255, 0.01)', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '16px', left: '16px', fontSize: '12px', color: 'hsl(var(--text-muted))', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Info size={14} /> Hover elements in the card to inspect system design token mappings
              </div>

              {/* Card component */}
              <div 
                className="glass-panel" 
                style={{ 
                  width: '380px', 
                  padding: '24px', 
                  borderRadius: 'var(--radius-lg)', 
                  background: 'rgba(10, 10, 12, 0.9)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px'
                }}
              >
                {/* 1. Header (Slot / Metadata) */}
                <div 
                  className={`anatomy-element ${hoveredElement === 'header' ? 'highlighted' : ''}`}
                  onMouseEnter={() => setHoveredElement('header')}
                  onMouseLeave={() => setHoveredElement(null)}
                  style={{ display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'space-between', padding: '4px', borderRadius: '4px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'hsl(var(--primary))' }} />
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: '600', color: 'white' }}>Design OS</div>
                      <div style={{ fontSize: '10px', color: 'hsl(var(--text-secondary))' }}>Phase 4 Component</div>
                    </div>
                  </div>
                  <ChevronRight size={14} color="hsl(var(--text-muted))" />
                </div>

                {/* 2. Media / Visual Area */}
                <div 
                  className={`anatomy-element ${hoveredElement === 'media' ? 'highlighted' : ''}`}
                  onMouseEnter={() => setHoveredElement('media')}
                  onMouseLeave={() => setHoveredElement(null)}
                  style={{ height: '140px', background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', padding: '4px' }}
                >
                  <Layers size={32} color="hsl(var(--primary))" />
                </div>

                {/* 3. Text Area */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div 
                    className={`anatomy-element ${hoveredElement === 'title' ? 'highlighted' : ''}`}
                    onMouseEnter={() => setHoveredElement('title')}
                    onMouseLeave={() => setHoveredElement(null)}
                    style={{ padding: '4px', borderRadius: '4px' }}
                  >
                    <h4 style={{ fontSize: '18px', fontWeight: '700', color: 'white' }}>Primary Metric Display</h4>
                  </div>
                  <div 
                    className={`anatomy-element ${hoveredElement === 'desc' ? 'highlighted' : ''}`}
                    onMouseEnter={() => setHoveredElement('desc')}
                    onMouseLeave={() => setHoveredElement(null)}
                    style={{ padding: '4px', borderRadius: '4px' }}
                  >
                    <p style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))', lineHeight: '1.5' }}>
                      Interactive layout component showcasing dynamic light properties and layout spacing. Hover to reveal constraints.
                    </p>
                  </div>
                </div>

                {/* 4. Action Button Slot */}
                <div 
                  className={`anatomy-element ${hoveredElement === 'button' ? 'highlighted' : ''}`}
                  onMouseEnter={() => setHoveredElement('button')}
                  onMouseLeave={() => setHoveredElement(null)}
                  style={{ padding: '4px', borderRadius: '4px', display: 'flex', gap: '8px' }}
                >
                  <button style={{ flex: 1, padding: '10px 14px', background: 'hsl(var(--primary))', color: 'white', border: 'none', borderRadius: 'var(--radius-sm)', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>
                    Primary Option
                  </button>
                  <button style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius-sm)', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>
                    Secondary
                  </button>
                </div>

              </div>
            </div>

            {/* Token details panel */}
            <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ borderBottom: '1px solid hsl(var(--border))', paddingBottom: '12px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '800' }}>Anatomy Metadata</h3>
                <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))' }}>Inspect parameters mapped to CSS variables</p>
              </div>

              {!hoveredElement ? (
                <div style={{ textAlign: 'center', padding: '40px 0', color: 'hsl(var(--text-muted))', fontSize: '12px' }}>
                  Hover over any component section on the left to inspect its tokens and rule constraints.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {hoveredElement === 'header' && (
                    <>
                      <div>
                        <div style={{ fontSize: '10px', color: 'hsl(var(--text-muted))', letterSpacing: '0.05em' }}>COMPONENT PART</div>
                        <div style={{ fontSize: '16px', fontWeight: '700', color: 'white' }}>Header Section</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '10px', color: 'hsl(var(--text-muted))' }}>MAPPED TOKENS</div>
                        <code style={{ display: 'block', padding: '8px', background: 'rgba(0,0,0,0.3)', borderRadius: '4px', fontSize: '11px', color: 'hsl(var(--accent))', marginTop: '4px' }}>
                          comp.card.header.padding: 16px<br/>
                          comp.card.header.avatar.size: 28px
                        </code>
                      </div>
                      <div style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))', lineHeight: '1.4' }}>
                        **Rule:** The header uses flexbox alignment with spacing governed by `sys.space.component-gap` to prevent text truncation.
                      </div>
                    </>
                  )}
                  {hoveredElement === 'media' && (
                    <>
                      <div>
                        <div style={{ fontSize: '10px', color: 'hsl(var(--text-muted))', letterSpacing: '0.05em' }}>COMPONENT PART</div>
                        <div style={{ fontSize: '16px', fontWeight: '700', color: 'white' }}>Visual Media Container</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '10px', color: 'hsl(var(--text-muted))' }}>MAPPED TOKENS</div>
                        <code style={{ display: 'block', padding: '8px', background: 'rgba(0,0,0,0.3)', borderRadius: '4px', fontSize: '11px', color: 'hsl(var(--accent))', marginTop: '4px' }}>
                          comp.card.media.radius: var(--radius-md)<br/>
                          comp.card.media.bg: gradient-surface
                        </code>
                      </div>
                      <div style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))', lineHeight: '1.4' }}>
                        **Rule:** Media sections must enforce responsive image aspect ratios and use overlay masks to ensure text overlays remain readable.
                      </div>
                    </>
                  )}
                  {hoveredElement === 'title' && (
                    <>
                      <div>
                        <div style={{ fontSize: '10px', color: 'hsl(var(--text-muted))', letterSpacing: '0.05em' }}>COMPONENT PART</div>
                        <div style={{ fontSize: '16px', fontWeight: '700', color: 'white' }}>Title Typography</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '10px', color: 'hsl(var(--text-muted))' }}>MAPPED TOKENS</div>
                        <code style={{ display: 'block', padding: '8px', background: 'rgba(0,0,0,0.3)', borderRadius: '4px', fontSize: '11px', color: 'hsl(var(--accent))', marginTop: '4px' }}>
                          comp.card.title.font: Outfit<br/>
                          comp.card.title.size: 18px / 1.25em<br/>
                          comp.card.title.weight: 700 (bold)
                        </code>
                      </div>
                      <div style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))', lineHeight: '1.4' }}>
                        **Rule:** Titles must use Outfit typography scale for editorial hierarchy. Emphatically no system font defaults allowed.
                      </div>
                    </>
                  )}
                  {hoveredElement === 'desc' && (
                    <>
                      <div>
                        <div style={{ fontSize: '10px', color: 'hsl(var(--text-muted))', letterSpacing: '0.05em' }}>COMPONENT PART</div>
                        <div style={{ fontSize: '16px', fontWeight: '700', color: 'white' }}>Description Copy Block</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '10px', color: 'hsl(var(--text-muted))' }}>MAPPED TOKENS</div>
                        <code style={{ display: 'block', padding: '8px', background: 'rgba(0,0,0,0.3)', borderRadius: '4px', fontSize: '11px', color: 'hsl(var(--accent))', marginTop: '4px' }}>
                          comp.card.desc.font: Inter<br/>
                          comp.card.desc.color: var(--text-secondary)<br/>
                          comp.card.desc.line-height: 1.5
                        </code>
                      </div>
                      <div style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))', lineHeight: '1.4' }}>
                        **Rule:** Descriptions are set in Inter (sans-serif) for optimal body readability. Line height is fixed to `1.5` to prevent text crowding.
                      </div>
                    </>
                  )}
                  {hoveredElement === 'button' && (
                    <>
                      <div>
                        <div style={{ fontSize: '10px', color: 'hsl(var(--text-muted))', letterSpacing: '0.05em' }}>COMPONENT PART</div>
                        <div style={{ fontSize: '16px', fontWeight: '700', color: 'white' }}>Primary & Secondary Button Slot</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '10px', color: 'hsl(var(--text-muted))' }}>MAPPED TOKENS</div>
                        <code style={{ display: 'block', padding: '8px', background: 'rgba(0,0,0,0.3)', borderRadius: '4px', fontSize: '11px', color: 'hsl(var(--accent))', marginTop: '4px' }}>
                          comp.button.primary.bg: var(--primary)<br/>
                          comp.button.primary.radius: var(--radius-sm)<br/>
                          comp.button.gap: 8px (sys.space.button-gap)
                        </code>
                      </div>
                      <div style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))', lineHeight: '1.4' }}>
                        **Rule:** Action buttons must use auto-spacing tokens to govern gaps. They are styled with custom transitions and scale effects on click.
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

          </div>
        )}

        {/* VIEW 4: SPACING & STATES PLAYGROUND */}
        {activeTab === 'playground' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            
            {/* 1. Spacing Contract Playground */}
            <div className="glass-panel" style={{ padding: '30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Auto-Spacing Contract (Meta Astryx)</h3>
                  <p style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))' }}>
                    Toggle highlights to see why **Prop Independence** (containers govern spacing, components own padding) keeps UI robust.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button 
                    onClick={() => setSpacingMode('standard')}
                    style={{
                      padding: '6px 12px',
                      fontSize: '12px',
                      fontWeight: '600',
                      borderRadius: 'var(--radius-sm)',
                      border: 'none',
                      background: spacingMode === 'standard' ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.05)',
                      color: 'white',
                      cursor: 'pointer'
                    }}
                  >
                    Normal Render
                  </button>
                  <button 
                    onClick={() => setSpacingMode('visual')}
                    style={{
                      padding: '6px 12px',
                      fontSize: '12px',
                      fontWeight: '600',
                      borderRadius: 'var(--radius-sm)',
                      border: 'none',
                      background: spacingMode === 'visual' ? 'hsl(var(--accent))' : 'rgba(255,255,255,0.05)',
                      color: 'white',
                      cursor: 'pointer'
                    }}
                  >
                    Overlay Spacing
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                
                {/* Correct box */}
                <div style={{ padding: '20px', background: 'rgba(0,255,0,0.01)', border: '1px solid rgba(0,255,0,0.1)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: 'hsl(var(--success))', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle size={14} /> Correct (Prop Independence)
                  </div>
                  
                  <div className={spacingMode === 'visual' ? 'spacing-container' : ''} style={{ display: 'flex', flexDirection: 'column', gap: spacingMode === 'visual' ? '0px' : '16px' }}>
                    <div style={{ padding: spacingMode === 'visual' ? '12px' : '0px', background: spacingMode === 'visual' ? 'rgba(255,255,255,0.05)' : 'transparent', border: spacingMode === 'visual' ? '1px dashed grey' : 'none' }}>
                      <h4 style={{ fontSize: '14px', color: 'white' }}>Navigation Panel</h4>
                      <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))' }}>No external margins inside.</p>
                    </div>

                    {/* Gap indicator */}
                    {spacingMode === 'visual' && (
                      <div className="margin-overlay" style={{ height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', color: 'white' }}>
                        sys.space.component-gap (16px gap)
                      </div>
                    )}

                    <div style={{ padding: spacingMode === 'visual' ? '12px' : '0px', background: spacingMode === 'visual' ? 'rgba(255,255,255,0.05)' : 'transparent', border: spacingMode === 'visual' ? '1px dashed grey' : 'none' }}>
                      <button style={{ padding: '8px 16px', background: 'hsl(var(--primary))', color: 'white', border: 'none', borderRadius: '4px', fontSize: '12px' }}>
                        Primary Action
                      </button>
                    </div>
                  </div>
                </div>

                {/* Incorrect box */}
                <div style={{ padding: '20px', background: 'rgba(255,0,0,0.01)', border: '1px solid rgba(255,0,0,0.1)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: 'hsl(var(--error))', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <AlertCircle size={14} /> Broken (Ad-hoc custom margins)
                  </div>
                  
                  <div className={spacingMode === 'visual' ? 'spacing-container' : ''} style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: spacingMode === 'visual' ? '12px' : '0px', background: spacingMode === 'visual' ? 'rgba(255,255,255,0.05)' : 'transparent', border: spacingMode === 'visual' ? '1px dashed grey' : 'none' }}>
                      <h4 style={{ fontSize: '14px', color: 'white' }}>Navigation Panel</h4>
                    </div>

                    {/* Broken spacing overlap */}
                    <div style={{ padding: spacingMode === 'visual' ? '12px' : '0px', background: spacingMode === 'visual' ? 'rgba(255,255,255,0.05)' : 'transparent', border: spacingMode === 'visual' ? '1px dashed grey' : 'none' }}>
                      {/* Button pushes its own margin */}
                      {spacingMode === 'visual' && (
                        <div className="padding-overlay" style={{ height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', color: 'white', marginBottom: '16px' }}>
                          margin-top: 24px (Component-owned Margin - WRONG)
                        </div>
                      )}
                      <button style={{ padding: '8px 16px', background: 'hsl(var(--primary))', color: 'white', border: 'none', borderRadius: '4px', fontSize: '12px', marginTop: spacingMode === 'visual' ? '0px' : '24px' }}>
                        Primary Action
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* 2. 8 States Card Playground */}
            <div className="glass-panel" style={{ padding: '30px', display: 'grid', gridTemplateColumns: '300px 1fr', gap: '24px' }}>
              
              {/* Controls */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '800' }}>8 Mandatory States</h3>
                  <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))', marginTop: '4px' }}>
                    Meta Astryx mandates designing for all visual, async, and error scenarios. Select a state to test:
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {[
                    { id: 'loaded', label: '1. Loaded (Happy Path)', color: 'hsl(var(--success))' },
                    { id: 'loading', label: '2. Loading (Shimmer)', color: 'hsl(var(--primary))' },
                    { id: 'empty', label: '3. Empty State', color: 'hsl(var(--text-secondary))' },
                    { id: 'error', label: '4. Error State', color: 'hsl(var(--error))' },
                    { id: 'partial', label: '5. Partial / Truncated', color: 'hsl(var(--info))' },
                    { id: 'offline', label: '6. Offline State', color: 'hsl(var(--warning))' },
                    { id: 'disabled', label: '7. Disabled State', color: 'hsl(var(--text-muted))' },
                    { id: 'overflow', label: '8. Overflow Layout', color: 'white' },
                    { id: 'conflict', label: '9. Sync Conflict', color: 'hsl(var(--accent))' }
                  ].map(state => (
                    <button
                      key={state.id}
                      onClick={() => setCardState(state.id)}
                      style={{
                        padding: '8px 12px',
                        fontSize: '12px',
                        fontWeight: '600',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid',
                        borderColor: cardState === state.id ? state.color : 'hsl(var(--border))',
                        background: cardState === state.id ? 'rgba(255,255,255,0.03)' : 'transparent',
                        color: cardState === state.id ? 'white' : 'hsl(var(--text-secondary))',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'var(--transition)'
                      }}
                    >
                      {state.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Renders card */}
              <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px dashed hsl(var(--border))', borderRadius: 'var(--radius-lg)', padding: '40px', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center' }}>
                
                {/* LOADING STATE */}
                {cardState === 'loading' && (
                  <div className="glass-panel" style={{ width: '320px', padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <div className="shimmer-bg" style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div className="shimmer-bg" style={{ height: '14px', width: '80%', borderRadius: '4px' }} />
                        <div className="shimmer-bg" style={{ height: '10px', width: '40%', borderRadius: '4px' }} />
                      </div>
                    </div>
                    <div className="shimmer-bg" style={{ height: '60px', borderRadius: 'var(--radius-sm)' }} />
                  </div>
                )}

                {/* EMPTY STATE */}
                {cardState === 'empty' && (
                  <div className="glass-panel animate-fade" style={{ width: '320px', padding: '24px', borderRadius: 'var(--radius-md)', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center' }}>
                      <FolderOpen size={24} color="hsl(var(--text-secondary))" />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'white' }}>No Projects Active</h4>
                      <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))', marginTop: '4px' }}>Get started by initiating Phase 0 of the workflow.</p>
                    </div>
                    <button style={{ padding: '8px 16px', background: 'hsl(var(--primary))', border: 'none', borderRadius: 'var(--radius-sm)', color: 'white', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>
                      Scaffold Project
                    </button>
                  </div>
                )}

                {/* ERROR STATE */}
                {cardState === 'error' && (
                  <div className="glass-panel" style={{ width: '320px', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(239, 68, 68, 0.2)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <AlertCircle size={20} color="hsl(var(--error))" />
                      <div>
                        <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'white' }}>Compilation Failed</h4>
                        <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))', marginTop: '4px' }}>
                          Validation failed: missing non-goals list in `00-product-brief.md`
                        </p>
                      </div>
                    </div>
                    <button style={{ padding: '8px 12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: 'var(--radius-sm)', color: 'white', fontSize: '11px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', gap: '6px' }}>
                      <RefreshCw size={12} /> Retry Validation
                    </button>
                  </div>
                )}

                {/* PARTIAL STATE */}
                {cardState === 'partial' && (
                  <div className="glass-panel" style={{ width: '320px', padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '12px', fontWeight: '700' }}>Active Tasks</span>
                      <span style={{ fontSize: '10px', color: 'hsl(var(--text-secondary))' }}>12 of 48 tasks</span>
                    </div>
                    <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-full)' }}>
                      <div style={{ height: '100%', width: '25%', background: 'hsl(var(--info))', borderRadius: 'var(--radius-full)' }} />
                    </div>
                    <p style={{ fontSize: '10px', color: 'hsl(var(--text-muted))', fontStyle: 'italic' }}>
                      Showing limited triage view. Expand to view full backlog list.
                    </p>
                  </div>
                )}

                {/* OFFLINE STATE */}
                {cardState === 'offline' && (
                  <div className="glass-panel" style={{ width: '320px', padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '16px', border: '1px solid rgba(245, 158, 11, 0.2)', opacity: 0.8 }}>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: 'hsl(var(--warning))' }}>
                      <WifiOff size={16} />
                      <span style={{ fontSize: '12px', fontWeight: '700' }}>Offline Mode</span>
                    </div>
                    <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))', lineHeight: '1.4' }}>
                      No network detected. Playbook website is reading cached token values from local indexedDB storage.
                    </p>
                  </div>
                )}

                {/* DISABLED STATE */}
                {cardState === 'disabled' && (
                  <div className="glass-panel" style={{ width: '320px', padding: '20px', borderRadius: 'var(--radius-md)', opacity: 0.35, pointerEvents: 'none' }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'white' }}>Locked Configuration</h4>
                    <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))', marginTop: '6px' }}>
                      System locked. Finish executing build translator to unlock properties.
                    </p>
                  </div>
                )}

                {/* OVERFLOW STATE */}
                {cardState === 'overflow' && (
                  <div className="glass-panel" style={{ width: '320px', padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      SuperLongProjectNameWithNoSpacesToTestOverflowLayoutBehavior
                    </h4>
                    <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', paddingBottom: '4px' }}>
                      {['Brutalist', 'Interactive', 'ShaderBackgrounds', 'MetaAstryx', 'DTCGToken'].map(tag => (
                        <span key={tag} style={{ fontSize: '8px', padding: '1px 6px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', whiteSpace: 'nowrap' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* CONFLICT STATE */}
                {cardState === 'conflict' && (
                  <div className="glass-panel" style={{ width: '320px', padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '12px', border: '1px solid rgba(236, 72, 153, 0.2)' }}>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: 'hsl(var(--accent))' }}>
                      <AlertCircle size={16} />
                      <span style={{ fontSize: '12px', fontWeight: '700' }}>Version Discrepancy</span>
                    </div>
                    <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))' }}>
                      Local workspace tokens differ from remote GitHub variables. Resolve selection:
                    </p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button style={{ flex: 1, padding: '6px 8px', background: 'hsl(var(--accent))', border: 'none', borderRadius: '4px', fontSize: '10px', fontWeight: '600', color: 'white', cursor: 'pointer' }}>
                        Keep Local
                      </button>
                      <button style={{ flex: 1, padding: '6px 8px', background: 'rgba(255,255,255,0.05)', border: '1px solid hsl(var(--border))', borderRadius: '4px', fontSize: '10px', color: 'white', cursor: 'pointer' }}>
                        Pull Remote
                      </button>
                    </div>
                  </div>
                )}

                {/* HAPPY PATH: LOADED */}
                {cardState === 'loaded' && (
                  <div className="glass-panel" style={{ width: '320px', padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)' }} />
                        <span style={{ fontSize: '12px', fontWeight: '700', color: 'white' }}>Design OS Account</span>
                      </div>
                      <span style={{ fontSize: '10px', color: 'hsl(var(--success))', background: 'rgba(16, 185, 129, 0.1)', padding: '2px 8px', borderRadius: 'var(--radius-full)' }}>
                        Connected
                      </span>
                    </div>
                    
                    <div>
                      <div style={{ fontSize: '24px', fontWeight: '800', color: 'white' }}>$48,250.00</div>
                      <div style={{ fontSize: '10px', color: 'hsl(var(--text-secondary))', marginTop: '2px' }}>Total design equity allocated</div>
                    </div>

                    <button style={{ width: '100%', padding: '10px 14px', background: 'hsl(var(--primary))', color: 'white', border: 'none', borderRadius: 'var(--radius-sm)', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>
                      Access Design Variables
                    </button>
                  </div>
                )}

              </div>
            </div>

            {/* 3. CSS Shadow Elevations Guide */}
            <div className="glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '700' }}>CSS Shadow Elevation Contracts</h3>
                <p style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))' }}>
                  Comparing standard "vibe-coded" single shadows with premium, layered ambient shadows and saturated dark-mode glows.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
                {/* Type 1: Harsh Single Shadow */}
                <div className="shadow-flat-harsh" style={{ padding: '24px', background: 'rgba(255,255,255,0.01)', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ fontSize: '13px', fontWeight: '800', color: 'hsl(var(--error))' }}>1. Harsh Single Shadow</div>
                  <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))', lineHeight: '1.4' }}>
                    Generic single-offset shadow. Looks muddy, flat, and lacks organic ambient depth.
                  </p>
                  <code style={{ fontSize: '10px', color: 'hsl(var(--text-muted))', padding: '6px', background: 'rgba(0,0,0,0.2)', borderRadius: '4px' }}>
                    box-shadow: 0 4px 6px rgba(0,0,0,0.5);
                  </code>
                </div>

                {/* Type 2: Layered Ambient Shadow */}
                <div className="shadow-ambient-layered" style={{ padding: '24px', background: 'rgba(255,255,255,0.01)', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ fontSize: '13px', fontWeight: '800', color: 'hsl(var(--primary))' }}>2. Layered Ambient Shadow</div>
                  <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))', lineHeight: '1.4' }}>
                    Mimics real-world light by combining a crisp occlusion layer, a medium shape layer, and a soft ambient spread.
                  </p>
                  <code style={{ fontSize: '10px', color: 'hsl(var(--text-muted))', padding: '6px', background: 'rgba(0,0,0,0.2)', borderRadius: '4px' }}>
                    0 1px 2px rgba(0,0,0,0.2),<br/>
                    0 4px 8px rgba(0,0,0,0.2),<br/>
                    0 16px 32px rgba(0,0,0,0.35);
                  </code>
                </div>

                {/* Type 3: Saturated Dark-Mode Glow */}
                <div className="shadow-saturated-glow" style={{ padding: '24px', background: 'rgba(139, 92, 246, 0.01)', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ fontSize: '13px', fontWeight: '800', color: 'hsl(var(--accent))' }}>3. Saturated Dark-Mode Glow</div>
                  <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))', lineHeight: '1.4' }}>
                    Tuned to the background color (e.g. warm violet). Prevents shadows from disappearing on dark obsidian panels.
                  </p>
                  <code style={{ fontSize: '10px', color: 'hsl(var(--text-muted))', padding: '6px', background: 'rgba(0,0,0,0.2)', borderRadius: '4px' }}>
                    0 2px 4px rgba(139,92,246,0.05),<br/>
                    0 8px 16px rgba(139,92,246,0.08),<br/>
                    0 24px 48px rgba(139,92,246,0.15);
                  </code>
                </div>

                {/* Type 4: Glassmorphic Ambient Glow */}
                <div className="shadow-glassmorphic-glow" style={{ padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ fontSize: '13px', fontWeight: '800', color: 'white' }}>4. Glassmorphic Apple Shadow</div>
                  <p style={{ fontSize: '11px', color: 'hsl(var(--text-secondary))', lineHeight: '1.4' }}>
                    Uses a semi-translucent backdrop-blur frame, a subtle internal highlight line, and a deep ambient drop-shadow.
                  </p>
                  <code style={{ fontSize: '10px', color: 'hsl(var(--text-muted))', padding: '6px', background: 'rgba(0,0,0,0.2)', borderRadius: '4px' }}>
                    inset 0 1px 1px rgba(255,255,255,0.12),<br/>
                    0 4px 10px rgba(0,0,0,0.4),<br/>
                    0 20px 40px rgba(0,0,0,0.5);
                  </code>
                </div>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="glass-panel" style={{
        margin: '0 20px 20px 20px',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '12px',
        color: 'hsl(var(--text-muted))'
      }}>
        <span>© 2026 Rudy. Built with React & Vanilla CSS.</span>
        <div style={{ display: 'flex', gap: '16px' }}>
          <a href="https://github.com/rudy0Z/ai-design-workflow" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
            Workflow Repo
          </a>
          <a href="https://astryx.atmeta.com" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
            Meta Astryx
          </a>
          <a href="https://m3.material.io" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
            Google Material 3
          </a>
        </div>
      </footer>

    </div>
  );
}
