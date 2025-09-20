import { getSampleLinks } from '../routes';
import { LogOut, Home, FileText, Settings, ChartBar, Calendar, Users, Ticket } from 'lucide-react';

interface HomePageProps {
  onLogout: () => void;
}

export function HomePage({ onLogout }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <nav className="bg-black/30 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center py-4 sm:h-16 gap-4 sm:gap-0">
            <div className="flex items-center gap-2 sm:gap-4">
              <img 
                src="/images/FullPassTicketLogo.webp" 
                alt="FullPass Logo" 
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
              />
              <h1 className="text-xl sm:text-2xl font-bold text-white">
                FullPass <span className="text-purple-400">Dashboard</span>
              </h1>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-red-600/80 hover:bg-red-700 text-white rounded-lg transition-all transform hover:scale-105 text-sm sm:text-base"
            >
              <LogOut size={18} className="sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Cerrar Sesión</span>
              <span className="sm:hidden">Salir</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-600 rounded-lg">
                <Ticket className="text-white" size={24} />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Eventos Activos</p>
                <p className="text-2xl font-bold text-white">24</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-600/20 to-teal-600/20 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:border-green-500/50 transition-all">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-600 rounded-lg">
                <Users className="text-white" size={24} />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Usuarios Registrados</p>
                <p className="text-2xl font-bold text-white">1,842</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-600/20 to-red-600/20 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:border-orange-500/50 transition-all">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-600 rounded-lg">
                <ChartBar className="text-white" size={24} />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Ventas del Mes</p>
                <p className="text-2xl font-bold text-white">$45,231</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-black/30 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-600 rounded-lg">
              <FileText className="text-white" size={20} />
            </div>
            <h2 className="text-xl font-bold text-white">Ejemplos de Tableau Embedding API</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {getSampleLinks()}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <button className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 sm:gap-3 p-3 sm:p-4 bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-lg rounded-xl border border-white/10 hover:border-purple-500/50 transition-all hover:scale-105">
            <Home className="text-purple-400" size={20} />
            <span className="text-white font-medium text-sm sm:text-base">Inicio</span>
          </button>

          <button className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 sm:gap-3 p-3 sm:p-4 bg-gradient-to-r from-green-600/20 to-teal-600/20 backdrop-blur-lg rounded-xl border border-white/10 hover:border-green-500/50 transition-all hover:scale-105">
            <Calendar className="text-green-400" size={20} />
            <span className="text-white font-medium text-sm sm:text-base">Calendario</span>
          </button>

          <button className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 sm:gap-3 p-3 sm:p-4 bg-gradient-to-r from-orange-600/20 to-red-600/20 backdrop-blur-lg rounded-xl border border-white/10 hover:border-orange-500/50 transition-all hover:scale-105">
            <ChartBar className="text-orange-400" size={20} />
            <span className="text-white font-medium text-sm sm:text-base">Reportes</span>
          </button>

          <button className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 sm:gap-3 p-3 sm:p-4 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 backdrop-blur-lg rounded-xl border border-white/10 hover:border-indigo-500/50 transition-all hover:scale-105">
            <Settings className="text-indigo-400" size={20} />
            <span className="text-white font-medium text-sm sm:text-base">Config</span>
          </button>
        </div>
      </div>
    </div>
  );
}