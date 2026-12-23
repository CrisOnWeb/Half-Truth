import './CaseTabPanel.scss';
import type { TabId } from '../../pages/CaseDetailPage/types';
import type { Case } from '../../data/types';
import { getVictimCharacter } from '../../utils/getCaseCharacters';
import CaseOverview from './components/CaseOverview/CaseOverview';
import VictimProfile from './components/VictimProfile/VictimProfile';
import CaseInformation from './components/CaseInformation/CaseInformation';

type CaseTabPanelProps = {
  activeTab: TabId;
  currentCase: Case;
};

const CaseTabPanel = ({ activeTab, currentCase }: CaseTabPanelProps) => {
  // Variable para el renderizado dinámico de componentes (component mapping)
  const tabComponents = {
    overview: CaseOverview,
    victim: VictimProfile,
    archive: CaseInformation,
  };

  // Utilizamos el estado de activeTab para seleccionar el componente
  const ActiveComponent = tabComponents[activeTab];

  // Recuperamos los datos de la víctima solo cuando es necesario
  const victim =
    activeTab === 'victim' ? getVictimCharacter(currentCase) : undefined;

  // Comprobamos que no exista un fallo en la integridad de los datos
  if (activeTab === 'victim' && !victim) {
    throw new Error(`Victim not found for case: ${currentCase.id}`);
  }

  return (
    <section
      className="detail__tabpanel"
      id={`${activeTab}-panel`}
      role="tabpanel"
      aria-labelledby={`${activeTab}-tab`}
      tabIndex={0}
    >
      <ActiveComponent
        currentCase={currentCase}
        {...(activeTab === 'victim' ? { victim: victim } : {})}
      />
    </section>
  );
};

export default CaseTabPanel;
