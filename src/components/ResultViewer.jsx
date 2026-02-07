import { Image as ImageIcon } from 'lucide-react';

export const ResultViewer = ({ image, isLoading }) => {
    return (
        <div
            className="card"
            style={{
                height: '400px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                backgroundColor: 'var(--surface-color)'
            }}
        >
            {image ? (
                <img
                    src={image}
                    alt="Processed Result"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain'
                    }}
                />
            ) : (
                <div style={{ textAlign: 'center', color: 'var(--text-sub)' }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        background: 'rgba(99, 102, 241, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem auto',
                        border: '1px solid rgba(99, 102, 241, 0.2)',
                        boxShadow: '0 0 20px rgba(99, 102, 241, 0.1)'
                    }}>
                        <ImageIcon size={32} strokeWidth={1.5} style={{ color: '#6366f1' }} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 600 }}>RESULTADO</h3>
                    <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>El análisis aparecerá aquí</p>
                </div>
            )}

            {isLoading && (
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                }}>
                    Procesando...
                </div>
            )}
        </div>
    );
};
