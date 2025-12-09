
import React, { useState, useEffect } from 'react';
import { User, Event, ViewState, Category, Article } from './types';
import { Button, Badge, Card, Input } from './components/UI';
import { EventForm } from './components/EventForm';
import { NewsFeed } from './components/NewsFeed';
import { AuthForm } from './components/AuthForm';

// --- Icons ---
const Icons = {
  Home: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>,
  Explore: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>,
  Create: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>,
  News: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>,
  User: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>,
};

// --- Mock Data ---
const INITIAL_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Future Tech Summit 2025',
    description: 'Une exploration approfondie des technologies de demain avec des experts mondiaux.',
    date: '2025-06-15T09:00',
    location: 'Paris, Station F',
    image: 'https://picsum.photos/800/600?random=1',
    category: Category.CONFERENCE,
    organizer: 'TechWorld',
    isFeatured: true,
    tickets: [{ id: 't1', name: 'Standard', price: 50, quantity: 500, sold: 120 }]
  },
  {
    id: '2',
    title: 'Festival de Jazz Nocturne',
    description: 'Une nuit magique sous les étoiles avec les meilleurs artistes de jazz contemporain.',
    date: '2025-07-20T20:00',
    location: 'Lyon, Théâtre Antique',
    image: 'https://picsum.photos/800/600?random=2',
    category: Category.CONCERT,
    organizer: 'Lyon Events',
    tickets: [{ id: 't2', name: 'VIP', price: 120, quantity: 50, sold: 45 }]
  },
  {
    id: '3',
    title: 'Atelier Cuisine Végétale',
    description: 'Apprenez à cuisiner des plats délicieux et sains sans produits animaux.',
    date: '2025-05-10T14:00',
    location: 'Bordeaux, L\'Atelier',
    image: 'https://picsum.photos/800/600?random=3',
    category: Category.ATELIER,
    organizer: 'GreenChef',
    tickets: [{ id: 't3', name: 'Participant', price: 30, quantity: 15, sold: 2 }]
  }
];

const INITIAL_NEWS: Article[] = [
  {
    id: '1',
    title: 'Les 5 tendances événementielles à suivre',
    excerpt: 'Découvrez comment la technologie transforme l\'expérience des participants...',
    content: 'Full content here...',
    category: 'Conseils',
    imageUrl: 'https://picsum.photos/600/400?random=10',
    date: '12 Oct 2024',
    author: 'Sophie Martin'
  }
];

// --- Main App Component ---
export default function App() {
  const [view, setView] = useState<ViewState>('HOME');
  const [user, setUser] = useState<User | null>(null); // Mock auth
  const [events, setEvents] = useState<Event[]>(INITIAL_EVENTS);
  const [news, setNews] = useState<Article[]>(INITIAL_NEWS);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // --- Handlers ---

  const handleCreateEvent = (eventData: Omit<Event, 'id' | 'organizer' | 'tickets'> & { tickets: any[] }) => {
    const newEvent: Event = {
      ...eventData,
      id: Date.now().toString(),
      organizer: user?.name || 'Anonyme',
    };
    setEvents([newEvent, ...events]);
    setView('EXPLORE');
  };

  const handleBuyTicket = (event: Event) => {
    if (!user) {
      setView('AUTH');
      return;
    }
    alert(`Billet réservé pour ${event.title} ! Un QR code a été envoyé à ${user.email}.`);
  };

  const handleAuthSuccess = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    // Rediriger vers l'accueil ou la page précédente si on était malin
    // Si l'utilisateur est un organisateur, on peut le rediriger vers son profil ou la création
    if (authenticatedUser.role === 'organizer' && view === 'AUTH') {
        setView('HOME');
    } else {
        setView('HOME');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setView('HOME');
  };
  
  const handleCreateEventClick = () => {
    if (user) {
      setView('CREATE');
    } else {
      setView('AUTH');
    }
  };

  // --- Filtered Events ---
  const filteredEvents = events.filter(ev => {
    const matchesSearch = ev.title.toLowerCase().includes(searchQuery.toLowerCase()) || ev.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || ev.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // --- Render Sections ---

  const renderHome = () => (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 md:p-16 text-center md:text-left shadow-2xl mt-4 md:mt-0">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
            Vivez des moments <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-indigo-200">inoubliables</span>
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 mb-8 font-light">
            Découvrez, créez et partagez des événements uniques. De la billetterie à l'expérience sur place, nous gérons tout.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => setView('EXPLORE')} variant="outline" className="border-white text-white hover:bg-white/20 hover:text-white">
              Découvrir les événements
            </Button>
            <Button onClick={handleCreateEventClick} variant="outline" className="border-white text-white hover:bg-white/20 hover:text-white">
              Créer un événement
            </Button>
          </div>
        </div>
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* Featured Categories */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-slate-800">Parcourir par catégorie</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {Object.values(Category).slice(0, 6).map((cat) => (
            <button 
              key={cat}
              onClick={() => { setSelectedCategory(cat); setView('EXPLORE'); }}
              className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md hover:border-primary/30 transition-all text-center group"
            >
              <span className="block text-2xl mb-2 group-hover:scale-110 transition-transform">
                {cat === 'Concert' ? '🎵' : cat === 'Conférence' ? '🎤' : cat === 'Sport' ? '⚽' : '✨'}
              </span>
              <span className="font-medium text-slate-600 group-hover:text-primary">{cat}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Events */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold text-slate-800">À la une cette semaine</h2>
          <button onClick={() => setView('EXPLORE')} className="text-primary hover:text-indigo-700 font-medium text-sm">Voir tout</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.filter(e => e.isFeatured).map(event => renderEventCard(event))}
        </div>
      </section>
    </div>
  );

  const renderExplore = () => (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl shadow-sm">
        <div className="relative w-full md:w-96">
          <Input 
            placeholder="Rechercher un événement, une ville..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
          <svg className="w-5 h-5 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto hide-scrollbar pb-1 md:pb-0">
          <button 
            onClick={() => setSelectedCategory('All')} 
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === 'All' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            Tout
          </button>
          {Object.values(Category).map(cat => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)} 
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === cat ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.length > 0 ? (
          filteredEvents.map(event => renderEventCard(event))
        ) : (
          <div className="col-span-full py-20 text-center text-slate-500">
            <p className="text-xl">Aucun événement trouvé 🕵️‍♀️</p>
            <p className="text-sm mt-2">Essayez de modifier vos filtres.</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderEventDetail = () => {
    if (!selectedEvent) return null;
    const minPrice = Math.min(...selectedEvent.tickets.map(t => t.price));

    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
        <Button onClick={() => setView('EXPLORE')} variant="ghost" className="mb-4 pl-0 hover:bg-transparent hover:text-primary">
          ← Retour aux événements
        </Button>
        
        <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl">
          <img src={selectedEvent.image} alt={selectedEvent.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
            <div className="text-white">
              <Badge color="bg-primary text-white mb-2">{selectedEvent.category}</Badge>
              <h1 className="text-4xl font-bold mb-2">{selectedEvent.title}</h1>
              <div className="flex items-center gap-4 text-slate-200">
                <span className="flex items-center gap-1"><Icons.Explore /> {selectedEvent.location}</span>
                <span>•</span>
                <span>{new Date(selectedEvent.date).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute:'2-digit' })}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-8">
              <h3 className="text-xl font-bold mb-4">À propos</h3>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">{selectedEvent.description}</p>
            </Card>
            
            <Card className="p-8">
              <h3 className="text-xl font-bold mb-4">Organisé par</h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center text-xl">🏢</div>
                <div>
                  <p className="font-bold">{selectedEvent.organizer}</p>
                  <p className="text-sm text-slate-500">Membre vérifié</p>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 sticky top-24">
              <h3 className="text-lg font-bold mb-4 text-center">Réserver ma place</h3>
              <div className="mb-6 text-center">
                <span className="text-3xl font-bold text-primary">{minPrice === 0 ? 'Gratuit' : `${minPrice} €`}</span>
                {minPrice > 0 && <span className="text-sm text-slate-500"> / personne</span>}
              </div>
              <div className="space-y-3">
                {selectedEvent.tickets.map(ticket => (
                  <div key={ticket.id} className="flex justify-between items-center p-3 border rounded-lg hover:border-indigo-200 transition-colors cursor-pointer">
                    <div>
                      <p className="font-medium">{ticket.name}</p>
                      <p className="text-xs text-slate-500">{ticket.quantity - ticket.sold} restants</p>
                    </div>
                    <span className="font-bold">{ticket.price === 0 ? 'Gratuit' : `${ticket.price}€`}</span>
                  </div>
                ))}
              </div>
              <Button onClick={() => handleBuyTicket(selectedEvent)} className="w-full mt-6 py-3 text-lg shadow-xl shadow-indigo-500/20">
                Obtenir un billet
              </Button>
              <p className="text-xs text-center text-slate-400 mt-4">Paiement sécurisé via Stripe (Simulé)</p>
            </Card>
          </div>
        </div>
      </div>
    );
  };

  const renderEventCard = (event: Event) => (
    <Card key={event.id} className="group flex flex-col h-full cursor-pointer">
      <div className="relative h-48 overflow-hidden" onClick={() => { setSelectedEvent(event); setView('EVENT_DETAIL'); }}>
        <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold shadow-sm">
          {new Date(event.date).getDate()} {new Date(event.date).toLocaleString('default', { month: 'short' })}
        </div>
        <div className="absolute bottom-4 left-4">
          <Badge color="bg-black/50 text-white backdrop-blur-md border border-white/10">{event.category}</Badge>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight group-hover:text-primary transition-colors" onClick={() => { setSelectedEvent(event); setView('EVENT_DETAIL'); }}>
          {event.title}
        </h3>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">{event.description}</p>
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-50">
          <span className="text-sm text-slate-600 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            {event.location.split(',')[0]}
          </span>
          <span className="font-bold text-primary">
            {Math.min(...event.tickets.map(t => t.price)) === 0 ? 'Gratuit' : `dès ${Math.min(...event.tickets.map(t => t.price))}€`}
          </span>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-0">
      {/* Mobile Header */}
      <div className="md:hidden sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 h-14 flex items-center justify-between">
        <span 
          className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary" 
          style={{ fontFamily: '"Lucida Calligraphy", "Brush Script MT", cursive' }}
          onClick={() => setView('HOME')}
        >
          To Vidé
        </span>
        <div className="flex items-center">
            {user ? (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center text-xs font-bold cursor-pointer" onClick={() => setView('PROFILE')}>
                  {user.name.charAt(0)}
                </div>
            ) : (
                <button onClick={() => setView('AUTH')} className="text-primary text-sm font-medium">
                    Connexion
                </button>
            )}
        </div>
      </div>

      {/* Navigation Desktop */}
      <nav className="hidden md:block sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <span 
                className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary cursor-pointer" 
                style={{ fontFamily: '"Lucida Calligraphy", "Brush Script MT", cursive' }}
                onClick={() => setView('HOME')}
              >
                To Vidé
              </span>
              <div className="flex space-x-1">
                <Button variant="ghost" onClick={() => setView('HOME')} className={view === 'HOME' ? 'text-primary bg-indigo-50' : ''}>Accueil</Button>
                <Button variant="ghost" onClick={() => setView('EXPLORE')} className={view === 'EXPLORE' ? 'text-primary bg-indigo-50' : ''}>Explorer</Button>
                <Button variant="ghost" onClick={() => setView('NEWS')} className={view === 'NEWS' ? 'text-primary bg-indigo-50' : ''}>Actualités</Button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button onClick={handleCreateEventClick} variant="primary" className="shadow-lg shadow-indigo-500/30">
                + Créer un événement
              </Button>
              {user ? (
                 <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('PROFILE')}>
                   <div className="text-right hidden lg:block">
                     <p className="text-sm font-bold text-slate-900">{user.name}</p>
                     <p className="text-xs text-slate-500">{user.role === 'organizer' ? 'Organisateur' : 'Membre'}</p>
                   </div>
                   <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center font-bold">
                     {user.name.charAt(0)}
                   </div>
                 </div>
              ) : (
                <Button variant="ghost" onClick={() => setView('AUTH')}>Connexion</Button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'HOME' && renderHome()}
        {view === 'EXPLORE' && renderExplore()}
        {view === 'EVENT_DETAIL' && renderEventDetail()}
        {view === 'AUTH' && <AuthForm onAuthSuccess={handleAuthSuccess} />}
        
        {view === 'CREATE' && (
          user ? (
            <EventForm 
              onSubmit={handleCreateEvent} 
              onCancel={() => setView('HOME')} 
            />
          ) : (
             // Fallback au cas où, mais normalement géré par handleCreateEventClick
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold mb-4">Connectez-vous pour créer un événement</h2>
              <Button onClick={() => setView('AUTH')}>Se connecter</Button>
            </div>
          )
        )}

        {view === 'NEWS' && (
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Dernières Actualités</h2>
            <NewsFeed 
              articles={news} 
              onAddArticle={(art) => setNews([art, ...news])} 
              isAdmin={!!user && user.role === 'organizer'} 
            />
          </div>
        )}

        {view === 'PROFILE' && user && (
           <div className="max-w-4xl mx-auto">
             <div className="bg-white p-8 rounded-2xl shadow-sm mb-8 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center text-3xl">👤</div>
                  <div>
                    <h2 className="text-2xl font-bold">{user.name}</h2>
                    <p className="text-slate-500">{user.email}</p>
                  </div>
                </div>
                <Button variant="outline" onClick={handleLogout} className="border-red-200 text-red-500 hover:bg-red-50 hover:border-red-300">
                  Déconnexion
                </Button>
             </div>
             
             <h3 className="text-xl font-bold mb-4">Mes billets</h3>
             {user.tickets.length === 0 ? (
               <div className="text-center py-10 bg-white rounded-xl border border-dashed border-slate-300">
                 <p className="text-slate-400">Aucun billet réservé pour le moment.</p>
                 <Button variant="ghost" onClick={() => setView('EXPLORE')} className="mt-2 text-primary">Découvrir des événements</Button>
               </div>
             ) : (
               <p>Liste des billets ici...</p>
             )}
             
             {user.role === 'organizer' && (
               <div className="mt-12">
                 <h3 className="text-xl font-bold mb-4">Tableau de bord Organisateur</h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="p-6 text-center">
                       <p className="text-sm text-slate-500">Événements créés</p>
                       <p className="text-3xl font-bold text-slate-900 mt-1">3</p>
                    </Card>
                    <Card className="p-6 text-center">
                       <p className="text-sm text-slate-500">Billets vendus</p>
                       <p className="text-3xl font-bold text-primary mt-1">1,240</p>
                    </Card>
                    <Card className="p-6 text-center bg-indigo-50 border-indigo-100 cursor-pointer hover:bg-indigo-100" onClick={() => alert("Ouverture du scanner QR Code...")}>
                       <div className="mx-auto w-10 h-10 mb-2 bg-indigo-200 rounded-full flex items-center justify-center text-indigo-700">📷</div>
                       <p className="font-bold text-indigo-900">Scanner Billet</p>
                    </Card>
                 </div>
               </div>
             )}
           </div>
        )}
      </main>

      {/* Mobile Tab Bar */}
      <div className="md:hidden fixed bottom-0 w-full bg-white border-t border-slate-200 flex justify-between items-end z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] pb-safe">
        <button onClick={() => setView('HOME')} className={`flex-1 flex flex-col items-center justify-center py-3 gap-1 transition-colors ${view === 'HOME' ? 'text-primary' : 'text-slate-400'}`}>
          <Icons.Home />
          <span className="text-[10px] font-medium">Accueil</span>
        </button>
        <button onClick={() => setView('EXPLORE')} className={`flex-1 flex flex-col items-center justify-center py-3 gap-1 transition-colors ${view === 'EXPLORE' ? 'text-primary' : 'text-slate-400'}`}>
          <Icons.Explore />
          <span className="text-[10px] font-medium">Explorer</span>
        </button>
        
        <div className="relative -top-5 flex-1 flex justify-center">
          <button 
            onClick={handleCreateEventClick} 
            className="w-14 h-14 bg-gradient-to-r from-primary to-secondary text-white rounded-full shadow-lg shadow-indigo-500/40 flex items-center justify-center transform transition-transform active:scale-95"
          >
            <Icons.Create />
          </button>
        </div>

        <button onClick={() => setView('NEWS')} className={`flex-1 flex flex-col items-center justify-center py-3 gap-1 transition-colors ${view === 'NEWS' ? 'text-primary' : 'text-slate-400'}`}>
          <Icons.News />
          <span className="text-[10px] font-medium">Infos</span>
        </button>
        <button onClick={() => user ? setView('PROFILE') : setView('AUTH')} className={`flex-1 flex flex-col items-center justify-center py-3 gap-1 transition-colors ${view === 'PROFILE' ? 'text-primary' : 'text-slate-400'}`}>
          <Icons.User />
          <span className="text-[10px] font-medium">Menu</span>
        </button>
      </div>
    </div>
  );
}
