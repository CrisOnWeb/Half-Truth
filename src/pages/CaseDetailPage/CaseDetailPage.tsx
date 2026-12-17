import { useParams, Navigate } from 'react-router-dom';
import { cases } from '../../data/cases';
import './CaseDetailPage.scss';
import CaseHeader from '../../components/CaseHeader/CaseHeader';

const CaseDetailPage = () => {
  // const [activeTab, setActiveTab] = useState('overview');
  const { caseId } = useParams();

  const currentCase = cases.find((item) => item.id === caseId);

  if (!currentCase) {
    return <Navigate to="/cases" replace />;
  }

  return (
    <>
      <div className="u-background u-night-canvas u-dossier-grid">
        <div className="central-column">
          <CaseHeader currentCase={currentCase} />

          {/* Aquí incorporaremos CaseTabs y CaseTabPanel */}
        </div>
      </div>

      {/* Aquí irá CaseVersions, fuera de las pestañas */}

      {/* Aquí irá SuspectSelection */}
    </>
  );
};

export default CaseDetailPage;
