import './CaseHeader.scss';
import { Link } from 'react-router-dom';
import type { Case } from '../../data/types';
import DifficultyBadge from '../DifficultyBadge/DifficultyBadge';
import { ArrowLeft } from 'lucide-react';

type CaseHeaderProps = {
  currentCase: Case;
};

const CaseHeader = ({ currentCase }: CaseHeaderProps) => {
  return (
    <header className="detail__header">
      <Link to="/cases" className="detail__link">
        <ArrowLeft aria-hidden="true" />
        Volver a expedientes
      </Link>

      <div className="detail__metadata">
        <span className="detail__id"> Expediente #{currentCase.id}</span>
        <DifficultyBadge difficulty={currentCase.difficulty} />
      </div>

      <h1 className="detail__title">{currentCase.title}</h1>

      {currentCase.teaser && (
        <p className="detail__teaser">«{currentCase.teaser}»</p>
      )}
    </header>
  );
};

export default CaseHeader;
