import { useState, useEffect, useRef } from 'react';
import { Shield, PlayCircle, CreditCard, Ban, Terminal, RefreshCw, Trash2, Clock, Download, GitCommit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE = 'http://localhost:8080/api/subscription';

function App() {
  const [subscription, setSubscription] = useState({ currentState: 'Cargando...', logs: [], stateHistory: [], latestInvoiceBase64: null });
  const [loading, setLoading] = useState(true);
  const [actionInProgress, setActionInProgress] = useState(null);
  const terminalRef = useRef(null);
  const historyRef = useRef(null);

  const fetchState = async () => {
    try {
      const res = await fetch(`${API_BASE}/state`);
      const data = await res.json();
      setSubscription(data);
      setLoading(false);
    } catch (err) {
      console.error("Failed to connect to backend", err);
      setSubscription({ currentState: 'Offline', logs: ['[ERROR] No se puede conectar al backend en Java. ¿Está corriendo Spring Boot?'], stateHistory: [] });
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchState();
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [subscription.logs]);
  
  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [subscription.stateHistory]);

  const triggerAction = async (endpoint) => {
    setLoading(true);
    setActionInProgress(endpoint);
    try {
      const res = await fetch(`${API_BASE}/${endpoint}`, { method: 'POST' });
      const data = await res.json();
      setSubscription(data);
    } catch (err) {
      console.error(`Action ${endpoint} failed`, err);
    }
    setLoading(false);
    setActionInProgress(null);
  };

  const downloadPDF = () => {
    if (!subscription.latestInvoiceBase64) return;
    const linkSource = `data:application/pdf;base64,${subscription.latestInvoiceBase64}`;
    const downloadLink = document.createElement("a");
    downloadLink.href = linkSource;
    downloadLink.download = `Factura_Suscripcion_${subscription.currentState}.pdf`;
    downloadLink.click();
  };

  const getStateColor = (state) => {
    switch (state) {
      case 'Familiar': return 'from-fuchsia-500 to-purple-600 shadow-purple-500/50 text-fuchsia-50 ring-purple-400/50';
      case 'Premium': return 'from-amber-400 to-orange-500 shadow-orange-500/50 text-amber-50 ring-amber-400/50';
      case 'Prueba': return 'from-emerald-400 to-teal-500 shadow-emerald-500/50 text-emerald-50 ring-emerald-400/50';
      case 'Gratis': return 'from-slate-400 to-slate-600 shadow-slate-500/50 text-slate-50 ring-slate-400/50';
      case 'Suspendido': return 'from-rose-500 to-red-600 shadow-red-500/50 text-rose-50 ring-rose-500/50';
      default: return 'from-slate-700 to-slate-800 shadow-slate-900/50 text-slate-300 ring-slate-700/50';
    }
  };

  const isAdPlaying = loading && actionInProgress === 'access' && subscription.currentState === 'Gratis';

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans p-8 flex flex-col items-center relative overflow-hidden">
      
      {/* Background glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Ad Overlay Modal */}
      <AnimatePresence>
        {isAdPlaying && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-slate-900 border border-slate-700 p-8 rounded-2xl shadow-2xl flex flex-col items-center max-w-md w-full text-center"
            >
              <Clock className="w-16 h-16 text-amber-400 animate-pulse mb-6" />
              <h2 className="text-2xl font-bold text-white mb-2">Pausa Publicitaria</h2>
              <p className="text-slate-400 mb-8">El backend de Java está procesando un bloqueo temporal simulando un anuncio de 5 segundos...</p>
              
              <div className="w-full bg-slate-800 rounded-full h-2 mb-2 overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5, ease: "linear" }}
                  className="bg-amber-400 h-2 rounded-full"
                ></motion.div>
              </div>
              <p className="text-xs text-amber-500 font-mono tracking-widest uppercase">Por favor espera</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full text-center mb-10 z-10"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 drop-shadow-sm pb-2">
          Sistema de Suscripciones SaaS
        </h1>
      </motion.div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-3 gap-8 z-10">
        
        {/* Column 1: Status & Timeline */}
        <div className="flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-8 shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-70 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-medium text-slate-300 flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-400" /> Estado actual
              </h2>
              {loading && !isAdPlaying && <RefreshCw className="w-5 h-5 text-indigo-500 animate-spin" />}
            </div>
            
            <motion.div 
              key={subscription.currentState}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`p-6 rounded-2xl bg-gradient-to-br shadow-xl ring-1 ${getStateColor(subscription.currentState)}`}
            >
              <h3 className="text-4xl font-black tracking-tight drop-shadow-md text-center">{subscription.currentState}</h3>
            </motion.div>
          </motion.div>

          {/* Timeline Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-8 shadow-2xl flex-grow flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-medium text-slate-300 flex items-center gap-2">
                <GitCommit className="w-5 h-5 text-indigo-400" /> Historial
              </h2>
              <button onClick={() => triggerAction('clear-history')} className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-300 transition-colors border border-transparent hover:border-slate-700" title="Limpiar Historial">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div ref={historyRef} className="flex-grow overflow-y-auto max-h-[300px] terminal-scroll pr-4">
              <div className="relative border-l-2 border-slate-700/50 ml-3 mt-2">
                {subscription.stateHistory && subscription.stateHistory.map((state, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-6 ml-6 relative"
                  >
                    <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-800 border-2 border-indigo-500 z-10 shadow-[0_0_8px_rgba(99,102,241,0.6)]"></div>
                    <p className="text-sm text-slate-400 mb-1">Paso {index + 1}</p>
                    <div className={`inline-block px-3 py-1 rounded-lg text-sm font-semibold bg-gradient-to-br ${getStateColor(state)}`}>
                      {state}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Column 2: Actions Panel */}
        <div className="flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-8 shadow-2xl"
          >
            <h2 className="text-lg font-medium text-slate-300 mb-6 border-b border-slate-800/60 pb-4">
              Acciones de Contexto
            </h2>
            
            <div className="flex flex-col gap-4">
              <motion.button 
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => triggerAction('access')}
                disabled={loading || subscription.currentState === 'Offline'}
                className="flex items-center justify-start gap-3 bg-slate-800/80 hover:bg-indigo-900/40 text-slate-100 p-4 rounded-2xl transition-all border border-slate-700 hover:border-indigo-500/50 disabled:opacity-50 shadow-lg"
              >
                <PlayCircle className="w-6 h-6 text-blue-400" />
                <div className="text-left">
                  <p className="font-semibold text-lg leading-tight">Acceder al contenido</p>
                  <p className="text-xs text-slate-400 mt-1">Llama a accessContent()</p>
                </div>
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => triggerAction('pay')}
                disabled={loading || subscription.currentState === 'Offline'}
                className="flex items-center justify-start gap-3 bg-slate-800/80 hover:bg-emerald-900/40 text-slate-100 p-4 rounded-2xl transition-all border border-slate-700 hover:border-emerald-500/50 disabled:opacity-50 shadow-lg"
              >
                <CreditCard className="w-6 h-6 text-emerald-400" />
                <div className="text-left">
                  <p className="font-semibold text-lg leading-tight">Pagar Suscripción</p>
                  <p className="text-xs text-slate-400 mt-1">Llama a pay() y avanza de estado</p>
                </div>
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => triggerAction('cancel')}
                disabled={loading || subscription.currentState === 'Offline'}
                className="flex items-center justify-start gap-3 bg-slate-800/80 hover:bg-slate-700 text-slate-200 p-4 rounded-2xl transition-all border border-slate-700 hover:border-slate-500 disabled:opacity-50 shadow-lg"
              >
                <Ban className="w-6 h-6 text-slate-400" />
                <div className="text-left">
                  <p className="font-semibold text-lg leading-tight">Cancelar Plan</p>
                  <p className="text-xs text-slate-400 mt-1">Llama a cancel() y retrocede de estado</p>
                </div>
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => triggerAction('suspend')}
                disabled={loading || subscription.currentState === 'Offline'}
                className="flex items-center justify-start gap-3 bg-rose-950/30 hover:bg-rose-900/40 text-rose-200 p-4 rounded-2xl transition-all border border-rose-900/50 hover:border-rose-500/50 disabled:opacity-50 shadow-lg mt-4"
              >
                <RefreshCw className="w-6 h-6 text-rose-400" />
                <div className="text-left">
                  <p className="font-semibold text-lg leading-tight">Simular Suspensión</p>
                  <p className="text-xs text-slate-400 mt-1">Fuerza el estado a Suspendido</p>
                </div>
              </motion.button>
            </div>
          </motion.div>

          <AnimatePresence>
            {subscription.latestInvoiceBase64 && (
              <motion.div 
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="bg-emerald-950/40 backdrop-blur-xl border border-emerald-800/50 rounded-3xl p-6 shadow-2xl flex flex-col items-center justify-center text-center gap-3"
              >
                <h3 className="text-emerald-300 font-medium">¡Nueva Factura Generada!</h3>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={downloadPDF}
                  className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-full font-bold shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-colors w-full justify-center"
                >
                  <Download className="w-5 h-5" /> Descargar PDF
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Column 3: Terminal */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#0a0f1c] border border-slate-800/80 rounded-3xl shadow-2xl flex flex-col overflow-hidden h-[600px] lg:h-auto"
        >
          <div className="bg-[#0f172a] px-5 py-4 flex items-center justify-between border-b border-slate-800/80">
            <div className="flex items-center gap-3 text-slate-400">
              <Terminal className="w-5 h-5" />
              <span className="font-mono text-xs tracking-[0.2em] font-semibold uppercase">Logs del Servidor</span>
            </div>
            <div className="flex gap-4 items-center">
              <button onClick={() => triggerAction('clear-logs')} className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-slate-300 transition-colors" title="Limpiar Logs">
                <Trash2 className="w-4 h-4" />
              </button>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80 shadow-[0_0_8px_rgba(244,63,94,0.6)]"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80 shadow-[0_0_8px_rgba(245,158,11,0.6)]"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div>
              </div>
            </div>
          </div>
          
          <div ref={terminalRef} className="p-6 overflow-y-auto font-mono text-sm leading-relaxed terminal-scroll flex-grow scroll-smooth">
            {subscription.logs.length === 0 ? (
              <div className="text-slate-600 italic flex items-center justify-center h-full">Esperando eventos del servidor...</div>
            ) : (
              <AnimatePresence initial={false}>
                {subscription.logs.map((log, index) => {
                  let colorClass = "text-slate-300";
                  if (log.includes("[ERROR]") || log.includes("denegado")) colorClass = "text-rose-400";
                  else if (log.includes("[ANUNCIO]")) colorClass = "text-amber-300";
                  else if (log.includes("Transición") || log.includes("Cambiando") || log.includes("Actualizando") || log.includes("Mejorando")) colorClass = "text-indigo-300 font-semibold";
                  else if (log.includes("concedido") || log.includes("exitosamente")) colorClass = "text-emerald-400";
                  else if (log.includes("SIMULANDO")) colorClass = "text-fuchsia-400 font-bold";
                  
                  return (
                    <motion.div 
                      key={`${index}-${log}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`mb-3 flex items-start ${colorClass}`}
                    >
                      <span className="text-slate-600 mr-3 select-none">{'>'}</span> 
                      <span>{log}</span>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            )}
            
            {loading && !isAdPlaying && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="flex gap-2 items-center text-slate-500 mt-4"
              >
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </motion.div>
            )}
          </div>
        </motion.div>

      </div>
    </div>
  );
}

export default App;
