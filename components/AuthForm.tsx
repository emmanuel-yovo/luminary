import React, { useState } from 'react';
import { Button, Input, Card } from './UI';
import { User } from '../types';

interface AuthFormProps {
  onAuthSuccess: (user: User) => void;
}

export const AuthForm: React.FC<AuthFormProps> = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isOrganizer, setIsOrganizer] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulation d'un appel API
    setTimeout(() => {
      const mockUser: User = {
        id: Date.now().toString(),
        name: isLogin ? 'Jean Dupont' : name,
        email: email,
        role: isOrganizer ? 'organizer' : 'attendee',
        tickets: []
      };
      
      onAuthSuccess(mockUser);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Card className="max-w-md w-full p-8 space-y-8 shadow-2xl border-0">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">
            {isLogin ? 'Bon retour parmi nous' : 'Créer un compte'}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {isLogin ? 'Connectez-vous pour accéder à votre espace' : 'Rejoignez la communauté Luminary'}
          </p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${isLogin ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            onClick={() => setIsLogin(true)}
          >
            Se connecter
          </button>
          <button
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${!isLogin ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            onClick={() => setIsLogin(false)}
          >
            S'inscrire
          </button>
        </div>

        <div className="space-y-3">
          <Button variant="outline" className="w-full relative flex justify-center items-center gap-2 border-slate-200 hover:bg-slate-50 text-slate-700">
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continuer avec Google
          </Button>
          <Button variant="outline" className="w-full relative flex justify-center items-center gap-2 border-slate-200 hover:bg-slate-50 text-slate-700">
             <svg className="h-5 w-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.797 1.66-2.797 3.54v.437h4.064l-.532 3.667h-3.532v7.98H9.101z"></path></svg>
             Continuer avec Facebook
          </Button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-slate-500">Ou avec votre email</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <Input 
              label="Nom complet" 
              type="text" 
              required={!isLogin} 
              placeholder="Jean Dupont"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}
          
          <Input 
            label="Email" 
            type="email" 
            required 
            placeholder="vous@exemple.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input 
            label="Mot de passe" 
            type="password" 
            required 
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {!isLogin && (
             <div className="flex items-center">
                <input 
                  id="organizer-checkbox" 
                  type="checkbox" 
                  className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
                  checked={isOrganizer}
                  onChange={(e) => setIsOrganizer(e.target.checked)}
                />
                <label htmlFor="organizer-checkbox" className="ml-2 block text-sm text-gray-900">
                  Je souhaite organiser des événements
                </label>
             </div>
          )}

          <Button type="submit" className="w-full" isLoading={isLoading}>
            {isLogin ? 'Se connecter' : 'Créer mon compte'}
          </Button>
        </form>

        <div className="text-center text-sm">
           <span className="text-slate-500">
             {isLogin ? "Pas encore de compte ?" : "Vous avez déjà un compte ?"}
           </span>{' '}
           <button 
             onClick={() => setIsLogin(!isLogin)} 
             className="font-medium text-primary hover:text-indigo-500"
           >
             {isLogin ? "Inscrivez-vous" : "Connectez-vous"}
           </button>
        </div>
      </Card>
    </div>
  );
};