import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeProfile = async () => {
    if (!username.trim()) {
      setError("Please enter a GitHub username");
      return;
    }

    setLoading(true);
    setError("");
    setProfile(null);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/github/${username.trim()}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "GitHub user not found");
      }

      setProfile(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">

      <h1>GitHub Skill Gap Analyzer</h1>

      <p className="subtitle">
        Analyze your GitHub profile and discover your developer skills
      </p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              analyzeProfile();
            }
          }}
        />

        <button onClick={analyzeProfile}>
          {loading ? "Analyzing..." : "Analyze Profile"}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {profile && (
        <div className="profile-card">

          <img
            src={profile.profile_picture}
            alt={profile.username}
          />

          <h2>{profile.name || profile.username}</h2>

          <p className="username">
            @{profile.username}
          </p>

          {profile.bio && (
            <p className="bio">{profile.bio}</p>
          )}

          <div className="stats">

            <div>
              <strong>{profile.public_repositories}</strong>
              <span>Repositories</span>
            </div>

            <div>
              <strong>{profile.followers}</strong>
              <span>Followers</span>
            </div>

            <div>
              <strong>{profile.following}</strong>
              <span>Following</span>
            </div>

          </div>

          <a
            href={profile.github_url}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub Profile
          </a>

        </div>
      )}

    </div>
  );
}

export default App;