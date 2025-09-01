import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/toaster';
import { toast } from '@/components/ui/use-toast';
import { Home, TrendingUp, Users, Settings, Play, BarChart3, Send } from 'lucide-react';

const gameData = [
  {
    id: 1,
    name: 'FORTUNE TIGER',
    provider: 'PGsoft',
    percentage: 73,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop',
    status: 'active'
  },
  {
    id: 2,
    name: 'FORTUNE OX',
    provider: 'PGsoft',
    percentage: 83,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=200&fit=crop',
    status: 'active'
  },
  {
    id: 3,
    name: 'FORTUNE RABBIT',
    provider: 'PGsoft',
    percentage: 67,
    image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=300&h=200&fit=crop',
    status: 'active'
  },
  {
    id: 4,
    name: 'FORTUNE DRAGON',
    provider: 'PGsoft',
    percentage: 38,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop',
    status: 'warning'
  },
  {
    id: 5,
    name: 'FORTUNE MOUSE',
    provider: 'PGsoft',
    percentage: 59,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=200&fit=crop',
    status: 'active'
  },
  {
    id: 6,
    name: 'DRAGON HATCH',
    provider: 'PGsoft',
    percentage: 91,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop',
    status: 'hot'
  },
  {
    id: 7,
    name: 'GANESHA GOLD',
    provider: 'PGsoft',
    percentage: 76,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=200&fit=crop',
    status: 'active'
  },
  {
    id: 8,
    name: 'DOUBLE FORTUNE',
    provider: 'PGsoft',
    percentage: 82,
    image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=300&h=200&fit=crop',
    status: 'active'
  },
  {
    id: 9,
    name: 'DRAGON TIGER LUCK',
    provider: 'PGsoft',
    percentage: 45,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop',
    status: 'warning'
  },
  {
    id: 10,
    name: 'THE GREAT ICESCAPE',
    provider: 'PGsoft',
    percentage: 88,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=200&fit=crop',
    status: 'hot'
  }
];

const navigationItems = [
  { id: 'home', label: 'Inicial', icon: Home },
  { id: 'signals', label: 'RTP PP', icon: TrendingUp },
  { id: 'pg', label: 'RTP PG', icon: BarChart3 },
  { id: 'login', label: 'Login', icon: Users },
  { id: 'group', label: 'Grupo', icon: Settings }
];

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const getPercentageColor = (percentage) => {
    if (percentage >= 80) return 'from-green-400 to-green-600';
    if (percentage >= 60) return 'from-yellow-400 to-orange-500';
    return 'from-red-400 to-red-600';
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'hot':
        return 'bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse';
      case 'warning':
        return 'bg-yellow-500 text-black px-2 py-1 rounded-full text-xs font-bold';
      default:
        return 'bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold';
    }
  };

  const handleSignalGeneration = (gameName) => {
    toast({
      title: "🎯 Sinal Gerado!",
      description: `Sinal para ${gameName} foi gerado com sucesso!`,
      duration: 3000,
    });
  };

  const handleNavigation = (tabId) => {
    setActiveTab(tabId);
    if (tabId !== 'home') {
      toast({
        title: "🚧 Funcionalidade em Desenvolvimento",
        description: "Esta seção estará disponível em breve! Solicite na próxima conversa! 🚀",
        duration: 3000,
      });
    }
  };

  const handleTelegramClick = () => {
    // Substitua 'SEU_LINK_DO_BOT_TELEGRAM' pelo link real do seu bot
    window.open('https://t.me/SEU_LINK_DO_BOT_TELEGRAM', '_blank');
    toast({
      title: "🚀 Abrindo Telegram!",
      description: "Redirecionando para o nosso bot no Telegram...",
      duration: 3000,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Helmet>
        <title>POPLUA Sinais PG - Fortune Rabbit - POPLUA Plataforma Oficial</title>
        <meta name="description" content="POPLUA Sinais Fortune Rabbit PG Soft Game com minutos pagantes e estratégias de RTP de alto nível. Aproveite e ganhe agora!" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="POPLUA Sinais PG - Fortune Rabbit - POPLUA Plataforma Oficial – Bônus Exclusivos Para Jogadores" />
        <meta property="og:description" content="POPLUA Sinais Fortune Rabbit PG Soft Game com minutos pagantes e estratégias de RTP de alto nível. Aproveite e ganhe agora!" />
        <meta property="og:url" content="https://popluabr.com/poplua-sinais-pg-fortune-rabbit/" />
        <meta property="og:site_name" content="POPLUA Plataforma Oficial" />
        {/* Note: og:image and twitter:image are hardcoded relative/external paths in the provided HTML.
            If you wish to use them, they need to be valid URLs or handled through a proper asset pipeline.
            For now, these are omitted as they might not be directly available in this environment.
            <meta property="og:image" content="https://popluabr.com/assets/PG/POPLUA-PG-3.webp" />
            <meta property="og:image:secure_url" content="https://popluabr.com/assets/PG/POPLUA-PG-3.webp" />
            <meta property="og:image:alt" content="poplua sinais" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content="POPLUA Sinais PG - Fortune Rabbit - POPLUA Plataforma Oficial – Bônus Exclusivos Para Jogadores" />
            <meta name="twitter:description" content="POPLUA Sinais Fortune Rabbit PG Soft Game com minutos pagantes e estratégias de RTP de alto nível. Aproveite e ganhe agora!" />
            <meta name="twitter:image" content="https://popluabr.com/assets/PG/POPLUA-PG-3.webp" />
        */}
        <meta name="twitter:label1" content="Tempo para leitura" />
        <meta name="twitter:data1" content="Menos de um minuto" />
        <link rel="canonical" href="https://popluabr.com/poplua-sinais-pg-fortune-rabbit/" />
        <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large" />
      </Helmet>

      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-black/20 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Sinais Premium
                </h1>
                <p className="text-xs text-gray-400">Análises em Tempo Real</p>
              </div>
            </motion.div>
            
            <div className="flex items-center space-x-3">
              <Button 
                onClick={handleTelegramClick}
                className="signal-button text-white font-bold px-4 py-2 rounded-lg flex items-center"
              >
                <Send className="w-4 h-4 mr-2" />
                TELEGRAM
              </Button>
              <Button 
                onClick={() => handleSignalGeneration('Geral')}
                className="signal-button text-white font-bold px-6 py-2 rounded-lg"
              >
                <Play className="w-4 h-4 mr-2" />
                GERAR SINAL
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-black/10 backdrop-blur-lg border-b border-white/5"
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-center space-x-2">
            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <Button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`nav-button ${activeTab === item.id ? 'active' : ''} px-4 py-2 rounded-lg text-sm font-medium`}
                  variant="ghost"
                >
                  <IconComponent className="w-4 h-4 mr-2" />
                  {item.label}
                </Button>
              );
            })}
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Sinais de Alta Precisão
            </h2>
            <p className="text-gray-300">Análises baseadas em algoritmos avançados e dados em tempo real</p>
          </div>

          {/* Games Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {gameData.map((game, index) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="game-card rounded-xl p-4 relative overflow-hidden"
              >
                {/* Status Badge */}
                <div className="absolute top-3 right-3 z-10">
                  <span className={getStatusBadge(game.status)}>
                    {game.status === 'hot' ? 'HOT' : game.status === 'warning' ? 'BAIXO' : 'ATIVO'}
                  </span>
                </div>

                {/* Game Image */}
                <div className="relative mb-4 rounded-lg overflow-hidden">
                  <img 
                    src={game.image} 
                    alt={game.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                {/* Game Info */}
                <div className="space-y-3">
                  <div>
                    <h3 className="font-bold text-white text-sm">{game.name}</h3>
                    <p className="text-xs text-gray-400">{game.provider}</p>
                  </div>

                  {/* Percentage Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-300">RTP</span>
                      <span className="text-sm font-bold text-white">{game.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${game.percentage}%` }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        className={`h-2 rounded-full bg-gradient-to-r ${getPercentageColor(game.percentage)}`}
                      />
                    </div>
                  </div>

                  {/* Signal Button */}
                  <Button
                    onClick={() => handleSignalGeneration(game.name)}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-2 rounded-lg transition-all duration-300 transform hover:scale-105"
                    size="sm"
                  >
                    <Play className="w-3 h-3 mr-1" />
                    SINAL
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="bg-gradient-to-r from-green-500/20 to-green-600/20 backdrop-blur-lg rounded-xl p-6 border border-green-500/30">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">94%</div>
                <div className="text-sm text-gray-300">Taxa de Acerto</div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-blue-500/20 to-blue-600/20 backdrop-blur-lg rounded-xl p-6 border border-blue-500/30">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">1.2K+</div>
                <div className="text-sm text-gray-300">Usuários Ativos</div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-purple-500/20 to-purple-600/20 backdrop-blur-lg rounded-xl p-6 border border-purple-500/30">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">24/7</div>
                <div className="text-sm text-gray-300">Suporte Online</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>

      <Toaster />
    </div>
  );
}

export default App;