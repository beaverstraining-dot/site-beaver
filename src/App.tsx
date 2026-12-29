import { Layout } from './components/Layout';
import { RouterProvider, useRouter } from './components/RouterContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SegmentsPage } from './pages/SegmentsPage';
import { ServicesPage } from './pages/ServicesPage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { TrainingsPage } from './pages/TrainingsPage';

function ActiveRoute() {
  const { pathname } = useRouter();

  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/quem-somos':
      return <AboutPage />;
    case '/solucoes':
      return <SolutionsPage />;
    case '/solucoes/erp-beaver':
      return <SolutionDetailPage solutionId="erp-beaver" />;
    case '/solucoes/cplug':
      return <SolutionDetailPage solutionId="cplug" />;
    case '/solucoes/nexclin':
      return <SolutionDetailPage solutionId="nexclin" />;
    case '/servicos':
      return <ServicesPage />;
    case '/treinamentos':
      return <TrainingsPage />;
    case '/segmentos':
      return <SegmentsPage />;
    case '/clientes-e-projetos':
      return <ProjectsPage />;
    case '/contato':
      return <ContactPage />;
    case '/privacidade':
      return <LegalPage type="privacidade" />;
    case '/cookies':
      return <LegalPage type="cookies" />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <Layout>
        <ActiveRoute />
      </Layout>
    </RouterProvider>
  );
}
