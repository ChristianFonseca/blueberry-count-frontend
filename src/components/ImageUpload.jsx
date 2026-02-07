import { useState, useRef } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

export const ImageUpload = ({ onImageSelect, selectedImage }) => {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);


    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            onImageSelect(file);
        }
    };



    const handleButtonClick = (e) => {
        // Prevent event from bubbling if we add onClick to container later
        e.stopPropagation();
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        if (e.target.files?.[0]) {
            onImageSelect(e.target.files[0]);
            // Optional: clear input value to allow selecting same file again
            e.target.value = '';
        }
    };

    return (
        <div
            className={`card upload-area ${isDragging ? 'dragging' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            style={{
                height: '400px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                border: isDragging ? '2px dashed var(--primary-color)' : '2px dashed var(--border-color)',
                backgroundColor: isDragging ? 'rgba(37, 99, 235, 0.05)' : 'var(--surface-color)',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s ease'
            }}
        >
            {/* Hidden Input */}
            <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                accept="image/*"
                onChange={handleFileChange}
            />

            {selectedImage ? (
                <>
                    <img
                        src={URL.createObjectURL(selectedImage)}
                        alt="Preview"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            position: 'absolute',
                            inset: 0,
                            zIndex: 1
                        }}
                    />
                    {/* Overlay to allow changing image */}
                    <div style={{
                        position: 'absolute',
                        bottom: '20px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 2
                    }}>
                        <button
                            className="btn btn-primary"
                            onClick={handleButtonClick}
                            style={{
                                padding: '0.5rem 1.5rem',
                                fontSize: '0.9rem',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
                            }}
                        >
                            Cambiar Imagen
                        </button>
                    </div>
                </>
            ) : (
                <div style={{ textAlign: 'center', color: 'var(--text-sub)', zIndex: 2 }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        background: 'rgba(59, 130, 246, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem auto',
                        border: '1px solid rgba(59, 130, 246, 0.2)',
                        boxShadow: '0 0 20px rgba(59, 130, 246, 0.1)'
                    }}>
                        <Upload size={32} strokeWidth={1.5} style={{ color: 'var(--primary-color)' }} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 600 }}>SUBIR IMAGEN</h3>
                    <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '1.5rem' }}>Arrastra aquí tu archivo</p>

                    <button
                        className="btn btn-primary"
                        onClick={handleButtonClick}
                    >
                        Seleccionar Archivo
                    </button>
                </div>
            )}
        </div>
    );
};
