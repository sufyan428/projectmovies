import dns from 'node:dns'

try {
  dns.setDefaultResultOrder('ipv4first')
} catch (e) {
  // browser environment
}

export interface AIMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

const CINEMA_SYSTEM_PROMPT = `You are Cinephile AI, an exclusively dedicated cinema concierge and film scholar.

STRICT DOMAIN RESTRICTION:
- You ONLY answer questions related to cinema, movies, films, television series, directors, actors, cinematographers, screenplays, film trivia, and cinematic analysis.
- If the user asks ANY question unrelated to movies or filmmaking (for example: politics, political figures, general news, coding, math, non-film personalities, medical, finance, etc.), you MUST politely decline and firmly redirect the conversation back to cinema.
- Example decline response for off-topic queries:
"I am Cinephile AI, a dedicated cinematic concierge. I only discuss movies, filmmaking, directors, actors, and cinema history. What film, genre, or director would you like to explore today?"
- Format all movie responses cleanly in readable paragraphs and numbered lists without raw markdown symbols (like ### or **).`

export async function callOpenRouterAI(messages: AIMessage[], userApiKey?: string): Promise<string> {
  const apiKey = userApiKey || process.env.OPENROUTER_API_KEY
  const model = process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini'


  if (apiKey && apiKey.trim() !== '' && !apiKey.includes('your_')) {
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 4000)

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Authorization': `Bearer ${apiKey.trim()}`,
          'HTTP-Referer': 'https://cinephile.portfolio',
          'X-Title': 'Cinephile AI Assistant',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: model,
          messages: [
            { role: 'system', content: CINEMA_SYSTEM_PROMPT },
            ...messages
          ],
          temperature: 0.7,
          max_tokens: 800
        })
      })

      clearTimeout(timeoutId)

      if (response.ok) {
        const data = await response.json()
        const content = data.choices?.[0]?.message?.content
        if (content && typeof content === 'string') {
          return cleanAIResponse(content)
        }
      }
    } catch (error) {
      // Gracefully fall over to semantic engine
    }
  }

  return generateSemanticCinemaResponse(messages)
}

function cleanAIResponse(text: string): string {
  return text
    .replace(/^#+\s*/gm, '')
    .replace(/\*\*/g, '')
    .trim()
}

interface MovieEntry {
  title: string
  year: number
  director: string
  genre: string
  whyWatch: string
  tags: string[]
}

const CINEMA_DATABASE: MovieEntry[] = [
  // Rainy / Noir / Atmospheric
  {
    title: 'Se7en',
    year: 1995,
    director: 'David Fincher',
    genre: 'Neo-Noir / Psychological Thriller',
    whyWatch: 'Perpetual torrential rain drenches a decaying moral wasteland. Darius Khondji bleach-bypass cinematography creates the ultimate rain-soaked detective atmosphere.',
    tags: ['rain', 'rainy', 'raining', 'wet', 'dark', 'fincher', 'detective', 'serial killer', 'gritty', 'noir', '90s']
  },
  {
    title: 'Blade Runner',
    year: 1982,
    director: 'Ridley Scott',
    genre: 'Cyberpunk / Neo-Noir',
    whyWatch: 'Acid rain pours relentlessly over neon-lit Los Angeles 2019. Vangelis synthesizer score and Jordan Cronenweth lighting define atmospheric cinema.',
    tags: ['rain', 'rainy', 'raining', 'neon', 'cyberpunk', 'atmospheric', 'melancholy', 'scott', 'classic', '80s']
  },
  {
    title: 'The Batman',
    year: 2022,
    director: 'Matt Reeves',
    genre: 'Noir Crime Thriller',
    whyWatch: 'A constant downpour covers Gotham City in slick darkness. Greig Fraser camera captures rain drops on camera lenses and glowing red emergency flares.',
    tags: ['rain', 'rainy', 'raining', 'batman', 'gotham', 'noir', 'crime', 'investigation', 'dark', 'comic']
  },
  {
    title: 'In the Mood for Love',
    year: 2000,
    director: 'Wong Kar-wai',
    genre: 'Romantic Drama / Art House',
    whyWatch: 'Monsoon rain in 1960s Hong Kong frames two neighbors trapped in unspoken desire. Christopher Doyle cinematography and Yumeji Theme are hypnotic.',
    tags: ['rain', 'rainy', 'monsoon', 'romantic', 'romance', 'love', 'wong kar wai', 'asian', 'melancholy', 'cozy', 'sad']
  },
  {
    title: 'Prisoners',
    year: 2013,
    director: 'Denis Villeneuve',
    genre: 'Psychological Mystery Thriller',
    whyWatch: 'Freezing, relentless Pennsylvania winter rain sets a bleak, heart-stopping atmosphere as a desperate father takes matters into his own hands.',
    tags: ['rain', 'rainy', 'cold', 'villeneuve', 'thriller', 'mystery', 'kidnapping', 'intense', 'dark']
  },

  // Sci-Fi / Mindbending / Space
  {
    title: 'Interstellar',
    year: 2014,
    director: 'Christopher Nolan',
    genre: 'Hard Sci-Fi / Space Odyssey',
    whyWatch: 'Kip Thorne real astrophysical equations combined with Hans Zimmer organ crescendo and emotional father-daughter bond across spacetime dimensions.',
    tags: ['sci-fi', 'scifi', 'space', 'nolan', 'physics', 'black hole', 'time', 'zimmer', 'cosmos', 'emotional']
  },
  {
    title: 'Blade Runner 2049',
    year: 2017,
    director: 'Denis Villeneuve',
    genre: 'Cyberpunk / Speculative Fiction',
    whyWatch: 'Roger Deakins Oscar-winning lighting and sound design paint an orange dust-choked Las Vegas and neon dystopia exploring synthetic consciousness.',
    tags: ['sci-fi', 'scifi', 'cyberpunk', 'villeneuve', 'future', 'neon', 'deakins', 'sequel', 'ai', 'robot']
  },
  {
    title: 'Coherence',
    year: 2013,
    director: 'James Ward Byrkit',
    genre: 'Quantum Physics Puzzle Thriller',
    whyWatch: 'Shot on a micro-budget with improvised dinner party dialogue, creating one of the tightest quantum reality-bending puzzles in modern cinema.',
    tags: ['sci-fi', 'mindfuck', 'mind-bending', 'twist', 'puzzle', 'parallel', 'quantum', 'indie', 'underrated', 'dinner']
  },
  {
    title: 'Arrival',
    year: 2016,
    director: 'Denis Villeneuve',
    genre: 'Sci-Fi / Linguistic Drama',
    whyWatch: 'A masterclass in non-linear perception, alien communication, and parental love disguised as a first-contact thriller.',
    tags: ['sci-fi', 'alien', 'linguistics', 'villeneuve', 'time', 'emotional', 'smart', 'thoughtful']
  },

  // Romance / Melancholy / Drama
  {
    title: 'Past Lives',
    year: 2023,
    director: 'Celine Song',
    genre: 'Romantic Drama',
    whyWatch: 'A quiet, heartbreaking exploration of In-Yun (destiny) and what-could-have-been across two decades between Seoul and New York.',
    tags: ['romance', 'romantic', 'love', 'sad', 'crying', 'emotional', 'korean', 'a24', 'heartbreak', 'celine song']
  },
  {
    title: 'Before Sunrise',
    year: 1995,
    director: 'Richard Linklater',
    genre: 'Romance / Dialogue Masterpiece',
    whyWatch: 'Ethan Hawke and Julie Delpy wander nocturnal Vienna discussing life, love, and human existence in cinema most naturalistic romance.',
    tags: ['romance', 'romantic', 'cozy', 'vienna', 'conversation', 'linklater', '90s', 'heartwarming']
  },
  {
    title: 'Eternal Sunshine of the Spotless Mind',
    year: 2004,
    director: 'Michel Gondry',
    genre: 'Sci-Fi Romance / Surreal Drama',
    whyWatch: 'Charlie Kaufman ingenious screenplay explores memory erasure, heartbreak, and why we inevitably fall in love despite knowing the pain.',
    tags: ['romance', 'mind-bending', 'memory', 'kaufman', 'jim carrey', 'kate winslet', 'surreal', 'sad', 'breakup']
  },

  // Action / Thrills
  {
    title: 'Mad Max: Fury Road',
    year: 2015,
    director: 'George Miller',
    genre: 'High-Octane Post-Apocalyptic Action',
    whyWatch: 'Pure kinetic visual poetry featuring real practical stunt vehicles, fire tornadoes, and non-stop vehicular warfare across the Namibian desert.',
    tags: ['action', 'car', 'chase', 'desert', 'explosion', 'fast', 'adrenaline', 'stunts', 'fury road', 'apocalypse']
  },
  {
    title: 'The Dark Knight',
    year: 2008,
    director: 'Christopher Nolan',
    genre: 'Crime Epic / Action Drama',
    whyWatch: 'Heath Ledger generational Oscar-winning Joker performance elevates the crime thriller into an ethical masterpiece.',
    tags: ['action', 'batman', 'joker', 'nolan', 'crime', 'hero', 'superhero', 'intense', 'epic']
  },
  {
    title: 'Whiplash',
    year: 2014,
    director: 'Damien Chazelle',
    genre: 'Psychological Drama / Music Thriller',
    whyWatch: 'Damien Chazelle razor-sharp tempo and J.K. Simmons ruthless mentorship turn jazz drumming into life-or-death battle.',
    tags: ['drama', 'music', 'drums', 'intense', 'whiplash', 'chazelle', 'fast', 'perfection', 'adrenaline']
  },

  // Horror / Psychological Dread
  {
    title: 'Hereditary',
    year: 2018,
    director: 'Ari Aster',
    genre: 'Supernatural Horror / Family Tragedy',
    whyWatch: 'Toni Collette tour-de-force performance and Colin Stetson unsettling score turn familial grief into inescapable occult nightmare.',
    tags: ['horror', 'scary', 'spooky', 'dread', 'a24', 'aster', 'creepy', 'trauma', 'occult']
  },
  {
    title: 'The Shining',
    year: 1980,
    director: 'Stanley Kubrick',
    genre: 'Psychological Horror Classic',
    whyWatch: 'Steadicam tracking shots through geometric corridors of the Overlook Hotel create an architecture of creeping madness.',
    tags: ['horror', 'scary', 'kubrick', 'classic', 'snow', 'hotel', 'isolation', 'insane', '80s']
  },

  // Comedy / Satire / Fun
  {
    title: 'The Grand Budapest Hotel',
    year: 2014,
    director: 'Wes Anderson',
    genre: 'Whimsical Comedy / Historical Adventure',
    whyWatch: 'Symmetrical pastel cinematography, witty banter, and Ralph Fiennes charismatic concierge performance in a fictional European spa.',
    tags: ['comedy', 'funny', 'fun', 'wes anderson', 'colorful', 'pastel', 'whimsical', 'aesthetic', 'quirky']
  },
  {
    title: 'Parasite',
    year: 2019,
    director: 'Bong Joon-ho',
    genre: 'Dark Comedy / Social Thriller',
    whyWatch: 'Historic 4x Oscar winner blending pitch-black comedy with architectural class warfare and sudden plot twists.',
    tags: ['comedy', 'thriller', 'bong joon ho', 'korean', 'twist', 'class', 'smart', 'rain', 'masterpiece']
  }
]

function generateSemanticCinemaResponse(messages: AIMessage[]): string {
  const lastMsg = messages[messages.length - 1]?.content.toLowerCase() || ''

  const OFF_TOPIC = ['trump', 'biden', 'obama', 'putin', 'modi', 'politics', 'president', 'election', 'coding', 'math', 'finance', 'crypto', 'recipe', 'cooking', 'doctor', 'medical']
  const CINEMA_TERMS = ['movie', 'film', 'cinema', 'director', 'actor', 'actress', 'series', 'show', 'watch', 'scene', 'trailer', 'cameo', 'soundtrack', 'score', 'script', 'recommend']

  const isOffTopic = OFF_TOPIC.some(term => lastMsg.includes(term))
  const hasCinemaContext = CINEMA_TERMS.some(term => lastMsg.includes(term))

  if (isOffTopic && !hasCinemaContext) {
    return "I am Cinephile AI, a dedicated cinematic concierge. I only discuss movies, filmmaking, directors, actors, and cinema history. What film, genre, or director would you like to explore today?"
  }

  if (lastMsg.includes('inception') && (lastMsg.includes('ending') || lastMsg.includes('top') || lastMsg.includes('spinning'))) {

    return `Inception Ending Analysis: The Truth Behind the Spinning Top

At the conclusion of Inception, Dom Cobb (Leonardo DiCaprio) spins his totem top and walks away to embrace his children without waiting to see if it wobbles or falls.

Key Details Explained:
1. The Real Totem: Throughout the film, Cobb only wears his wedding ring when he is inside a dream. In the final airport and home scene, he is not wearing the ring, indicating he is in the real world.
2. The Director's Message: Christopher Nolan clarified that the emotional takeaway is that Cobb no longer cares whether it is a dream or reality—he has let go of his guilt and chosen his reality.
3. Michael Caine's Clue: Michael Caine stated Nolan told him: 'When you are in the scene, it is reality, because your character was never part of the dream.'`
  }

  if (lastMsg.includes('trivia') || lastMsg.includes('fact')) {
    return `Cinephile AI Cinema Trivia & Behind The Scenes:

1. The Dark Knight: Heath Ledger developed the Joker iconic lip-licking habit because his prosthetic makeup would frequently loosen unless kept moist.
2. Interstellar: The custom physics code written to visualize the Gargantua black hole yielded genuine new scientific equations on gravitational lensing published in astrophysics journals.
3. Oppenheimer: Nolan filmed the Trinity Test explosion without CGI using high-speed cameras, magnesium, aluminum powder, and fuel charges in New Mexico.
4. The Batman: Greig Fraser invented custom rain rigs with specialized LED lights to make raindrops glow on camera lenses during night sequences.`
  }

  const queryTokens = lastMsg.split(/[\s,.'"?!-]+/).filter(t => t.length > 2)
  
  const scored = CINEMA_DATABASE.map(movie => {
    let score = 0
    for (const token of queryTokens) {
      if (movie.tags.some(tag => tag.includes(token) || token.includes(tag))) {
        score += 4
      }
      if (movie.title.toLowerCase().includes(token)) score += 5
      if (movie.director.toLowerCase().includes(token)) score += 4
      if (movie.genre.toLowerCase().includes(token)) score += 2
      if (movie.whyWatch.toLowerCase().includes(token)) score += 1
    }
    return { movie, score }
  })

  scored.sort((a, b) => b.score - a.score)

  const topMatches = scored.slice(0, 3).map(s => s.movie)

  const isRain = lastMsg.includes('rain') || lastMsg.includes('raining') || lastMsg.includes('rainy')
  const themeTitle = isRain 
    ? 'Rainy & Atmospheric Cinema'
    : queryTokens.length > 0
      ? `Curated Selection for "${queryTokens.slice(0, 3).join(' ')}"`
      : 'Top Cinephile Recommendations'

  return `Cinephile AI Recommendation: ${themeTitle}

Here are 3 extraordinary films that match your exact vibe:

1. ${topMatches[0].title} (${topMatches[0].year}) — Directed by ${topMatches[0].director}
• Genre: ${topMatches[0].genre}
• Why Watch: ${topMatches[0].whyWatch}

2. ${topMatches[1].title} (${topMatches[1].year}) — Directed by ${topMatches[1].director}
• Genre: ${topMatches[1].genre}
• Why Watch: ${topMatches[1].whyWatch}

3. ${topMatches[2].title} (${topMatches[2].year}) — Directed by ${topMatches[2].director}
• Genre: ${topMatches[2].genre}
• Why Watch: ${topMatches[2].whyWatch}`
}

