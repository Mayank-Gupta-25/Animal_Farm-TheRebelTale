import { ErrorBoundary } from '@/components/ErrorBoundary/ErrorBoundary';
import { AppRouter } from '@/routes/AppRouter';

export function App() {
  return (
    <ErrorBoundary>
      <AppRouter />
    </ErrorBoundary>
  );
}

export default App;
