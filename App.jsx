import TripProvider from './context/TripProvider';
import ErrorBoundary from './components/ErrorBoundary';
import ItineraryBoard from './components/ItineraryBoard';
export default function App() {
  return (
    <ErrorBoundary>
      <TripProvider>
        <ItineraryBoard />
      </TripProvider>
    </ErrorBoundary>
  );
}
