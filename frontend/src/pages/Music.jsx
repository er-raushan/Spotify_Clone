
import React, { useEffect, useState } from "react";
import axios from "axios";

const Music = () => {
  const [musics, setMusics] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all music

const fetchMusics = async () => {
    
  try {
    const response = await axios.get(
      "http://localhost:3000/api/music",
      {
        withCredentials: true,
      }
    );

    console.log("Music data:", response.data);

    setMusics(response.data.musics);

  } catch (error) {
    console.log("API Error:", error.response?.data || error.message);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchMusics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080f1e] flex items-center justify-center text-white">
        Loading music...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080f1e] p-8">

      <h1 className="text-3xl font-bold text-white mb-8">
        Explore Music
      </h1>

      {musics.length === 0 ? (
        <p className="text-blue-200/60">
          No music available.
        </p>
      ) : (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {musics.map((music) => (

            <div
              key={music._id}
              className="bg-[#101c32] border border-[#263b5b] rounded-xl p-5 hover:border-blue-500 transition"
            >

              {/* Music Icon */}
              <div className="h-32 bg-[#17263f] rounded-lg flex items-center justify-center mb-4">
                <span className="text-5xl">🎵</span>
              </div>

              {/* Music Title */}
              <h2 className="text-xl font-semibold text-white">
                {music.title}
              </h2>

              {/* Artist Name */}
              <p className="text-blue-300 text-sm mt-2">
                Artist: {music.artist?.username || "Unknown Artist"}
              </p>

              {/* Audio Player */}
              <audio
                controls
                src={music.uri}
                className="w-full mt-5"
              >
                Your browser does not support audio playback.
              </audio>

            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default Music;
