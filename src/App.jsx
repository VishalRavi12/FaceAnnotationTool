import { useState, useCallback } from 'react'
import './App.css'

const FEATURES = {
  eyes: {
    label: 'Eyes',
    types: ['Almond', 'Upturned', 'Round', 'Monolid', 'Hooded', 'Downturned', 'Wide-set', 'Close-set'],
    modifiers: ['Large', 'Small', 'Deep-set', 'Prominent', 'Narrow'],
    template: {
      different: (a, b) => `${a} eyes on Face-A and ${b} eyes on Face-B`,
      same: (a) => `Similar ${a} eyes on both Face-A and Face-B`,
    }
  },
  lips: {
    label: 'Lips',
    types: ['Thick', 'Thin', 'Wide', 'Narrow', 'Heart-shaped', 'Full', 'Bow-shaped', 'Downturned'],
    modifiers: ['Thicker', 'Thinner', 'Fuller', 'Wider', 'Narrower'],
    template: {
      different: (a, b) => `${a} lips on Face-A compared to ${b} lips on Face-B`,
      same: (a) => `Similar ${a} lips on both Face-A and Face-B`,
    }
  },
  nose: {
    label: 'Nose',
    types: ['Upturned', 'Nubian', 'Flat', 'Button', 'Roman', 'Aquiline', 'Snub', 'Greek', 'Hawk', 'Bulbous', 'Straight'],
    modifiers: ['Wide', 'Narrow', 'Long', 'Short', 'Pointed'],
    noseBridge: ['long nose bridge', 'small nose bridge', 'wide nose bridge', 'narrow nose bridge', 'flat nose bridge', 'high nose bridge'],
    template: {
      different: (a, aBridge, b, bBridge) => {
        const aDesc = aBridge ? `${a} nose with ${aBridge}` : `${a} nose`
        const bDesc = bBridge ? `${b} Nose with ${bBridge}` : `${b} Nose`
        return `${aDesc} on Face-A and ${bDesc} on Face-B`
      },
      same: (a, aBridge) => {
        const desc = aBridge ? `${a} nose with ${aBridge}` : `${a} nose`
        return `Similar ${desc} on both Face-A and Face-B`
      },
    }
  },
  eyebrows: {
    label: 'Eyebrows',
    types: ['Thicker', 'Thinner', 'Arched', 'Straight', 'S-shaped', 'Rounded', 'Flat', 'Tapered', 'Bushy', 'Sparse', 'Narrow', 'Wide'],
    modifiers: [],
    hairDensity: ['minimal hair density', 'moderate hair density', 'high hair density', 'more hair density', 'less hair density'],
    template: {
      different: (a, aHair, b, bHair) => {
        const aDesc = aHair ? `${a} eyebrows with ${aHair}` : `${a} eyebrows`
        const bDesc = bHair ? `${b} eyebrows with ${bHair}` : `${b} eyebrows`
        return `${aDesc} on Face-A and ${bDesc} on Face-B`
      },
      same: (a, aHair) => {
        const desc = aHair ? `${a} eyebrows with ${aHair}` : `${a} eyebrows`
        return `Similar ${desc} on both Face-A and Face-B`
      },
    }
  },
  chin: {
    label: 'Chin',
    types: ['Cleft', 'Double', 'Weak', 'Receding', 'Protruding', 'Square', 'Round', 'Pointed', 'Pointy', 'Long', 'Short', 'Fleshy', 'Narrow', 'Wide', 'Crooked'],
    modifiers: [],
    template: {
      different: (a, b) => `${a} chin on Face-A and ${b} chin on Face-B`,
      same: (a) => `Similar ${a} chin on both Face-A and Face-B`,
    }
  },
  ears: {
    label: 'Ears',
    types: ['Small', 'Large', 'Long', 'Short', 'Pointy', 'Round', 'Protruding', 'Flat'],
    modifiers: [],
    earlobes: ['Attached earlobes', 'Detached earlobes'],
    template: {
      different: (a, aLobe, b, bLobe) => {
        const aDesc = aLobe ? `${a} ears with ${aLobe}` : `${a} ears`
        const bDesc = bLobe ? `${b} ears with ${bLobe}` : `${b} ears`
        return `${aDesc} on Face-A and ${bDesc} on Face-B`
      },
      same: (a, aLobe) => {
        const desc = aLobe ? `${a} ears with ${aLobe}` : `${a} ears`
        return `Similar ${desc} on both Face-A and Face-B`
      },
    }
  },
  faceShape: {
    label: 'Face Shape',
    types: ['Oblong', 'Diamond', 'Square', 'Heart', 'Triangle', 'Oval', 'Round', 'Rectangle'],
    modifiers: [],
    template: {
      different: (a, b) => `${a} face shape on Face-A and ${b} face shape on Face-B`,
      same: (a) => `Similar ${a} face shape on both Face-A and Face-B`,
    }
  },
  forehead: {
    label: 'Forehead',
    types: ['Broad', 'Narrow', 'High', 'Low', 'Flat', 'Rounded', 'Prominent'],
    modifiers: [],
    template: {
      different: (a, b) => `${a} forehead on Face-A and ${b} forehead on Face-B`,
      same: (a) => `Similar ${a} forehead on both Face-A and Face-B`,
    }
  },
  cheekbones: {
    label: 'Cheekbones',
    types: ['High', 'Low', 'Prominent', 'Flat', 'Wide', 'Narrow'],
    modifiers: [],
    template: {
      different: (a, b) => `${a} cheekbones on Face-A and ${b} cheekbones on Face-B`,
      same: (a) => `Similar ${a} cheekbones on both Face-A and Face-B`,
    }
  },
  jawline: {
    label: 'Jawline',
    types: ['Strong', 'Soft', 'Angular', 'Rounded', 'Square', 'Narrow', 'Wide', 'V-shaped'],
    modifiers: [],
    template: {
      different: (a, b) => `${a} jawline on Face-A and ${b} jawline on Face-B`,
      same: (a) => `Similar ${a} jawline on both Face-A and Face-B`,
    }
  },
}

const initialFeatureState = () => {
  const state = {}
  Object.keys(FEATURES).forEach(key => {
    state[key] = {
      enabled: false,
      faceA: '',
      faceB: '',
      faceACustom: '',
      faceBCustom: '',
      hairDensityA: '',
      hairDensityB: '',
      noseBridgeA: '',
      noseBridgeB: '',
      earlobeA: '',
      earlobeB: '',
    }
  })
  return state
}

function App() {
  const [mode, setMode] = useState('different')
  const [features, setFeatures] = useState(initialFeatureState)
  const [output, setOutput] = useState('')
  const [copied, setCopied] = useState(false)

  const updateFeature = useCallback((featureKey, field, value) => {
    setFeatures(prev => ({
      ...prev,
      [featureKey]: { ...prev[featureKey], [field]: value }
    }))
  }, [])

  const generateOutput = useCallback(() => {
    const parts = []

    Object.entries(features).forEach(([key, feat]) => {
      if (!feat.enabled) return
      const config = FEATURES[key]
      const valA = feat.faceA === '__custom__' ? feat.faceACustom : feat.faceA
      const valB = feat.faceB === '__custom__' ? feat.faceBCustom : feat.faceB

      if (!valA) return

      if (mode === 'same') {
        if (key === 'eyebrows') {
          parts.push(config.template.same(valA, feat.hairDensityA))
        } else if (key === 'nose') {
          parts.push(config.template.same(valA, feat.noseBridgeA))
        } else if (key === 'ears') {
          parts.push(config.template.same(valA, feat.earlobeA))
        } else {
          parts.push(config.template.same(valA))
        }
      } else {
        if (!valB) return
        if (key === 'eyebrows') {
          parts.push(config.template.different(valA, feat.hairDensityA, valB, feat.hairDensityB))
        } else if (key === 'nose') {
          parts.push(config.template.different(valA, feat.noseBridgeA, valB, feat.noseBridgeB))
        } else if (key === 'ears') {
          parts.push(config.template.different(valA, feat.earlobeA, valB, feat.earlobeB))
        } else {
          parts.push(config.template.different(valA, valB))
        }
      }
    })

    setOutput(parts.join(', '))
  }, [features, mode])

  const copyToClipboard = useCallback(() => {
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [output])

  const resetAll = useCallback(() => {
    setFeatures(initialFeatureState())
    setOutput('')
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Face Annotation Tool</h1>
        <p className="subtitle">Generate annotation text for Similar and Different faces</p>
      </header>

      <div className="controls-bar">
        <div className="mode-toggle">
          <button
            className={`mode-btn ${mode === 'same' ? 'active same' : ''}`}
            onClick={() => setMode('same')}
          >
            Same / Similar
          </button>
          <button
            className={`mode-btn ${mode === 'different' ? 'active different' : ''}`}
            onClick={() => setMode('different')}
          >
            Different
          </button>
        </div>
        <button className="reset-btn" onClick={resetAll}>Reset All</button>
      </div>

      <div className="features-grid">
        {Object.entries(FEATURES).map(([key, config]) => {
          const feat = features[key]
          return (
            <div key={key} className={`feature-card ${feat.enabled ? 'enabled' : ''}`}>
              <label className="feature-toggle">
                <input
                  type="checkbox"
                  checked={feat.enabled}
                  onChange={e => updateFeature(key, 'enabled', e.target.checked)}
                />
                <span className="feature-label">{config.label}</span>
              </label>

              {feat.enabled && (
                <div className="feature-inputs">
                  <div className="face-input">
                    <span className="face-tag a">Face-A</span>
                    <select
                      value={feat.faceA}
                      onChange={e => updateFeature(key, 'faceA', e.target.value)}
                    >
                      <option value="">Select type...</option>
                      {config.types.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                      {config.modifiers?.length > 0 && (
                        <optgroup label="Modifiers">
                          {config.modifiers.map(m => (
                            <option key={m} value={m}>{m}</option>
                          ))}
                        </optgroup>
                      )}
                      <option value="__custom__">Custom...</option>
                    </select>
                    {feat.faceA === '__custom__' && (
                      <input
                        type="text"
                        placeholder="Type custom value"
                        value={feat.faceACustom}
                        onChange={e => updateFeature(key, 'faceACustom', e.target.value)}
                        className="custom-input"
                      />
                    )}
                    {key === 'eyebrows' && feat.faceA && (
                      <select
                        value={feat.hairDensityA}
                        onChange={e => updateFeature(key, 'hairDensityA', e.target.value)}
                        className="density-select"
                      >
                        <option value="">Hair density (optional)</option>
                        {config.hairDensity.map(d => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    )}
                    {key === 'nose' && feat.faceA && (
                      <select
                        value={feat.noseBridgeA}
                        onChange={e => updateFeature(key, 'noseBridgeA', e.target.value)}
                        className="density-select"
                      >
                        <option value="">Nose bridge (optional)</option>
                        {config.noseBridge.map(d => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    )}
                    {key === 'ears' && feat.faceA && (
                      <select
                        value={feat.earlobeA}
                        onChange={e => updateFeature(key, 'earlobeA', e.target.value)}
                        className="density-select"
                      >
                        <option value="">Earlobes (optional)</option>
                        {config.earlobes.map(d => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    )}
                  </div>

                  {mode === 'different' && (
                    <div className="face-input">
                      <span className="face-tag b">Face-B</span>
                      <select
                        value={feat.faceB}
                        onChange={e => updateFeature(key, 'faceB', e.target.value)}
                      >
                        <option value="">Select type...</option>
                        {config.types.map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                        {config.modifiers?.length > 0 && (
                          <optgroup label="Modifiers">
                            {config.modifiers.map(m => (
                              <option key={m} value={m}>{m}</option>
                            ))}
                          </optgroup>
                        )}
                        <option value="__custom__">Custom...</option>
                      </select>
                      {feat.faceB === '__custom__' && (
                        <input
                          type="text"
                          placeholder="Type custom value"
                          value={feat.faceBCustom}
                          onChange={e => updateFeature(key, 'faceBCustom', e.target.value)}
                          className="custom-input"
                        />
                      )}
                      {key === 'eyebrows' && feat.faceB && (
                        <select
                          value={feat.hairDensityB}
                          onChange={e => updateFeature(key, 'hairDensityB', e.target.value)}
                          className="density-select"
                        >
                          <option value="">Hair density (optional)</option>
                          {config.hairDensity.map(d => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      )}
                      {key === 'nose' && feat.faceB && (
                        <select
                          value={feat.noseBridgeB}
                          onChange={e => updateFeature(key, 'noseBridgeB', e.target.value)}
                          className="density-select"
                        >
                          <option value="">Nose bridge (optional)</option>
                          {config.noseBridge.map(d => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      )}
                      {key === 'ears' && feat.faceB && (
                        <select
                          value={feat.earlobeB}
                          onChange={e => updateFeature(key, 'earlobeB', e.target.value)}
                          className="density-select"
                        >
                          <option value="">Earlobes (optional)</option>
                          {config.earlobes.map(d => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="generate-section">
        <button className="generate-btn" onClick={generateOutput}>
          Generate Text
        </button>
      </div>

      {output && (
        <div className="output-section">
          <div className="output-header">
            <h3>Generated Output</h3>
            <button className="copy-btn" onClick={copyToClipboard}>
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className="output-text" onClick={copyToClipboard} title="Click to copy">
            {output}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
