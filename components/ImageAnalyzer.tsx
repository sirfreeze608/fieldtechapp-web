
import React, { useState, useRef } from 'react';
import { analyzeImage } from '../services/geminiService';

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            // remove the data:mime/type;base64, part
            resolve(result.split(',')[1]);
        };
        reader.onerror = error => reject(error);
    });
};


const ImageAnalyzer: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult('');
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsLoading(true);
    setResult('');
    try {
        const base64Image = await fileToBase64(file);
        const response = await analyzeImage(base64Image, file.type, prompt);
        setResult(response);
    } catch (error) {
        console.error("File conversion error:", error);
        setResult("Failed to process image file.");
    } finally {
        setIsLoading(false);
    }
  };

  const handleRemoveImage = () => {
    setFile(null);
    setPreview(null);
    setResult('');
    if(fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-700 flex flex-col">
       <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
         </svg>
        AI Image Analyzer
      </h3>
      
      {!preview && (
        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-600 border-dashed rounded-lg cursor-pointer hover:bg-gray-700/50">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-8 h-8 mb-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                </svg>
                <p className="mb-2 text-sm text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-gray-500">PNG, JPG, or WEBP</p>
            </div>
            <input ref={fileInputRef} id="dropzone-file" type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} />
        </label> 
      )}

      {preview && (
        <div className="mb-3 relative">
          <img src={preview} alt="Preview" className="max-h-40 w-full object-contain rounded-md" />
          <button onClick={handleRemoveImage} className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 hover:bg-black/80">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Optional: Add context or a specific question..."
        className="w-full bg-gray-700 text-gray-200 p-2 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none transition my-3"
        rows={2}
      />
      <button
        onClick={handleAnalyze}
        className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
        disabled={isLoading || !file}
      >
        {isLoading ? 'Analyzing...' : 'Analyze Image'}
      </button>

       <div className="flex-1 mt-3 bg-gray-900/50 rounded p-3 text-sm overflow-y-auto min-h-[150px]">
        {isLoading && <p className="text-gray-400 animate-pulse">Analyzing...</p>}
        {result && <pre className="whitespace-pre-wrap font-sans text-gray-300">{result}</pre>}
        {!isLoading && !result && <p className="text-gray-500">Analysis results will appear here.</p>}
      </div>
    </div>
  );
};

export default ImageAnalyzer;
