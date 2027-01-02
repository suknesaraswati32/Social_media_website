
import React, { useEffect, useMemo, useState } from "react";
import Profilepic from "../../assets/default.jpg.jpeg";
import {
  Search,
  Home,
  Users,
  Bell,
  BriefcaseBusiness,
  UserRound,
  Image as ImageIcon,
  Video,
  CalendarDays,
  ThumbsUp,
  MessageCircle,
  Send,
  MoreHorizontal,
  Bookmark,
  TrendingUp,
  Plus,
  LogOut,
  ChevronDown,
  X
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import styles from "./HomePage.module.css";

import { BASE_URL, clientServer } from "../../config/index.js";

import {
  getAboutUser,
  getAllUsers
} from "../../config/redux/action/authAction/index.js";

import {
  getAllPosts,
  deletePost,
  createPost,
  incrementPostLike,
  getPostComments,
  addComment
} from "../../config/redux/action/postAction/index.js";

import {
  reset
} from "../../config/redux/reducer/authReducer/index.js";

import logo from "../../assets/logo.png";


// Image URL helper
const getMediaUrl = (media) => {
  if (!media) return null;
  const raw =
    typeof media === "string"
      ? media
      : media.url || media.path || media.filename || media.fileName;

  if (!raw) return null;
  if (/^(https?:\/\/|blob:|data:)/i.test(raw)) {
    return raw;
  }

  const cleanPath = raw.replace(/\\/g, "/");
  const baseUrl = BASE_URL.replace(/\/+$/, "");
  if (cleanPath.startsWith("/")) {
    return `${baseUrl}${cleanPath}`;
  }

  if (cleanPath.startsWith("uploads/")) {
    return `${baseUrl}/${cleanPath}`;
  }

  return `${baseUrl}/uploads/${cleanPath}`;
};

const getImageUrl = (picture) => {
  if (!picture) {
    return Profilepic;
  }

  return getMediaUrl(picture) || Profilepic;
};

const isVideoMedia = (post) => {
  const fileType = String(
    post.fileType || post.media?.mimetype || ""
  ).toLowerCase();

  const mediaName =
    typeof post.media === "string"
      ? post.media
      : post.media?.url || post.media?.filename || "";

  return (
    fileType.startsWith("video/") ||
    ["mp4", "webm", "mov", "m4v"].includes(fileType) ||
    /\.(mp4|webm|mov|m4v|ogg)$/i.test(mediaName)
  );
};



// Format post date
const getTimeAgo = (date) => {
  if (!date) return "Recently";

  const seconds = Math.floor(
    (Date.now() - new Date(date).getTime()) / 1000
  );

  if (!Number.isFinite(seconds) || seconds < 0) {
    return "Recently";
  }

  if (seconds < 60) return "Just now";

  if (seconds < 3600) {
    return `${Math.floor(seconds / 60)} min ago`;
  }

  if (seconds < 86400) {
    return `${Math.floor(seconds / 3600)} hours ago`;
  }

  return `${Math.floor(seconds / 86400)} days ago`;
};

export default function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const authState = useSelector((state) => state.auth);
   
  const [postText, setPostText] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [commentText, setCommentText] = useState({});
  const [openComment, setOpenComment] = useState(null);

  const [isPosting, setIsPosting] = useState(false);
  const [connectingId, setConnectingId] = useState(null);
  const [requestedUsers, setRequestedUsers] = useState([]);
  const [savedPosts, setSavedPosts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [notification, setNotification] = useState("");

  const token = localStorage.getItem("token");

  // Load logged-in user, users and posts
  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    dispatch(getAboutUser({ token }));
    dispatch(getAllUsers());
    dispatch(getAllPosts());

  }, [dispatch, navigate, token]);

  const handleDeletePost = async (postId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this post?"
  );

  if (!confirmDelete) return;

  try {
    await dispatch(deletePost(postId)).unwrap();

    await dispatch(getAllPosts()).unwrap();

    setNotification("Post deleted successfully.");

  } catch (error) {
    console.error("Delete post error:", error);

    setNotification(
      error?.message || "Unable to delete post."
    );
  }
};
  const profile = authState.user;
  const currentUser = profile?.userId;

  const userName = currentUser?.name || "Professional";

  const userRole =
    profile?.currentpost ||
    profile?.pastwork?.[0]?.position ||
    "Build your professional identity";

  const userPicture = getImageUrl(
    currentUser?.profilePicture
  );


  // Profile completion
  const profileFields = [
    currentUser?.name,
    currentUser?.email,
    profile?.bio,
    profile?.currentpost,
    profile?.pastwork?.length,
    profile?.education?.length
  ];

  const completedFields = profileFields.filter(Boolean).length;

  const profileCompletion = Math.round(
    (completedFields / profileFields.length) * 100
  );


  // Suggested professionals
  const suggestions = useMemo(() => {
    const profiles = authState.all_users || [];

    return profiles
      .filter((item) =>
        item.userId?._id !== currentUser?._id &&
        item.userId?.active !== false
      )
      .filter((item) => {
        const name = item.userId?.name || "";
        const role = item.currentpost || "";

        const search = searchText.toLowerCase();

        return (
          name.toLowerCase().includes(search) ||
          role.toLowerCase().includes(search)
        );
      })
      .slice(0, 5);
  }, [authState.all_users, currentUser?._id, searchText]);
   const postState = useSelector((state) => state.posts);
    const posts = postState.posts || [];

    const [displayPosts, setDisplayPosts] = useState([]);

    useEffect(() => {
      setDisplayPosts(posts);
    }, [posts]);

const filteredPosts = useMemo(() => {
  const search = searchText.toLowerCase();

  if (!search) return displayPosts;
  return displayPosts.filter((post) => {
    const name = post.userId?.name || "";
    const body = post.body || "";

    return (
      name.toLowerCase().includes(search) ||
      body.toLowerCase().includes(search)
    );
  });
}, [displayPosts, searchText]);


  // Create post
  const handleCreatePost = async () => {
  if (!postText.trim() && !selectedFile) return;

  try {
    setIsPosting(true);
    setNotification("");

    await dispatch(
      createPost({
        file: selectedFile,
        body: postText.trim()
      })
    ).unwrap();

    setPostText("");
    setSelectedFile(null);

    await dispatch(getAllPosts()).unwrap();

    setNotification("Your post was published successfully.");

  } catch (error) {
    setNotification(
      error?.message || "Unable to create post."
    );
  } finally {
    setIsPosting(false);
  }
};
 
const handleLike = async (postId) => {
  try {
    await dispatch(incrementPostLike(postId)).unwrap();
  } catch (error) {
    console.error("Like error:", error);
  }
};


const handleComment = async (postId) => {
  const body = commentText[postId]?.trim();

  if (!body) return;

  try {
    await dispatch(
      addComment({
        post_id: postId,
        commentBody: body
      })
    ).unwrap();

    setCommentText((prev) => ({
      ...prev,
      [postId]: ""
    }));

    setNotification("Comment added successfully.");

  } catch (error) {
    setNotification(
      error || "Unable to add comment."
    );
  }
};


  // Send connection request
  const handleConnect = async (connectionId) => {
    try {
      setConnectingId(connectionId);

      await clientServer.post("/user/send_connection_request", {
        token,
        connectionId
      });

      setRequestedUsers((prev) => [...prev, connectionId]);

      setNotification("Connection request sent.");

    } catch (error) {
      setNotification(
        error.response?.data?.message ||
        "Unable to send connection request."
      );
    } finally {
      setConnectingId(null);
    }
  };


  // Save post locally in this browser session
  const handleSavePost = (postId) => {
    setSavedPosts((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  };


  // Logout
const handleLogout = () => {
  localStorage.removeItem("token");
  dispatch(reset());
  navigate("/login");
};


  if (!token) {
    return null;
  }


  if (!authState.profileFetched && authState.isLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.loader}></div>
        <h3>Preparing your SkillOrbit community...</h3>
      </div>
    );
  }


  return (
    <div className={styles.dashboard}>

      {/* TOP NAVBAR */}

      <header className={styles.navbar}>
        <div className={styles.navInner}>

          <img
            src={logo}
            alt="SkillOrbit"
            className={styles.logo}
            onClick={() => navigate("/home")}
          />

          <div className={styles.searchBox}>
            <Search size={19} />

            <input
              type="text"
              placeholder="Search professionals, skills..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          <nav className={styles.navLinks}>

            <button className={`${styles.navItem} ${styles.activeNav}`}>
              <Home size={21} />
              <span>Home</span>
            </button>

            <button
              className={styles.navItem}
              onClick={() => navigate("/connections")}
            >
              <Users size={21} />
              <span>My Network</span>
            </button>

            <button
              className={styles.navItem}
              onClick={() => navigate("/jobs")}
            >
              <BriefcaseBusiness size={21} />
              <span>Jobs</span>
            </button>

            <button
              className={styles.navItem}
              onClick={() => navigate("/notifications")}
            >
              <Bell size={21} />
              <span>Notifications</span>
            </button>

          </nav>

          <div className={styles.accountMenu}>
            <img
              src={userPicture}
              alt={userName}
              onError={(e) => {
                e.currentTarget.src ={Profilepic}
              }}
            />

            <span>{userName}</span>

            <button
              className={styles.accountButton}
              onClick={handleLogout}
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>

        </div>
      </header>


      

      <main className={styles.mainContainer}>


        {/* LEFT PROFILE SIDEBAR */}

        <aside className={styles.leftSidebar}>

          <section className={styles.profileCard}>

            <div className={styles.cover}></div>

            <img
              src={userPicture}
              alt={userName}
              className={styles.profileAvatar}
              onError={(e) => {
                e.currentTarget.src ={Profilepic}
              }}
            />

            <h2>{userName}</h2>

            <p className={styles.userRole}>{userRole}</p>

            <div className={styles.profileStats}>

              <div>
                <strong>
                  {authState.connections?.length || 0}
                </strong>
                <span>Connections</span>
              </div>

              <div>
                <strong>—</strong>
                <span>Profile Views</span>
              </div>

            </div>

            <div className={styles.completionSection}>

              <div className={styles.completionHeading}>
                <span>Profile Completion</span>
                <strong>{profileCompletion}%</strong>
              </div>

              <div className={styles.progressBar}>
                <div
                  style={{ width: `${profileCompletion}%` }}
                ></div>
              </div>

            </div>

            <button
              className={styles.viewProfile}
              onClick={() => navigate("/profile")}
            >
              View Profile
            </button>

          </section>


          {/* EXPLORE */}

          <section className={styles.exploreCard}>

            <h3>Explore</h3>

            <button onClick={() => navigate("/connections")}>
              <Users size={19} />
              My Connections
            </button>

            <button>
              <Bookmark size={19} />
              Saved Posts
            </button>

            <button>
              <TrendingUp size={19} />
              Trending
            </button>

            <button onClick={() => navigate("/jobs")}>
              <BriefcaseBusiness size={19} />
              Career Opportunities
            </button>

          </section>


          <div className={styles.sidebarFooter}>
            <p>About · Privacy · Help · Terms</p>
            <span>© 2026 SkillOrbit</span>
          </div>

        </aside>



        {/* CENTER FEED */}

        <section className={styles.feed}>

          {/* WELCOME BANNER */}

          <div className={styles.welcomeCard}>

            <div>
              <h2>
                Welcome back, {userName.split(" ")[0]}!
              </h2>

              <p>
                Discover opportunities and grow your network.
              </p>
            </div>

            <Users size={35} />

          </div>


          {/* CREATE POST */}

          <section className={styles.createPostCard}>

            <div className={styles.createPostTop}>

              <img src={userPicture} alt={userName} />

              <textarea
                placeholder="Share your thoughts, achievements or ideas..."
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                rows={2}
              />

            </div>


            {selectedFile && (
              <div className={styles.selectedFile}>
                <span>{selectedFile.name}</span>

                <button
                  onClick={() => setSelectedFile(null)}
                  type="button"
                >
                  Remove
                </button>
              </div>
            )}


            <div className={styles.createPostBottom}>

              <label className={styles.mediaOption}>
                <ImageIcon size={20} />
                Photo / Video

                <input
                  type="file"
                  accept="image/*,video/*"
                  hidden
                  onChange={(e) =>
                    setSelectedFile(e.target.files?.[0] || null)
                  }
                />
              </label>

              <button
                className={styles.mediaOption}
                type="button"
                onClick={() =>
                  setNotification("Event posting is coming soon.")
                }
              >
                <CalendarDays size={20} />
                Event
              </button>
              
            <button
              className={styles.postButton}
              disabled={
                isPosting ||
                (!postText.trim() && !selectedFile)
              }
              onClick={handleCreatePost}
              >
              <Plus size={17} />
              {isPosting ? "Posting..." : "Post"}
           </button>     

                            
            </div>

          </section>


          {notification && (
            <div className={styles.notification}>
              <span>{notification}</span>

              <button onClick={() => setNotification("")}>
                ×
              </button>
            </div>
          )}


          {/* FEED TITLE */}

          <div className={styles.feedHeading}>
            <h3>Your Professional Feed</h3>

            <span>
              {authState.postsLoading ? "Updating..." : "Latest posts"}
            </span>
          </div>


          {/* POSTS FROM DATABASE */}

          {authState.postsLoading && !filteredPosts.length ? (
            <div className={styles.emptyCard}>
              Loading posts...
            </div>
          ) : filteredPosts.length > 0 ? (

            filteredPosts.map((post) => {

              const postUser = post.userId;
              const postUserName = postUser?.name || "Professional";
              const isOwner =String(post.userId?._id) === String(currentUser?._id);
              const postUserPicture = getImageUrl(
                postUser?.profilePicture
              );

              const isVideo = isVideoMedia(post);
              const mediaUrl = getMediaUrl(post.media);

              return (

                <article
                  className={styles.postCard}
                  key={post._id}
                >

                  <div className={styles.postHeader}>

                    <img
                      src={postUserPicture}
                      alt={postUserName}
                      onError={(e) => {
                        e.currentTarget.src ={Profilepic};
                      }}
                    />

                    <div className={styles.postUserInfo}>
                      <h4>{postUserName}</h4>

                      <p>
                        {postUser?.username || "SkillOrbit member"}
                      </p>

                      <span>
                        {getTimeAgo(post.createdAt)} · Public
                      </span>
                    </div>
                    {isOwner && (
                  <button
                    type="button"
                    className={styles.deleteButton}
                    onClick={() => handleDeletePost(post._id)}
                  >
                    Delete
                  </button>
                   )}
                    <button className={styles.moreButton}>
                      <MoreHorizontal size={22} />
                    </button>

                  </div>


                  <p className={styles.postBody}>
                    {post.body}
                  </p>
                    {mediaUrl && (
                          <div className={styles.postMediaContainer}>
                            {isVideo ? (
                              <video
                                className={styles.postMedia}
                                src={mediaUrl}
                                controls
                                preload="metadata"
                                playsInline
                              />
                            ) : (
                              <img
                                className={styles.postMedia}
                                src={mediaUrl}
                                alt="Post attachment"
                                loading="lazy"
                                onError={(e) => {
                                  console.error("Post image failed to load:", mediaUrl);
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                            )}
                          </div>
                        )}



                  <div className={styles.postStats}>
                    <span>
                      <span className={styles.likeEmoji}>👍</span>
                      {post.likes || 0} likes
                    </span>

                    <span>Comments</span>
                  </div>


                  <div className={styles.postActions}>

                    <button onClick={() => handleLike(post._id)}>
                      <ThumbsUp
                        size={19}
                        color={post.liked ? "#2563eb" : "currentColor"}
                        fill={post.liked ? "#2563eb" : "none"}
                      />
                      {post.liked ? "Liked" : "Like"}
                    </button>
                    <button
                      onClick={() => {
                        if (openComment === post._id) {
                          setOpenComment(null);
                        } else {
                          setOpenComment(post._id);

                          if (!postState.commentsByPost?.[post._id]) {
                            dispatch(getPostComments(post._id));
                          }
                        }
                      }}
                    >
                      <MessageCircle size={19} />
                      Comment
                    </button>

                    <button
                      onClick={() => handleSavePost(post._id)}
                    >
                      <Bookmark
                        size={19}
                        fill={
                          savedPosts.includes(post._id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                      {savedPosts.includes(post._id)
                        ? "Saved"
                        : "Save"}
                    </button>

                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(
                          `${window.location.origin}/home`
                        );

                        setNotification("Link copied.");
                      }}
                    >
                      <Send size={19} />
                      Share
                    </button>

                  </div>

                   {openComment && (
  <div className={styles.repliesOverlay}>
    <div className={styles.repliesHeader}>
      <h2>Replies</h2>

      <button onClick={() => setOpenComment(null)}>
        <X size={28} />
      </button>
    </div>

    <div className={styles.repliesList}>
      {postState.commentsLoadingByPost?.[openComment] ? (
        <p>Loading comments...</p>
      ) : (
        (postState.commentsByPost?.[openComment] || []).map((comment) => (
          <div className={styles.replyItem} key={comment._id}>
            <img
              src={getImageUrl(comment.userId?.profilePicture)}
              alt="Profile"
              onError={(e) => {
                e.currentTarget.src = Profilepic;
              }}
            />

            <div className={styles.replyContent}>
              <span>{comment.userId?.name || "User"}</span>
              <p>{comment.body}</p>
            </div>
          </div>
        ))
      )}
    </div>

    <form
      className={styles.replyInput}
      onSubmit={(e) => {
        e.preventDefault();
        handleComment(openComment);
      }}
    >
      <img src={userPicture} alt={userName} />

      <input
        placeholder="Add a reply..."
        value={commentText[openComment] || ""}
        onChange={(e) =>
          setCommentText((prev) => ({
            ...prev,
            [openComment]: e.target.value
          }))
        }
      />

      <button
        type="submit"
        disabled={!commentText[openComment]?.trim()}
      >
        <Send size={22} />
      </button>
    </form>
  </div>
)}
                </article>
              );
            })
          ) : (
            <div className={styles.emptyCard}>
              No posts available. Be the first to share something!
            </div>
          )}

        </section>  
        {/* RIGHT SIDEBAR */}

        <aside className={styles.rightSidebar}>


          {/* CONNECTION SUGGESTIONS */}

          <section className={styles.suggestionCard}>

            <div className={styles.cardHeading}>
              <h3>People you may know</h3>
              <button onClick={() => navigate("/discover")}>
                See all →
              </button>
            </div>


            {suggestions.length > 0 ? (

              suggestions.map((person) => {

                const personUser = person.userId;
                const personId = personUser?._id;

                return (

                  <div
                    className={styles.suggestion}
                    key={person._id}
                  >

                    <img
                      src={getImageUrl(personUser?.profilePicture)}
                      alt={personUser?.name || "Professional"}
                    />

                    <div className={styles.suggestionInfo}>

                      <h4>{personUser?.name}</h4>

                      <p>
                        {person.currentpost ||
                          person.pastwork?.[0]?.position ||
                          "Professional"}
                      </p>

                      <button
                        disabled={
                          connectingId === personId ||
                          requestedUsers.includes(personId)
                        }
                        onClick={() => handleConnect(personId)}
                      >
                        {connectingId === personId
                          ? "Sending..."
                          : requestedUsers.includes(personId)
                            ? "Requested"
                            : "+ Connect"}
                      </button>

                    </div>

                  </div>

                );
              })

            ) : (

              <p className={styles.noSuggestions}>
                No suggested professionals available yet.
              </p>

            )}

          </section>



          {/* TRENDING TOPICS */}

          <section className={styles.trendingCard}>

            <h3>
              <TrendingUp size={20} />
              Trending Topics
            </h3>

            <div className={styles.trendingItem}>
              <span>↗</span>

              <div>
                <h4>#WebDevelopment</h4>
                <p>Explore web development discussions</p>
              </div>
            </div>

            <div className={styles.trendingItem}>
              <span>↗</span>

              <div>
                <h4>#ArtificialIntelligence</h4>
                <p>Explore AI and machine learning</p>
              </div>
            </div>

            <div className={styles.trendingItem}>
              <span>↗</span>

              <div>
                <h4>#CareerGrowth</h4>
                <p>Explore professional opportunities</p>
              </div>
            </div>

          </section>



          {/* SKILLORBIT PROMOTION */}

          <section className={styles.promoCard}>

            <div>
              <h3>Grow with SkillOrbit</h3>

              <p>
                Connect with professionals, discover opportunities
                and build your career.
              </p>

              <button onClick={() => navigate("/discover")}>
                Explore Community →
              </button>
            </div>

            <BriefcaseBusiness size={43} />

          </section>


        </aside>

      </main>

    </div>
  );
}
