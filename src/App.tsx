import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes';
import { Layout } from './components/ui/Layout';
import './index.css';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <AppRoutes />
      </Layout>
    </BrowserRouter>
  );
}