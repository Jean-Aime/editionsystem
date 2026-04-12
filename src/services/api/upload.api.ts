const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const uploadService = {
  uploadImage: async (file: File) => {
    console.log('📤 Upload service: Starting image upload');
    console.log('   File:', file.name, `(${file.size} bytes, ${file.type})`);
    console.log('   API URL:', `${API_BASE_URL}/api/upload/image`);
    
    const formData = new FormData();
    formData.append('image', file);
    
    const token = localStorage.getItem('token');
    console.log('   Token:', token ? 'Present' : 'Missing');
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/upload/image`, {
        method: 'POST',
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: formData,
      });
      
      console.log('   Response status:', response.status, response.statusText);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ 
          message: `Upload failed with status ${response.status}` 
        }));
        console.error('❌ Upload error response:', errorData);
        throw new Error(errorData.message || 'Failed to upload image');
      }
      
      const result = await response.json();
      console.log('✅ Upload successful:', result);
      return result;
    } catch (error: any) {
      console.error('❌ Upload fetch error:', error);
      throw new Error(error.message || 'Failed to upload image');
    }
  },
  
  uploadMultipleImages: async (files: File[]) => {
    const formData = new FormData();
    files.forEach(file => formData.append('images', file));
    
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/upload/images`, {
        method: 'POST',
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: formData,
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Upload failed' }));
        console.error('Upload error response:', errorData);
        throw new Error(errorData.message || 'Failed to upload images');
      }
      
      return response.json();
    } catch (error: any) {
      console.error('Upload fetch error:', error);
      throw new Error(error.message || 'Failed to upload images');
    }
  },

  uploadMedia: async (file: File) => {
    console.log('📤 Upload service: Starting media upload');
    console.log('   File:', file.name, `(${file.size} bytes, ${file.type})`);
    console.log('   API URL:', `${API_BASE_URL}/api/upload/media`);
    
    const formData = new FormData();
    formData.append('media', file);
    
    const token = localStorage.getItem('token');
    console.log('   Token:', token ? 'Present' : 'Missing');
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/upload/media`, {
        method: 'POST',
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: formData,
      });
      
      console.log('   Response status:', response.status, response.statusText);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ 
          message: `Media upload failed with status ${response.status}` 
        }));
        console.error('❌ Media upload error response:', errorData);
        throw new Error(errorData.message || 'Failed to upload media');
      }
      
      const result = await response.json();
      console.log('✅ Media upload successful:', result);
      return result;
    } catch (error: any) {
      console.error('❌ Media upload fetch error:', error);
      throw new Error(error.message || 'Failed to upload media');
    }
  },
};
