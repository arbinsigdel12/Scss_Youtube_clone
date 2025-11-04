import React from "react";
import { type Video } from "../../type/VideoType";

interface Props {
  video: Video;
}

const VideoCard: React.FC<Props> = ({ video }) => {
  return (
    <article className="video-card" aria-labelledby={`video-title-${video.id}`}>
      <div
        className="thumbnail"
        role="img"
        aria-label={`Thumbnail for ${video.title}`}
      >
        <img src={video.img} alt={`Thumbnail: ${video.title}`} />
      </div>

      <div className="info">
        <h3 id={`video-title-${video.id}`} className="title">
          {video.title}
        </h3>
        <div className="channel">{video.channel}</div>
        <div className="meta" aria-hidden="true">
          {video.views} • {video.time}
        </div>
      </div>
    </article>
  );
};

export default VideoCard;
