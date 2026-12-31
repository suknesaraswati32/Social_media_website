
import React from "react";
import styles from "./PostCard.module.css";
import { BASE_URL } from "../../config/index.js";

import {
  ThumbsUp,
  MessageCircle,
  Send,
  Bookmark,
  Globe
} from "lucide-react";

const PostCard = ({
  post,
  onLike,
  onComment,
  onSave,
  isSaved,
  getImageUrl,
  getTimeAgo,
  commentText,
  onCommentTextChange,
  isCommentOpen,
  onSubmitComment,
  fallbackImage
}) => {
  const user = post.userId || {};

  const profileImage = getImageUrl
    ? getImageUrl(user.profilePicture)
    : user.profilePicture || fallbackImage;

  const mediaUrl = post.media
    ? `${BASE_URL}/uploads/${post.media}`
    : "";

  const isVideo = ["mp4", "webm", "mov"].includes(
    (post.fileType || "").toLowerCase()
  );

  return (
    <article className={styles.postCard}>

      <div className={styles.header}>
        <img
          src={profileImage}
          alt={user.name || "User"}
          className={styles.profileImage}
          onError={(e) => {
            e.currentTarget.src = fallbackImage;
          }}
        />

        <div className={styles.userInfo}>
          <h3>{user.name || "Professional"}</h3>
          <p>@{user.username || "user"}</p>

          <span>
            {getTimeAgo
              ? getTimeAgo(post.createdAt)
              : "Recently"}{" "}
            · Public <Globe size={12} />
          </span>
        </div>
      </div>

      {post.body && (
        <div className={styles.postBody}>
          {post.body}
        </div>
      )}

      {post.media && (
        <div className={styles.mediaContainer}>
          {isVideo ? (
            <video
              src={mediaUrl}
              controls
              className={styles.postMedia}
            />
          ) : (
            <img
              src={mediaUrl}
              alt="Post attachment"
              className={styles.postMedia}
            />
          )}
        </div>
      )}

      <div className={styles.engagement}>
        <span>
          <ThumbsUp size={15} />
          {post.likes || 0} likes
        </span>

        <span>
          {post.comments?.length || 0} Comments
        </span>
      </div>

      <div className={styles.divider}></div>

      <div className={styles.actions}>

        <button onClick={() => onLike?.(post._id)}>
          <ThumbsUp size={19} />
          Like
        </button>

        <button onClick={() => onComment?.(post._id)}>
          <MessageCircle size={19} />
          Comment
        </button>

        <button onClick={() => onSave?.(post._id)}>
          <Bookmark
            size={19}
            fill={isSaved ? "currentColor" : "none"}
          />
          {isSaved ? "Saved" : "Save"}
        </button>

        <button
          onClick={() => {
            navigator.clipboard?.writeText(
              `${window.location.origin}/post/${post._id}`
            );
          }}
        >
          <Send size={19} />
          Share
        </button>

      </div>

      {isCommentOpen && (
        <form
          className={styles.commentBox}
          onSubmit={(e) => {
            e.preventDefault();
            onSubmitComment?.(post._id);
          }}
        >
          <input
            type="text"
            placeholder="Write a comment..."
            value={commentText || ""}
            onChange={(e) =>
              onCommentTextChange?.(e.target.value)
            }
          />

          <button type="submit">
            <Send size={17} />
          </button>
        </form>
      )}

    </article>
  );
};

export default PostCard;
