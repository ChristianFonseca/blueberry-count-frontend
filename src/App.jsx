import { useState } from 'react';
import { Layout } from './components/Layout';
import { ImageUpload } from './components/ImageUpload';
import { Controls } from './components/Controls';
import { ResultViewer } from './components/ResultViewer';
import { StatsPanel } from './components/StatsPanel';
import { detectBlueberries } from './api/client';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [threshold, setThreshold] = useState(50);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleImageSelect = (file) => {
    setSelectedImage(file);
    setResult(null); // Reset previous result
  };

  const handleCount = async () => {
    if (!selectedImage) return;

    setIsLoading(true);
    try {
      const response = await detectBlueberries(selectedImage, threshold);
      if (response.success) {
        setResult(response.data);
      } else {
        alert('Error processing image');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  // Determine the best image source to show
  const getResultImage = () => {
    if (!result) return null;

    // 1. Try Base64 (fastest, no extra fetch)
    if (result.processed_image_base64) {
      // Check if it needs the data:image prefix
      return result.processed_image_base64.startsWith('data:')
        ? result.processed_image_base64
        : `data:image/jpeg;base64,${result.processed_image_base64}`;
    }

    // 2. Try URL
    if (result.processed_image_url) {
      // If it's a relative path, prepend the API domain
      if (result.processed_image_url.startsWith('/')) {
        return `https://blueberry.christianfonseca.cloud${result.processed_image_url}`;
      }
      return result.processed_image_url;
    }

    return null;
  };

  return (
    <Layout>
      <div className="app-grid">
        {/* Left Column: Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <ImageUpload
            onImageSelect={handleImageSelect}
            selectedImage={selectedImage}
          />
          <div className="card">
            <div className="input-group">
              <label className="label">Threshold de Confianza</label>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Un valor más alto reduce los falsos positivos.
              </div>
            </div>
          </div>
        </div>

        {/* Middle Column: Controls */}
        <Controls
          threshold={threshold}
          setThreshold={setThreshold}
          onCount={handleCount}
          isLoading={isLoading}
          disabled={!selectedImage}
        />

        {/* Right Column: Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <ResultViewer
            image={getResultImage()}
            isLoading={isLoading}
          />
          <StatsPanel data={result} />
        </div>
      </div>
    </Layout>
  );
}

export default App;
