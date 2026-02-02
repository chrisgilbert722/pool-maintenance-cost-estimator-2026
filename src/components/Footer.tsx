import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer style={{ textAlign: 'center', padding: 'var(--space-6) 0', borderTop: '1px solid var(--color-border)', marginTop: 'var(--space-6)' }}>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
                &copy; {new Date().getFullYear()} Scenario Calculators. All rights reserved.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-4)', fontSize: '0.875rem' }}>
                <a href="https://scenariocalculators.com/privacy" style={{ color: 'var(--color-accent)', textDecoration: 'none' }}>Privacy Policy</a>
                <a href="https://scenariocalculators.com/terms" style={{ color: 'var(--color-accent)', textDecoration: 'none' }}>Terms of Service</a>
            </div>
        </footer>
    );
};
