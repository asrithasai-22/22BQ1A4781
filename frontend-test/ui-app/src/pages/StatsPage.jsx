// src/pages/StatsPage.jsx
import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Paper,
  Button,
  Divider,
} from "@mui/material";
import { logEvent } from "../utils/logger";

// Replace this with your actual access token
const accessToken =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMmJxMWE0NzgxQGV4YW1wbGUuY29tIiwiZXhwIjoxNzU0MDI4NDgyLCJpYXQiOjE3NTQwMjc1ODIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJmNTBmZTczZi00NTMwLTQ5NzEtOWY1Ni02YWZhNWU4NmFkNWUiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJwb25udXJ1IGFzcml0aGEgc2FpIiwic3ViIjoiMThjN2NjZDUtZDRjNS00Y2JlLTg2ZjQtNmY1ODlkN2Q1MGQ0In0sImVtYWlsIjoiMjJicTFhNDc4MUBleGFtcGxlLmNvbSIsIm5hbWUiOiJwb25udXJ1IGFzcml0aGEgc2FpIiwicm9sbE5vIjoiMjJicTFhNDc4MSIsImFjY2Vzc0NvZGUiOiJQblZCRlYiLCJjbGllbnRJRCI6IjE4YzdjY2Q1LWQ0YzUtNGNiZS04NmY0LTZmNTg5ZDdkNTBkNCIsImNsaWVudFNlY3JldCI6ImthTlVGWUNWaEtwQWtTTXMifQ.8vpch4LnazWVtk-n6FWlKeYJrWrmZB0suOyXCfb_qok";

const StatsPage = () => {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("shortenedURLs")) || [];
    const enhanced = stored.map((u) => ({
      ...u,
      clicks: u.clicks || [],
    }));
    setUrls(enhanced);

    logEvent("frontend", "info", "page", "Stats page loaded", accessToken);
  }, []);

  const handleMockClick = (index) => {
    const updated = [...urls];
    const now = new Date();
    updated[index].clicks.push({
      time: now.toLocaleString(),
      source: "direct",
      location: "India",
    });

    setUrls(updated);
    localStorage.setItem("shortenedURLs", JSON.stringify(updated));

    logEvent(
      "frontend",
      "info",
      "component",
      `Click recorded on ${updated[index].shortUrl}`,
      accessToken
    );
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        URL Statistics
      </Typography>

      {urls.map((u, i) => (
        <Paper key={i} style={{ padding: 16, marginBottom: 20 }}>
          <Typography variant="body1">
            <strong>Original URL:</strong> {u.longUrl}
          </Typography>
          <Typography variant="body1">
            <strong>Short URL:</strong>{" "}
            <a href={u.shortUrl} target="_blank" rel="noreferrer">
              {u.shortUrl}
            </a>
          </Typography>
          <Typography variant="body2">Expiry: {u.expiry}</Typography>
          <Typography variant="body2">Total Clicks: {u.clicks.length}</Typography>

          <Button
            onClick={() => handleMockClick(i)}
            variant="outlined"
            size="small"
            sx={{ mt: 1 }}
          >
            Simulate Click
          </Button>

          <Divider sx={{ my: 2 }} />
          <Typography variant="subtitle1">Click Logs:</Typography>
          {u.clicks.length === 0 && <p>No clicks yet.</p>}
          {u.clicks.map((c, idx) => (
            <div key={idx} style={{ marginBottom: 6 }}>
              <small>
                📍 <strong>Time:</strong> {c.time} | <strong>Source:</strong>{" "}
                {c.source} | <strong>Location:</strong> {c.location}
              </small>
            </div>
          ))}
        </Paper>
      ))}
    </Container>
  );
};

export default StatsPage;
