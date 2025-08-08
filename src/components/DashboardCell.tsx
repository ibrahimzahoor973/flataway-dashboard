import React from 'react';
import { useRouter } from 'next/router';

import { DashboardCellProps,ButtonConfig } from '../types';

const DashboardCell: React.FC<DashboardCellProps> = ({ cellId, config }) => {
    const router = useRouter();

    const handleClick = () => {
        if (config.hyperlink) {
            window.open(config.hyperlink, '_blank');
        } else {
            router.push(`/config/${cellId}`);
        }
    };

    return (
        <div className="dashboard-cell">
            <button
                onClick={handleClick}
                style={{ backgroundColor: config.color }}
                className="dashboard-button"
            >
                {config.hyperlink ? 'Go to Link' : 'Configure'}
            </button>
        </div>
    );
};

export default DashboardCell;