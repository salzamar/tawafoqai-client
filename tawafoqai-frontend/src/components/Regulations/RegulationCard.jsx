import React from 'react';
import { Card } from '../UI/Card';
import { FileText, Calendar, MapPin } from 'lucide-react';

const RegulationCard = ({ regulation, onClick }) => {
  return (
    <Card className="p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => onClick?.(regulation)}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-2">{regulation.titleEn || regulation.titleAr}</h3>
          <p className="text-sm text-gray-600 mb-3">{regulation.descriptionEn || regulation.descriptionAr}</p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <MapPin size={14} />
              {regulation.country}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {regulation.effectiveDate || regulation.publicationDate}
            </span>
            <span className="flex items-center gap-1">
              <FileText size={14} />
              {regulation.type}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default RegulationCard;
