import React from 'react';
import DashboardCell from './DashboardCell';
import { useButtonConfig } from '../hooks/useButtonConfig';

const DashboardGrid: React.FC = () => {
    const { buttonConfigs } = useButtonConfig();

    return (
        <div className="grid grid-cols-3 gap-4">
            {buttonConfigs.map((config, index) => (
                <DashboardCell key={index} cellId={index} config={config} />
            ))}
        </div>
    );
};

export default DashboardGrid;