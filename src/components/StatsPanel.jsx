export const StatsPanel = ({ data }) => {
    if (!data) return null;

    return (
        <div className="card" style={{ marginTop: '1rem', width: '100%' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>METADATA</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                    <div className="label">Conteo Total</div>
                    <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--primary-color)' }}>
                        {data.count}
                    </div>
                </div>
                <div>
                    <div className="label">Confianza Promedio</div>
                    <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-color)' }}>
                        {data.confidence_avg?.toFixed(1)}%
                    </div>
                </div>
            </div>
        </div>
    );
};
