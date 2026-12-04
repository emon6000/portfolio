export const portfolioData = {
  professionalProjects: [
    {
      id: 1,
      title: 'Interactive React Map',
      tech: 'React, OpenRouteService',
      description:
        'A map application featuring geolocation, draggable markers, route finding, and live weather data integration.',
      details:
        'Built entirely with React. Implements OpenRouteService for dynamic pathing and integrates a live weather API to show conditions at the destination.',
      image:
        'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800&h=450',
      githubUrl: '#',
      liveUrl: '#',
    },
    {
      id: 2,
      title: 'Auth Boilerplate',
      tech: 'React, Firebase',
      description:
        'A reusable authentication system with email/password, Google, and OTP phone sign-in.',
      details:
        'A secure frontend authentication flow using Firebase. Features protected routes, session management, and a clean UI for profile updates.',
      image:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800&h=450',
      githubUrl: '#',
      liveUrl: '#',
    },
    {
      id: 3,
      title: 'Pothik Bondhu',
      tech: 'PERN Stack',
      description:
        'A secure social travel marketplace that connects users for shared journeys using exact spatial radius matching and verified profiles.',
      details:
        'Engineered a full-stack platform matching users traveling the same path within a dynamic spatial radius and a ±12-hour departure window. The backend leverages PostgreSQL and the PostGIS extension for rapid geographic coordinate calculations. Focused heavily on trust and security, the system implements OTP identity verification, strict privacy toggles (including women-only matching filters), and real-time private chat integration.',
      image:
        'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800&h=450',
      githubUrl: 'https://github.com/emon6000/pothik-bondhu-remastered',
      liveUrl: 'https://pothik-bondhu-remastered.onrender.com/',
    },
    {
      id: 14,
      title: 'Pothik Bondhu Hajj & Umrah Agency',
      tech: 'React, Express, PostgreSQL, i18next',
      description: 'A Bengali and English portal for exploring pilgrimage packages and registering for Hajj and Umrah.',
      details: 'Pilgrims can browse packages, review visa requirements, pre-register, and track their registration. Agency staff have a separate administration dashboard.',
      image: '/assets/projects/hajj-umrah-agency.webp',
      githubUrl: 'https://github.com/emon6000/PothikBondhuHajj_UmrahAgency',
      liveUrl: 'https://pothik-bondhu-hajj-umrah-agency.vercel.app/',
    },
    {
      id: 4,
      title: 'GitHub Profile Finder 🔍',
      tech: 'React',
      description:
        'A fast, interactive React application that uses the public GitHub API to search for developers and display their profile information along with their most recently updated repositories.',
      details:
        'This project was built from scratch to solidify foundational React concepts, specifically focusing on state management, side effects, and component-based architecture.',
      image:
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800&h=450',
      githubUrl: 'https://github.com/emon6000/GithubIdFinder',
      liveUrl: 'https://githubuserfinder-delta.vercel.app/',
    },
    {
      id: 5,
      title: 'Ema-John Storefront',
      tech: 'React',
      description: 'A shopping interface built with React.',
      details: 'I built Ema-John as a frontend project to practice organizing a storefront into React components.',
      image:
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800&h=450',
      githubUrl: 'https://github.com/emon6000/emajohn-react',
      liveUrl: 'https://emajohn-react.vercel.app/',
    },
    {
      id: 6,
      title: 'REST Countries Explorer',
      tech: 'React',
      description: 'A React interface for browsing country data from the REST Countries API.',
      details: 'I used the REST Countries API to bring country records into a React interface.',
      image:
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800&h=450',
      githubUrl: 'https://github.com/emon6000/restcountries',
      liveUrl: 'https://restcountries-olive.vercel.app/',
    },
    {
      id: 7,
      title: 'PokéDesk',
      tech: 'React',
      description: 'Browse Pokémon, compare their stats, and keep a list of favorites.',
      details: 'I used PokéAPI for types, abilities, and stats. Favorites are saved in local storage so the collection survives a refresh.',
      image :
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800&h=450',
      githubUrl: 'https://github.com/emon6000/Pokedesk',
      liveUrl: 'https://pokedesk-eight.vercel.app/',
    },
    {
      id: 8,
      title: 'It SMASH',
      tech: 'React, Vite, Tailwind CSS, Node.js, Express, PostgreSQL, JWT, Multer',
      description:
        'A bilingual e-commerce storefront with product discovery, checkout, order tracking, and a secure admin dashboard.',
      details:
        'Built an English/Bangla storefront with product filtering and sorting, cart, wishlist, checkout, and order tracking by order number and phone. The JWT-secured admin panel manages products, orders, categories, reviews, and settings. Added Multer image uploads, Helmet, CORS, rate limiting, and dark/light mode.',
      image:
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800&h=450',
      githubUrl: 'https://github.com/emon6000/It_SMASH',
      liveUrl: 'https://it-smash.vercel.app/',
    },
    {
      id: 9,
      title: 'CommuniCare',
      tech: 'PHP, MySQL (PDO), Tailwind CSS, JavaScript',
      description:
        'A community platform for residents to report local infrastructure issues and coordinate their resolution.',
      details:
        'Created role-based workflows for residents, volunteers, and admins to report, verify, and resolve issues. Reports include photos and urgency levels, with community voting, admin task dispatch, and a volunteer points leaderboard. Uses session-based authentication, role-checking middleware, and prepared statements.',
      image:
        'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800&h=450',
      githubUrl: 'https://github.com/emon6000/CommuniCare',
      liveUrl: '#',
    },
    {
      id: 10,
      title: 'English Coach',
      tech: 'Python, FastAPI, faster-whisper, SQLite, Gemini, Groq, OpenRouter, Ollama',
      description:
        'A voice-first English assistant that transcribes speech, improves grammar, and suggests clearer wording.',
      details:
        'Built a local voice assistant using Whisper transcription and a multi-provider LLM fallback chain across Gemini, Groq, OpenRouter, and Ollama. Conversations are summarized into compact daily memories in SQLite for later recall.',
      image:
        'https://images.unsplash.com/photo-1455390582262-044cdea277a8?auto=format&fit=crop&q=80&w=800&h=450',
      githubUrl: 'https://github.com/emon6000/English_Coach',
      liveUrl: '#',
    },
    {
      id: 11,
      title: 'Book-Style Portfolio',
      tech: 'HTML, CSS, JavaScript',
      description:
        'An interactive portfolio presented as a digital book with page-turning navigation.',
      details:
        'Created a lightweight, dependency-free portfolio book. Visitors can turn pages by clicking or tapping, using the arrow keys, or swiping on touch screens.',
      image:
        '/assets/projects/portfolio-book.webp',
      githubUrl: 'https://github.com/emon6000/book_opening_portfolio',
      liveUrl: '#',
    },
    {
      id: 13,
      title: 'CSE Result Portal',
      tech: 'PHP, MySQL, PDO',
      description:
        'A modular academic results portal for exploring course grades and student transcripts.',
      details:
        'Implemented public course and semester result browsing, student transcript lookup, and dynamic grade sheets that adapt to uploaded score columns. Role-based teacher and administrator areas support course assignments, grade uploads, publishing, and academic record management.',
      image:
        'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800&h=450',
      githubUrl: 'https://github.com/emon6000/ResultShowcase',
      liveUrl: '#',
    },
    {
      id: 12,
      title: 'AI Hackathon 2026 Portal',
      tech: 'React, TypeScript, Tailwind CSS, Motion, PostgreSQL',
      description:
        'An event portal for AI Hackathon 2026, covering public information, team registration, judging, and administration.',
      details:
        'I built the registration flow, team submissions, judge scoring, and organizer check-in for Comilla University’s AI Hackathon. The demo saves entries in the browser. A PostgreSQL database is set up locally for development.',
      image:
        '/assets/projects/hackathon-portal.webp',
      githubUrl: 'https://github.com/emon6000/CoU-AI-Hackathon',
      liveUrl: 'https://couaihackathon.vercel.app/',
    },
  ],
  competitiveProgramming: [
    {
      id: 1,
      platform: 'LeetCode',
      handle: 'abdullahemon6377',
      stats: 'Ongoing',
      focusTopics: 'Data Structures & Algorithms',
      link: 'https://leetcode.com/abdullahemon6377',
      color: '#ffa116', // Official LeetCode Orange
    },
    {
      id: 2,
      platform: 'Codeforces',
      handle: 'ABDEM0N6377',
      highestRank: 'Pupil',
      stats: 'Previously active',
      achievement: '500+ problems solved',
      link: 'https://codeforces.com/profile/ABDEM0N6377',
      color: '#1f8acb', // Official Codeforces Blue
    },
  ],
  archives: [
    {
      id: 'places',
      title: "PLACES I'VE VISITED",
      items: [
        {
          id: 1,
          frontTitle: 'Dhaka',
          image: '/assets/places/dhk.jpg',
          backSubtitle: 'The Capital',
          backDescription: 'A chaotic yet beautiful blend of history and hyper-growth.',
        },
        {
          id: 2,
          frontTitle: "Cox's Bazar",
          image: '/assets/places/coxs.png',
          backSubtitle: 'Longest Beach',
          backDescription: 'Endless ocean waves and golden sandy shores.',
        },
        {
          id: 3,
          frontTitle: 'Saint Martin',
          image: '/assets/places/saintmartin.png',
          backSubtitle: 'Coral Island',
          backDescription: 'Crystal clear blue waters and serene tropical vibes.',
        },
        {
          id: 4,
          frontTitle: 'Srimangal',
          image: '/assets/places/srimangal.png',
          backSubtitle: 'Tea Capital',
          backDescription: 'Rolling green hills covered in endless, tranquil tea estates.',
        },
        {
          id: 5,
          frontTitle: 'Bandarban',
          image: '/assets/places/bandarbhan.png',
          backSubtitle: 'Hill Tracts',
          backDescription: 'Majestic peaks, clouds, and rich indigenous culture.',
        },
        {
          id: 6,
          frontTitle: 'Chandranath Hill',
          image: '/assets/places/chandronath.png',
          backSubtitle: 'Sitakunda',
          backDescription: 'A thrilling hike leading to breathtaking coastal and mountain views.',
        },
        {
          id: 7,
          frontTitle: 'Kuakata',
          image: '/assets/places/kuakata.jpg',
          backSubtitle: 'Daughter of Sea',
          backDescription: 'A rare panoramic beach offering views of both the sunrise and sunset.',
        },
        {
          id: 8,
          frontTitle: 'Barishal',
          image: '/assets/places/barishal.jpg',
          backSubtitle: 'Riverine Beauty',
          backDescription: 'The Venice of the East, famous for its lush floating markets.',
        },
        {
          id: 9,
          frontTitle: 'Cumilla',
          image: '/assets/places/Cumilla.png',
          backSubtitle: 'Heritage',
          backDescription: 'Rich in history, ancient archaeological ruins, and cultural legacy.',
        },
        {
          id: 10,
          frontTitle: 'Chandpur',
          image: '/assets/places/chandpur.png',
          backSubtitle: 'City of Hilsa',
          backDescription: 'Where the mighty Padma and Meghna rivers converge.',
        },
        {
          id: 11,
          frontTitle: 'Noakhali',
          image: '/assets/places/noakhali.png',
          backSubtitle: 'Coastal Delta',
          backDescription: 'Expansive coastal landscapes and peaceful rural life.',
        },
        {
          id: 12,
          frontTitle: 'Guliakhali',
          image: '/assets/places/guliakhali.png',
          backSubtitle: 'Green Beach',
          backDescription:
            'A breathtaking coastal landscape where lush green grass uniquely blends into the ocean.',
        },
      ],
    },
    {
      id: 'games',
      title: "BEST GAMES I'VE PLAYED",
      displayStyle: 'compact', // This tells the View to use the smaller design
      items: [
        { id: 1, title: 'Minecraft', genre: 'Sandbox' },
        { id: 2, title: 'Clash of Clans', genre: 'Strategy' },
        { id: 3, title: 'GTA 5', genre: 'Open World' },
        { id: 4, title: 'Free Fire', genre: 'Battle Royale' },
        { id: 5, title: 'Chess.com', genre: 'Board/Strategy' },
        { id: 6, title: 'Hill Climb Racing', genre: 'Racing' },
        { id: 7, title: 'Subway Surfers', genre: 'Endless Runner' },
        { id: 8, title: 'Temple Run 2', genre: 'Endless Runner' },
        { id: 9, title: 'Dream League Soccer', genre: 'Sports' },
        { id: 10, title: 'eFootball', genre: 'Sports' },
      ],
    },
    {
      id: 'movies',
      title: 'FAVORITE MOVIES',
      displayStyle: 'compact', // This instantly applies the glowing neon badge design
      items: [
        { id: 1, title: 'Interstellar', genre: 'Sci-Fi • Drama' },
        { id: 2, title: 'Inception', genre: 'Sci-Fi • Thriller' },
        { id: 3, title: '3 Idiots', genre: 'Comedy • Drama' },
        { id: 4, title: 'Home', genre: 'Drama • Comedy' },
        { id: 5, title: 'Bangalore Days', genre: 'Romance • Drama' },
        { id: 6, title: 'The Shawshank Redemption', genre: 'Drama' },
        { id: 7, title: 'Meiyazhagan', genre: 'Drama' },
        { id: 8, title: 'Charlie', genre: 'Adventure • Drama • Romance' },
      ],
    },
    {
      id: 'sportsmen',
      title: 'FAVORITE SPORTSMEN',
      displayStyle: 'compact',
      items: [
        { id: 1, title: 'Cristiano Ronaldo', genre: 'Football' },
        { id: 2, title: 'Virat Kohli', genre: 'Cricket' },
        { id: 3, title: 'Lionel Messi', genre: 'Football' },
        { id: 4, title: 'Shakib Al Hasan', genre: 'Cricket' },
        { id: 5, title: 'Jude Bellingham', genre: 'Football' },
      ],
    },
    {
      id: 'actors',
      title: 'FAVORITE ACTORS',
      displayStyle: 'compact',
      items: [
        { id: 1, title: 'Dulquer Salmaan', genre: 'Charlie • Sita Ramam' },
        { id: 2, title: 'Fahadh Faasil', genre: 'Kumbalangi Nights • Aavesham' },
        { id: 3, title: 'Shah Rukh Khan', genre: 'Swades • Chak De! India' },
        { id: 4, title: 'Aamir Khan', genre: '3 Idiots • Dangal' },
        { id: 5, title: 'Tom Cruise', genre: 'Top Gun • Mission: Impossible' },
        { id: 6, title: 'Shane Nigam', genre: 'Kumbalangi Nights • RDX' },
        { id: 7, title: 'Deepika Padukone', genre: 'Piku • Padmaavat' },
        { id: 8, title: 'Dev', genre: 'Chander Pahar • Challenge' },
        { id: 9, title: 'Nivin Pauly', genre: 'Premam • Bangalore Days' },
      ],
    },
  ],
};
