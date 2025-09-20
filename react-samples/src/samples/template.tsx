import { useNavigate } from 'react-router';
import { ArrowLeft, Home, FileText } from 'lucide-react';

type TemplateProps = {
  title: string;
  element: JSX.Element;
};

export default function Template({ title, element }: TemplateProps) {
  const navigate = useNavigate();
  
  const handleBack = () => {
    navigate('/');
  };

  const handleHome = () => {
    navigate('/');
  };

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
              <h1 className="text-lg sm:text-xl font-bold text-white">
                FullPass <span className="text-purple-400 hidden sm:inline">Dashboard</span>
              </h1>
            </div>
            <div className="flex gap-2 sm:gap-3">
              <button
                onClick={handleBack}
                className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 rounded-lg transition-all transform hover:scale-105 border border-purple-600/30 text-sm sm:text-base"
              >
                <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">Volver al Dashboard</span>
                <span className="sm:hidden">Volver</span>
              </button>
              <button
                onClick={handleHome}
                className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 rounded-lg transition-all transform hover:scale-105 border border-blue-600/30 text-sm sm:text-base"
              >
                <Home size={18} className="sm:w-5 sm:h-5" />
                Inicio
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-black/30 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg">
              <FileText className="text-white" size={24} />
            </div>
            <h2 className="text-2xl font-bold text-white">{title}</h2>
          </div>
          <div className="border-t border-white/10 pt-4">
            <p className="text-gray-400 text-sm mb-4">
              Ejemplo interactivo de Tableau Embedding API
            </p>
          </div>
        </div>

        <div className="bg-black/30 backdrop-blur-xl rounded-2xl border border-white/10 p-3 sm:p-6 overflow-auto">
          <div className="container mx-auto bg-white/5 rounded-xl p-2 sm:p-4">
            {element}
          </div>
        </div>
      </div>
    </div>
  );
}
