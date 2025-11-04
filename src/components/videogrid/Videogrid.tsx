import React from "react";
import { videos } from "../../data/videos";
import VideoCard from "./VideoCard";

const VideoGrid: React.FC = () => {
  return (
    <section className="video-grid" aria-label="Video results">
      {videos.map((v) => (
        <VideoCard key={v.id} video={v} />
      ))}
    </section>
  );
};

export default VideoGrid;
