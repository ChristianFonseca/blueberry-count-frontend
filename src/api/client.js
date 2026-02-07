export const detectBlueberries = async (file, threshold) => {
  const formData = new FormData();
  formData.append('image', file);
  // Backend expects percentage (0-100) or float? 
  // Based on previous convo, we send what the UI has. 
  // If backend needs float 0-1, we might need to divide by 100.
  // Assuming strict contract "threshold value"
  formData.append('threshold', threshold);

  try {
    const response = await fetch('https://blueberry.christianfonseca.cloud/detect', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Request failed:', error);
    return {
      success: false,
      error: error.message
    };
  }
};
