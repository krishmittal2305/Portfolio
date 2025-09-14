"use client"

import { useState } from "react"
import { Code2, Database, Cpu, Globe } from "lucide-react"

export function CodeVisualization() {
  const [activeTab, setActiveTab] = useState("algorithms")

  const codeExamples = {
    algorithms: {
      title: "Data Structures & Algorithms",
      icon: Cpu,
      code: `// Binary Search Implementation
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  
  return -1; // Not found
}

// Time Complexity: O(log n)
// Space Complexity: O(1)`,
    },
    ml: {
      title: "Machine Learning",
      icon: Database,
      code: `# CineMatch - Movie Recommendation System
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def recommend_movies(title, cosine_sim, df):
    # Get movie index
    idx = df[df['title'] == title].index[0]
    
    # Calculate similarity scores
    sim_scores = list(enumerate(cosine_sim[idx]))
    sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)
    
    # Get top 10 similar movies
    movie_indices = [i[0] for i in sim_scores[1:11]]
    return df['title'].iloc[movie_indices]

# Achieved 92% accuracy in user preference matching`,
    },
    web: {
      title: "Web Development",
      icon: Globe,
      code: `// EVENZA - Event Management Platform
const EventCard = ({ event, onRegister }) => {
  const [isRegistered, setIsRegistered] = useState(false);
  
  const handleRegistration = async () => {
    try {
      await registerForEvent(event.id);
      setIsRegistered(true);
      onRegister(event);
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  return (
    <div className="event-card glass-effect">
      <h3>{event.title}</h3>
      <p>{event.description}</p>
      <button 
        onClick={handleRegistration}
        disabled={isRegistered}
        className="register-btn"
      >
        {isRegistered ? 'Registered ✓' : 'Register'}
      </button>
    </div>
  );
};`,
    },
  }

  const tabs = [
    { key: "algorithms", label: "Algorithms", icon: Cpu },
    { key: "ml", label: "ML Projects", icon: Database },
    { key: "web", label: "Web Dev", icon: Globe },
  ]

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Code Showcase</h2>
          <p className="text-muted-foreground">Explore my technical implementations across different domains</p>
        </div>

        <div className="glass rounded-lg overflow-hidden">
          {/* Tab Navigation */}
          <div className="flex border-b border-border">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center space-x-2 px-6 py-4 transition-colors ${
                    activeTab === tab.key
                      ? "bg-primary/10 text-primary border-b-2 border-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* Code Display */}
          <div className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Code2 className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">{codeExamples[activeTab].title}</h3>
            </div>

            <div className="bg-black/50 rounded-lg p-4 font-mono text-sm overflow-x-auto">
              <pre className="text-green-400 whitespace-pre-wrap">{codeExamples[activeTab].code}</pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
