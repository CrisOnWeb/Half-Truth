import './CaseTabs.scss';
import { useRef } from 'react';
import type { TabId } from '../../pages/CaseDetailPage/types';

type CaseTabsProps = {
  activeTab: TabId;
  setActiveTab: React.Dispatch<React.SetStateAction<TabId>>;
};

type Tab = {
  id: TabId;
  label: string;
};

const CaseTabs = ({ activeTab, setActiveTab }: CaseTabsProps) => {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabs: Tab[] = [
    {
      id: 'overview',
      label: 'Expediente',
    },
    {
      id: 'victim',
      label: 'Víctima',
    },
    {
      id: 'archive',
      label: 'Archivo',
    },
  ];

  // Navegación por teclado
  const handleActionKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    const total = tabs.length;
    const index = tabs.findIndex((tab) => tab.id === activeTab);

    switch (event.key) {
      case 'ArrowRight': {
        event.preventDefault();
        const selectedTabIndex = (index + 1) % total;
        tabRefs.current[selectedTabIndex]?.focus();
        setActiveTab(tabs[selectedTabIndex].id);
        break;
      }
      case 'ArrowLeft': {
        event.preventDefault();
        const selectedTabIndex = (index - 1 + total) % total;
        tabRefs.current[selectedTabIndex]?.focus();
        setActiveTab(tabs[selectedTabIndex].id);
        break;
      }
      case 'Home': {
        event.preventDefault();
        tabRefs.current[0]?.focus();
        setActiveTab(tabs[0].id);
        break;
      }
      case 'End': {
        event.preventDefault();
        const selectedTabIndex = total - 1;
        tabRefs.current[selectedTabIndex]?.focus();
        setActiveTab(tabs[selectedTabIndex].id);
        break;
      }
      default:
        break;
    }
  };

  return (
    <div
      className="detail__tabs"
      role="tablist"
      aria-label="Secciones del expediente"
    >
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          ref={(element) => {
            tabRefs.current[index] = element;
          }}
          className={`detail__tab ${activeTab === tab.id ? 'detail__tab--active' : ''}`}
          id={`${tab.id}-tab`}
          role="tab"
          type="button"
          onClick={() => setActiveTab(tab.id)}
          aria-selected={activeTab === tab.id}
          aria-controls={`${tab.id}-panel`}
          tabIndex={activeTab === tab.id ? 0 : -1}
          onKeyDown={handleActionKeyDown}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default CaseTabs;
