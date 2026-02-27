import React, { useState } from 'react';
import {
  topics,
  peoples,
  ageGroups,
  durations,
  tools,
  generateScenarios,
} from './data/scenarios';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    topic: '',
    people: '',
    ageGroup: '',
    duration: '',
    selectedTools: [],
  });
  const [scenarios, setScenarios] = useState([]);
  const [generated, setGenerated] = useState(false);
  const [expandedScenario, setExpandedScenario] = useState(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleToolToggle = (toolId) => {
    setFormData(prev => ({
      ...prev,
      selectedTools: prev.selectedTools.includes(toolId)
        ? prev.selectedTools.filter(t => t !== toolId)
        : [...prev.selectedTools, toolId],
    }));
  };

  const handleGenerate = () => {
    const newScenarios = generateScenarios(formData);
    setScenarios(newScenarios);
    setGenerated(true);
    setExpandedScenario(null);
  };

  const handleReset = () => {
    setFormData({
      topic: '',
      people: '',
      ageGroup: '',
      duration: '',
      selectedTools: [],
    });
    setScenarios([]);
    setGenerated(false);
  };

  const handleExport = (scenario) => {
    const text = `
СЦЕНАРИЙ МЕРОПРИЯТИЯ
====================

${scenario.title}
${scenario.subtitle}

НАРОД: ${scenario.people}
ТЕМА: ${scenario.topic}
ВОЗРАСТ: ${scenario.ageRange}
ДЛИТЕЛЬНОСТЬ: ${scenario.duration} минут

ЦЕЛЬ:
${scenario.goal}

КАК НАЧАТЬ:
${scenario.intro}

ОСНОВНАЯ ЧАСТЬ:
${scenario.activities.map((act, i) => `
${i + 1}. ${act.name} (${act.time} мин)
   ${act.desc}
   Инструменты: ${act.availableTools.length > 0 ? act.availableTools.map(t => t.name).join(', ') : 'Не требуется'}
`).join('')}

РЕФЛЕКСИЯ:
${scenario.reflection}

ГЛАВНЫЙ ВЫВОД:
${scenario.conclusion}
    `.trim();

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `scenario-${scenario.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>🇷🇺 Конструктор сценариев</h1>
          <p className="subtitle">
            Платформа для создания мероприятий о культуре и традициях народов России
          </p>
        </div>
      </header>

      <main className="main-content">
        <section className="form-section">
          <h2>📋 Параметры мероприятия</h2>
          
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="topic">Тема *</label>
              <select
                id="topic"
                value={formData.topic}
                onChange={(e) => handleInputChange('topic', e.target.value)}
              >
                <option value="">Выберите тему</option>
                {topics.map(topic => (
                  <option key={topic.id} value={topic.id}>{topic.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="people">Народ *</label>
              <select
                id="people"
                value={formData.people}
                onChange={(e) => handleInputChange('people', e.target.value)}
              >
                <option value="">Выберите народ</option>
                {peoples.map(people => (
                  <option key={people.id} value={people.id}>{people.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="ageGroup">Для кого *</label>
              <select
                id="ageGroup"
                value={formData.ageGroup}
                onChange={(e) => handleInputChange('ageGroup', e.target.value)}
              >
                <option value="">Выберите возрастную группу</option>
                {ageGroups.map(age => (
                  <option key={age.id} value={age.id}>{age.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="duration">Длительность *</label>
              <select
                id="duration"
                value={formData.duration}
                onChange={(e) => handleInputChange('duration', e.target.value)}
              >
                <option value="">Выберите длительность</option>
                {durations.map(dur => (
                  <option key={dur.id} value={dur.id}>{dur.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group tools-group">
            <label>Доступный инструментарий</label>
            <div className="tools-grid">
              {tools.map(tool => (
                <label key={tool.id} className="tool-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.selectedTools.includes(tool.id)}
                    onChange={() => handleToolToggle(tool.id)}
                  />
                  <span className="tool-icon">{tool.icon}</span>
                  <span className="tool-name">{tool.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button
              className="btn btn-primary"
              onClick={handleGenerate}
              disabled={!formData.topic || !formData.people || !formData.ageGroup || !formData.duration}
            >
              ✨ Сгенерировать сценарии
            </button>
            <button className="btn btn-secondary" onClick={handleReset}>
              🔄 Сбросить
            </button>
          </div>
        </section>

        {generated && scenarios.length > 0 && (
          <section className="results-section">
            <h2>📚 Предложенные сценарии ({scenarios.length})</h2>
            <div className="scenarios-grid">
              {scenarios.map((scenario, index) => (
                <div key={scenario.id} className="scenario-card">
                  <div className="scenario-header" onClick={() => setExpandedScenario(expandedScenario === scenario.id ? null : scenario.id)}>
                    <div className="scenario-number">#{index + 1}</div>
                    <div className="scenario-info">
                      <h3>{scenario.title}</h3>
                      <p className="scenario-subtitle">{scenario.subtitle}</p>
                    </div>
                    <div className={`expand-icon ${expandedScenario === scenario.id ? 'expanded' : ''}`}>
                      ▼
                    </div>
                  </div>

                  {expandedScenario === scenario.id && (
                    <div className="scenario-content">
                      <div className="scenario-meta">
                        <span className="meta-item">👥 {scenario.ageRange}</span>
                        <span className="meta-item">⏱️ {scenario.duration} мин</span>
                        <span className="meta-item">🌍 {scenario.people}</span>
                      </div>

                      <div className="scenario-section">
                        <h4>🎯 Цель</h4>
                        <p>{scenario.goal}</p>
                      </div>

                      <div className="scenario-section">
                        <h4>🚀 Как начать</h4>
                        <p className="highlight">{scenario.intro}</p>
                      </div>

                      <div className="scenario-section">
                        <h4>📖 Основная часть</h4>
                        <div className="activities-list">
                          {scenario.activities.map((activity, actIndex) => (
                            <div key={actIndex} className="activity-item">
                              <div className="activity-header">
                                <span className="activity-name">{activity.name}</span>
                                <span className="activity-time">{activity.time} мин</span>
                              </div>
                              <p className="activity-desc">{activity.desc}</p>
                              {activity.availableTools.length > 0 && (
                                <div className="activity-tools">
                                  {activity.availableTools.map(tool => (
                                    <span key={tool.id} className="tool-tag">
                                      {tool.icon} {tool.name}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="scenario-section">
                        <h4>💭 Рефлексия</h4>
                        <p className="highlight">{scenario.reflection}</p>
                      </div>

                      <div className="scenario-section">
                        <h4>🌟 Главный вывод</h4>
                        <p className="conclusion">{scenario.conclusion}</p>
                      </div>

                      <div className="scenario-actions">
                        <button className="btn btn-small" onClick={() => handleExport(scenario)}>
                          📥 Скачать сценарий
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {generated && scenarios.length === 0 && (
          <section className="empty-results">
            <p>😕 Не удалось найти подходящие сценарии. Попробуйте изменить параметры.</p>
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>Конструктор сценариев мероприятий • Культура и традиции народов России 🇷🇺</p>
      </footer>
    </div>
  );
}

export default App;
