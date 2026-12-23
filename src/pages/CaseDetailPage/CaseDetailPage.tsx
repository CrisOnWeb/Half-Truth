import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { cases } from '../../data/cases';
import type { TabId } from './types';
import './CaseDetailPage.scss';
import CaseHeader from '../../components/CaseHeader/CaseHeader';
import CaseTabs from '../../components/CaseTabs/CaseTabs';
import CaseTabPanel from '../../components/CaseTabPanel/CaseTabPanel';

const CaseDetailPage = () => {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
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
          <section className="detail__tabs-section">
            <CaseTabs activeTab={activeTab} setActiveTab={setActiveTab} />
            <CaseTabPanel activeTab={activeTab} currentCase={currentCase} />
          </section>
        </div>
      </div>

      {/* Aquí irá CaseVersions, fuera de las pestañas */}

      {/* Aquí irá SuspectSelection */}
    </>
  );
};

export default CaseDetailPage;
