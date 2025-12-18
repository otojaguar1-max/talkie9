
import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

const RootApp = () => {
  useEffect(() => {
    // Notificar al HTML que React ya cargó correctamente
    if ((window as any).hideTalkieLoader) {
      (window as any).hideTalkieLoader();
    }
  }, []);

  return <App />;
};

const rootElement = document.getElementById('root');
if (rootElement) {
  try {
    const root = ReactDOM.createRoot(rootElement);
    root.render(<RootApp />);
    
    // Segundo intento de seguridad por si el useEffect falla
    setTimeout(() => {
      if ((window as any).hideTalkieLoader) (window as any).hideTalkieLoader();
    }, 2000);
  } catch (err) {
    console.error("Error crítico de arranque:", err);
    if ((window as any).hideTalkieLoader) (window as any).hideTalkieLoader();
  }
}
