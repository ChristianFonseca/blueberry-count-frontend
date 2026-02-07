import { Play } from 'lucide-react';

export const Controls = ({ threshold, setThreshold, onCount, isLoading, disabled }) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            gap: '3rem'
        }}>
            <button
                className="btn btn-primary"
                onClick={onCount}
                disabled={disabled || isLoading}
                style={{
                    width: '140px',
                    height: '140px',
                    borderRadius: '50%',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    fontSize: '1.25rem',
                    border: '4px solid rgba(255,255,255,0.1)'
                }}
            >
                {isLoading ? (
                    <div className="spinner" style={{
                        width: '32px',
                        height: '32px',
                        border: '3px solid rgba(255,255,255,0.3)',
                        borderTopColor: 'white',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                    }} />
                ) : (
                    <>
                        <Play size={40} fill="currentColor" />
                        <span style={{ fontSize: '1rem', fontWeight: 700 }}>CONTAR</span>
                    </>
                )}
            </button>

            <div className="card" style={{ width: '100%', padding: '1.5rem', backdropFilter: 'blur(10px)' }}>
                <div className="input-group">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label className="label" style={{ marginBottom: 0 }}>Threshold</label>
                        <span style={{
                            background: 'var(--primary-color)',
                            color: 'white',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 700
                        }}>{threshold}%</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={threshold}
                        onChange={(e) => setThreshold(Number(e.target.value))}
                        style={{ marginTop: '1rem' }}
                    />
                </div>
            </div>

            <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};
