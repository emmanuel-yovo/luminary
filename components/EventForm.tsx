import React, { useState } from 'react';
import { Button, Input } from './UI';
import { Category, Event, TicketType } from '../types';
import { generateEventDescription } from '../services/geminiService';

interface EventFormProps {
  onSubmit: (event: Omit<Event, 'id' | 'organizer' | 'tickets'> & { tickets: TicketType[] }) => void;
  onCancel: () => void;
}

export const EventForm: React.FC<EventFormProps> = ({ onSubmit, onCancel }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>(Category.CONFERENCE);
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [ticketPrice, setTicketPrice] = useState('0');

  const handleGenerateDescription = async () => {
    if (!title) return alert("Veuillez d'abord entrer un titre.");
    
    setIsGenerating(true);
    const generated = await generateEventDescription(title, category, `${location} - ${date}`);
    setDescription(generated);
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEvent = {
      title,
      category,
      date,
      location,
      description,
      image: `https://picsum.photos/800/600?random=${Math.floor(Math.random() * 1000)}`,
      tickets: [{
        id: Date.now().toString(),
        name: parseFloat(ticketPrice) === 0 ? 'Gratuit' : 'Standard',
        price: parseFloat(ticketPrice),
        quantity: 100,
        sold: 0
      }]
    };
    onSubmit(newEvent);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Créer un nouvel événement</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input 
            label="Titre de l'événement" 
            placeholder="Ex: Conférence Tech 2024" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            required 
          />
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Catégorie</label>
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-indigo-200 outline-none"
            >
              {Object.values(Category).map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input 
            label="Date et Heure" 
            type="datetime-local" 
            value={date} 
            onChange={(e) => setDate(e.target.value)} 
            required 
          />
          <Input 
            label="Lieu" 
            placeholder="Ex: Paris, En ligne..." 
            value={location} 
            onChange={(e) => setLocation(e.target.value)} 
            required 
          />
        </div>

        <div>
           <Input 
            label="Prix du billet standard (€)" 
            type="number" 
            min="0"
            value={ticketPrice} 
            onChange={(e) => setTicketPrice(e.target.value)} 
            required 
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-slate-700">Description</label>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={handleGenerateDescription} 
              isLoading={isGenerating}
              className="text-xs px-3 py-1"
            >
              ✨ Générer avec IA
            </Button>
          </div>
          <textarea 
            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-indigo-200 outline-none h-40 resize-none"
            placeholder="Décrivez votre événement ou laissez l'IA le faire pour vous..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div className="flex justify-end gap-4 pt-4 border-t border-slate-100">
          <Button type="button" variant="ghost" onClick={onCancel}>Annuler</Button>
          <Button type="submit">Publier l'événement</Button>
        </div>
      </form>
    </div>
  );
};