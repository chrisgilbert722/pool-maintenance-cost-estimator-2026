import React from 'react';

interface AdContainerProps {
    slotId: string;
    sticky?: boolean;
}

export const AdContainer: React.FC<AdContainerProps> = ({ slotId, sticky = false }) => {
    return (
        <div
            data-ad-slot={slotId}
            style={{
                minHeight: sticky ? '50px' : '100px',
                background: 'var(--color-bg-app)',
                border: '1px dashed var(--color-border)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text-secondary)',
                fontSize: '0.75rem',
                position: sticky ? 'sticky' : 'relative',
                bottom: sticky ? '0' : 'auto',
            }}
        >
            Ad Placeholder: {slotId}
        </div>
    );
};
