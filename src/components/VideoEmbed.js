import * as React from "react"
import * as styles from "./VideoEmbed.module.css"

const VideoEmbed = ({ channelId, title }) => {
  return (
    <div className={styles.videoWrapper}>
      <iframe
        className={styles.iframe}
        src={`https://www.youtube.com/embed/videoseries?list=UU${channelId.substring(2)}`}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  )
}

export default VideoEmbed
