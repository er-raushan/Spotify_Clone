import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UploadMusic = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("music", file);

    try {
      const res = await axios.post(
        "http://localhost:3000/api/music/upload",
        formData,
        { withCredentials: true }
      );
      console.log(res.data);

      // Reset form
      setTitle("");
      setFile(null);
      form.reset();

      // Change this if your Explore route is different
      // navigate("/explore");
    } catch (error) {
      console.error(
        "Upload Error:",
        error.response?.status,
        error.response?.data || error.message
      );
      alert(error.response?.data?.message || "Music upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080f1e] flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-[#101c32] p-8 rounded-2xl border border-[#263b5b] shadow-2xl">
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">Upload Your Music</h1>
          <p className="text-blue-200/60 mt-2">
            Share your music with the world
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Music Title */}
          <div className="mb-6">
            <label className="block text-blue-100 font-semibold mb-2">
              Music Title
            </label>
            <input
              type="text"
              placeholder="Enter music title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-4 py-3 bg-[#17263f] text-white placeholder-blue-200/40 border border-[#263b5b] rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Music File */}
          <div className="mb-6">
            <label className="block text-blue-100 font-semibold mb-2">
              Select Music File
            </label>
            <input
              type="file"
              accept="audio/*"
              onChange={(e) => setFile(e.target.files[0] || null)}
              required
              className="w-full p-3 bg-[#17263f] text-blue-200 border border-[#263b5b] rounded-lg file:bg-blue-600 file:text-white file:border-0 file:rounded-md file:px-3 file:py-2 file:mr-4 hover:file:bg-blue-700"
            />
            {file && (
              <p className="text-sm text-blue-300 mt-2">
                Selected: {file.name}
              </p>
            )}
          </div>

          {/* Upload Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Uploading..." : "Upload Music"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadMusic;