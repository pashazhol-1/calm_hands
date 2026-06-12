import { ErrorBoundary } from './components/ErrorBoundary';
import { useAppContext } from './hooks/useAppContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { History } from './pages/History';
import { About } from './pages/About';
import { Resources } from './pages/Resources';
import { Settings } from './pages/Settings';

function AppContent() {
  const ctx = useAppContext();

  const renderPage = () => {
    switch (ctx.page) {
      case 'history':
        return <History translations={ctx.translations} entries={ctx.entries} />;
      case 'about':
        return <About translations={ctx.translations} />;
      case 'resources':
        return <Resources translations={ctx.translations} />;
      case 'settings':
        return <Settings
          translations={ctx.translations}
          lang={ctx.lang}
          isDark={ctx.isDark}
          onToggleLang={ctx.toggleLang}
          onToggleDark={ctx.toggleDark}
          onResetData={ctx.resetData}
        />;
      default:
        return <Dashboard
          translations={ctx.translations}
          lang={ctx.lang}
          streaks={ctx.streaks}
          todayEntry={ctx.todayEntry}
          onCheckIn={ctx.checkIn}
        />;
    }
  };

  return (
    <Layout
      translations={ctx.translations}
      lang={ctx.lang}
      currentPage={ctx.page}
      onToggleLang={ctx.toggleLang}
      onNavigate={ctx.setPage}
    >
      {renderPage()}
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}

export default App;
