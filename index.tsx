
import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

const RootApp = () => {
  useEffect(() => {
    // Notificar al HTML que React ya cargó
    if ((window as any).hideTalkieLoader) {
      (window as any).hideTalkieLoader();
    }
  }, []);

  return (
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<RootApp />);
}
