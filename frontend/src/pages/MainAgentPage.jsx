import React, { useState } from "react";

const MainAgentPage = () => {
  const [file, setFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = () => {
    if (!file) return alert("Please select a file first!");
    setUploadStatus("Processing your data...");
    // Later we’ll call the backend AI endpoint here
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Upload Your Data for AI Verification
      </h2>

      <div className="flex flex-col items-center space-y-4">
        <input type="file" accept=".csv,.xlsx" onChange={handleFileChange} />
        <button onClick={handleUpload} className="bg-green-600 text-white px-6 py-2 rounded">
          Upload & Analyze
        </button>

        {uploadStatus && <p className="mt-4 text-gray-700">{uploadStatus}</p>}
      </div>
    </div>
  );
};

export default MainAgentPage;
