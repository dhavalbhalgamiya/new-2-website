import React from "react";
import "react-multi-carousel/lib/styles.css";
import ReactPlayer from "react-player";
const New2Player = ({
  url,
  height,
  playing,
  className,
  style,
  light,
  onReady,
  onPlay,
}) => {
  return (
    <ReactPlayer
      config={{
        file: {
          attributes: { controlsList: "nodownload" },
        },
      }}
      url={url}
      controls={true}
      width="100%"
      height={height}
      className={className}
      playing={playing}
      style={style}
      light={light}
      onReady={onReady}
      onPlay={onPlay}
    />
  );
};
export default New2Player;
