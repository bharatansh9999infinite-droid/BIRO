
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import "./Images Document.css";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const BUCKET = "public-media";
const MAX_VIDEO_SECONDS = 180;
const MAX_FILE_BYTES = 50 * 1024 * 1024;
const PAGE_SIZE = 30;

const supabase =
  SUPABASE_URL && SUPABASE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

const FILTERS = [
  { id: "all", label: "सब कुछ", icon: "✦" },
  { id: "image", label: "Photos", icon: "▧" },
  { id: "video", label: "Videos", icon: "▷" },
  { id: "document", label: "Documents", icon: "▤" },
  { id: "text", label: "Text posts", icon: "✎" },
];

const SORTS = [
  { id: "newest", label: "नवीनतम पहले" },
  { id: "oldest", label: "सबसे पुरानी पहले" },
  { id: "liked", label: "सबसे ज़्यादा लाइक" },
];

const ALLOWED_DOCUMENTS = /\.(pdf|doc|docx|txt|ppt|pptx|xls|xlsx)$/i;

function mediaType(file) {
  if (!file) return "text";
  if (file.type.startsWith("image/")) return "image";
  if (file.type.startsWith("video/")) return "video";
  return "document";
}

function formatDate(value) {
  if (!value) return "अभी";
  return new Date(value).toLocaleString("hi-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function formatSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function videoDuration(file) {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    const url = URL.createObjectURL(file);

    video.preload = "metadata";
    video.onloadedmetadata = () => {
      const duration = video.duration;
      URL.revokeObjectURL(url);
      if (Number.isFinite(duration)) resolve(duration);
      else reject(new Error("वीडियो की अवधि पढ़ी नहीं जा सकी।"));
    };
    video.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("वीडियो फ़ाइल पढ़ी नहीं जा सकी।"));
    };
    video.src = url;
  });
}

function makeSafeFilename(name) {
  return name
    .normalize("NFKD")
    .replace(/[^\w.-]+/g, "_")
    .replace(/_{2,}/g, "_")
    .slice(-150);
}

function getErrorMessage(error) {
  const message = error?.message || "कुछ गड़बड़ हो गई।";
  if (/row-level security|permission denied|not allowed/i.test(message)) {
    return `${message} Supabase में table/storage policies जाँचो।`;
  }
  if (/relation .* does not exist/i.test(message)) {
    return "media_posts table नहीं मिली। Supabase Table Editor में नाम जाँचो।";
  }
  if (/fetch/i.test(message)) {
    return "Supabase से कनेक्शन नहीं हो पाया। URL, key और इंटरनेट जाँचो।";
  }
  return message;
}

function Icon({ children, className = "" }) {
  return <span aria-hidden="true" className={`id-icon ${className}`}>{children}</span>;
}

function Notice({ type = "error", children, onClose }) {
  if (!children) return null;
  return (
    <div className={`id-notice id-notice-${type}`} role={type === "error" ? "alert" : "status"}>
      <span>{type === "error" ? "!" : "✓"}</span>
      <p>{children}</p>
      {onClose && <button type="button" onClick={onClose} aria-label="बंद करें">×</button>}
    </div>
  );
}

function EmptyState({ search, filter, onReset }) {
  return (
    <div className="id-empty">
      <div className="id-empty-symbol">✧</div>
      <h3>{search || filter !== "all" ? "कुछ नहीं मिला" : "फीड अभी खाली है"}</h3>
      <p>
        {search || filter !== "all"
          ? "दूसरा शब्द या फ़िल्टर चुनकर देखो।"
          : "अपनी पहली पोस्ट शेयर करो और BIRO community शुरू करो।"}
      </p>
      {(search || filter !== "all") && (
        <button className="id-button id-button-soft" type="button" onClick={onReset}>
          सभी पोस्ट दिखाओ
        </button>
      )}
    </div>
  );
}

function MediaPreview({ post, onImageClick }) {
  if (!post.media_url) return null;

  if (post.media_type === "image") {
    return (
      <button
        className="id-media id-image"
        type="button"
        onClick={() => onImageClick(post)}
        aria-label="फोटो को बड़ा करके खोलें"
      >
        <img src={post.media_url} alt={post.title || "BIRO community image"} loading="lazy" />
        <span className="id-image-expand">⤢ बड़ा देखें</span>
      </button>
    );
  }

  if (post.media_type === "video") {
    return (
      <div className="id-media id-video">
        <video
          src={post.media_url}
          controls
          playsInline
          preload="metadata"
          aria-label={post.title || "BIRO community video"}
        />
      </div>
    );
  }

  if (post.media_type === "document") {
    return (
      <a className="id-document" href={post.media_url} target="_blank" rel="noreferrer">
        <span className="id-document-symbol">▤</span>
        <span className="id-document-info">
          <strong>{post.original_name || "Document"}</strong>
          <small>नए टैब में खोलें</small>
        </span>
        <span className="id-document-arrow">↗</span>
      </a>
    );
  }

  return null;
}

function PostCard({
  post,
  onLike,
  onComment,
  onShare,
  commentValue,
  onCommentChange,
  busy,
  onImageClick,
}) {
  const comments = Array.isArray(post.comments) ? post.comments : [];

  return (
    <article className="id-card" id={`post-${post.id}`}>
      <header className="id-card-header">
        <div className="id-avatar">B</div>
        <div className="id-author">
          <strong>BIRO Community</strong>
          <span>{formatDate(post.created_at)} <i>·</i> <span className="id-public">● Public</span></span>
        </div>
        <span className={`id-badge id-badge-${post.media_type || "text"}`}>
          {post.media_type === "image" ? "PHOTO" :
            post.media_type === "video" ? "VIDEO" :
            post.media_type === "document" ? "FILE" : "POST"}
        </span>
      </header>

      {(post.title || post.body) && (
        <div className="id-post-text">
          {post.title && <h3>{post.title}</h3>}
          {post.body && <p>{post.body}</p>}
        </div>
      )}

      <MediaPreview post={post} onImageClick={onImageClick} />

      <div className="id-metrics">
        <span>💚 {post.likes || 0} likes</span>
        <span>{comments.length} comments</span>
      </div>

      <div className="id-actions">
        <button type="button" disabled={busy} onClick={() => onLike(post)}>
          <Icon>♡</Icon> Like
        </button>
        <button
          type="button"
          onClick={() => document.getElementById(`comment-${post.id}`)?.focus()}
        >
          <Icon>▢</Icon> Comment
        </button>
        <button type="button" onClick={() => onShare(post)}>
          <Icon>↗</Icon> Share
        </button>
      </div>

      <div className="id-comments">
        {comments.slice(-3).map((comment, index) => (
          <div className="id-comment" key={comment.id || `${post.id}-${index}`}>
            <span className="id-comment-avatar">B</span>
            <div className="id-comment-content">
              <strong>Community member</strong>
              <p>{comment.text}</p>
              {comment.created_at && <small>{formatDate(comment.created_at)}</small>}
            </div>
          </div>
        ))}

        {comments.length > 3 && (
          <p className="id-comment-more">{comments.length - 3} और comments</p>
        )}

        <form className="id-comment-form" onSubmit={(event) => {
          event.preventDefault();
          onComment(post);
        }}>
          <input
            id={`comment-${post.id}`}
            value={commentValue}
            onChange={(event) => onCommentChange(post.id, event.target.value)}
            placeholder="अपना comment लिखो..."
            maxLength={2000}
            aria-label="Comment लिखो"
          />
          <button type="submit" disabled={!commentValue.trim() || busy}>भेजें ↗</button>
        </form>
      </div>
    </article>
  );
}

export default function ImagesDocuments() {
  const fileInputRef = useRef(null);
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [file, setFile] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");
  const [commentDrafts, setCommentDrafts] = useState({});
  const [viewer, setViewer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [busyPostId, setBusyPostId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const loadPosts = useCallback(async ({ quiet = false } = {}) => {
    if (!supabase) {
      setError("Supabase config नहीं मिली। project की root .env file में URL और public key डालो।");
      setLoading(false);
      return;
    }

    if (quiet) setRefreshing(true);
    else setLoading(true);

    const { data, error: queryError } = await supabase
      .from("media_posts")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(PAGE_SIZE);

    if (queryError) {
      setError(`पोस्ट लोड नहीं हुई: ${getErrorMessage(queryError)}`);
    } else {
      setPosts(data || []);
      setError("");
    }

    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  useEffect(() => {
    if (!viewer) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setViewer(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [viewer]);

  async function handleFileChange(event) {
    const selected = event.target.files?.[0] || null;
    setError("");
    setNotice("");

    if (!selected) {
      setFile(null);
      return;
    }

    if (selected.size > MAX_FILE_BYTES) {
      setError(`फ़ाइल 50 MB से बड़ी है। चुनी गई फ़ाइल: ${formatSize(selected.size)}।`);
      event.target.value = "";
      setFile(null);
      return;
    }

    const type = mediaType(selected);

    if (type === "document" && !ALLOWED_DOCUMENTS.test(selected.name)) {
      setError("यह फ़ाइल प्रकार सपोर्ट नहीं है। PDF, Office documents या TXT चुनो।");
      event.target.value = "";
      setFile(null);
      return;
    }

    if (type === "video") {
      try {
        const duration = await videoDuration(selected);
        if (duration > MAX_VIDEO_SECONDS) {
          throw new Error("वीडियो अधिकतम 3 मिनट (180 सेकंड) की हो सकती है।");
        }
      } catch (err) {
        setError(err.message || "वीडियो जाँची नहीं जा सकी।");
        event.target.value = "";
        setFile(null);
        return;
      }
    }

    setFile(selected);
  }

  function clearFile() {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (!supabase) {
      setError("Supabase URL और public key की .env settings जाँचो।");
      return;
    }

    const cleanTitle = title.trim();
    const cleanBody = body.trim();

    if (!cleanTitle && !cleanBody && !file) {
      setError("पहले कुछ लिखो या कोई media file चुनो।");
      return;
    }

    setUploading(true);
    let uploadedPath = null;

    try {
      let mediaUrl = null;
      let type = "text";
      let originalName = null;

      if (file) {
        type = mediaType(file);
        originalName = file.name;

        if (type === "video" && (await videoDuration(file)) > MAX_VIDEO_SECONDS) {
          throw new Error("वीडियो अधिकतम 3 मिनट की हो सकती है।");
        }

        uploadedPath = `${Date.now()}-${crypto.randomUUID()}-${makeSafeFilename(file.name)}`;

        const { error: storageError } = await supabase.storage
          .from(BUCKET)
          .upload(uploadedPath, file, {
            cacheControl: "3600",
            upsert: false,
            contentType: file.type || undefined,
          });

        if (storageError) throw new Error(`Upload failed: ${getErrorMessage(storageError)}`);

        mediaUrl = supabase.storage.from(BUCKET).getPublicUrl(uploadedPath).data.publicUrl;
      }

      const { error: insertError } = await supabase.from("media_posts").insert({
        title: cleanTitle,
        body: cleanBody,
        media_url: mediaUrl,
        media_type: type,
        original_name: originalName,
        likes: 0,
        comments: [],
      });

      if (insertError) {
        throw new Error(`Post save नहीं हुई: ${getErrorMessage(insertError)}`);
      }

      setTitle("");
      setBody("");
      clearFile();
      setNotice("तुम्हारी पोस्ट पब्लिश हो गई! 🎉");
      await loadPosts({ quiet: true });
    } catch (err) {
      setError(err.message || "पोस्ट पब्लिश नहीं हो सकी।");
      // Storage file को अपने-आप delete नहीं करते, क्योंकि policy अनुमति न दे सकती है।
    } finally {
      setUploading(false);
    }
  }

  async function handleLike(post) {
    if (!supabase || busyPostId) return;

    const oldLikes = post.likes || 0;
    const nextLikes = oldLikes + 1;
    setBusyPostId(post.id);
    setPosts((current) => current.map((item) =>
      item.id === post.id ? { ...item, likes: nextLikes } : item
    ));

    const { error: updateError } = await supabase
      .from("media_posts")
      .update({ likes: nextLikes })
      .eq("id", post.id);

    if (updateError) {
      setError(`Like save नहीं हुआ: ${getErrorMessage(updateError)}`);
      await loadPosts({ quiet: true });
    }
    setBusyPostId(null);
  }

  async function handleComment(post) {
    if (!supabase || busyPostId) return;

    const text = (commentDrafts[post.id] || "").trim();
    if (!text) return;

    const oldComments = Array.isArray(post.comments) ? post.comments : [];
    const nextComments = [
      ...oldComments,
      {
        id: crypto.randomUUID(),
        text,
        created_at: new Date().toISOString(),
      },
    ];

    setBusyPostId(post.id);
    const { error: commentError } = await supabase
      .from("media_posts")
      .update({ comments: nextComments })
      .eq("id", post.id);

    if (commentError) {
      setError(`Comment save नहीं हुआ: ${getErrorMessage(commentError)}`);
    } else {
      setPosts((current) => current.map((item) =>
        item.id === post.id ? { ...item, comments: nextComments } : item
      ));
      setCommentDrafts((current) => ({ ...current, [post.id]: "" }));
    }
    setBusyPostId(null);
  }

  async function handleShare(post) {
    const shareUrl = `${window.location.origin}${window.location.pathname}#post-${post.id}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: post.title || "BIRO Community",
          text: post.body || "BIRO पर यह पोस्ट देखो",
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setNotice("पोस्ट का लिंक कॉपी हो गया।");
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        setError("Share नहीं हो पाया। Browser की clipboard permission जाँचो।");
      }
    }
  }

  const visiblePosts = useMemo(() => {
    const needle = search.trim().toLowerCase();

    const filtered = posts.filter((post) => {
      const content = `${post.title || ""} ${post.body || ""} ${post.original_name || ""}`.toLowerCase();
      return (!needle || content.includes(needle)) &&
        (filter === "all" || post.media_type === filter);
    });

    return filtered.sort((a, b) => {
      if (sort === "oldest") return new Date(a.created_at) - new Date(b.created_at);
      if (sort === "liked") return (b.likes || 0) - (a.likes || 0);
      return new Date(b.created_at) - new Date(a.created_at);
    });
  }, [posts, search, filter, sort]);

  function resetFilters() {
    setSearch("");
    setFilter("all");
    setSort("newest");
  }

  return (
    <main className="id-page">
      <div className="id-ambient id-ambient-one" />
      <div className="id-ambient id-ambient-two" />

      <div className="id-shell">
        <header className="id-hero">
          <nav className="id-nav">
            <a className="id-brand" href="#biro-top" id="biro-top">
              <span className="id-brand-mark">B</span>
              <span>BIRO <i>COMMUNITY</i></span>
            </a>
            <span className="id-nav-pill"><span /> COMMUNITY SPACE</span>
          </nav>

          <div className="id-hero-grid">
            <div className="id-hero-copy">
              <span className="id-eyebrow">SHARE YOUR WORLD · DISCOVER IDEAS</span>
              <h1>Images <span>&</span><br />Documents<span className="id-title-dot">.</span></h1>
              <p>अपनी तस्वीरें, वीडियो, विचार और ज्ञान शेयर करो। एक community, अनगिनत कहानियाँ।</p>
              <a className="id-hero-cta" href="#create-post">अपनी पोस्ट बनाओ <span>↗</span></a>
            </div>
            <div className="id-hero-art" aria-hidden="true">
              <div className="id-art-orbit id-orbit-one" />
              <div className="id-art-orbit id-orbit-two" />
              <div className="id-art-glass">
                <span className="id-art-spark">✦</span>
                <span className="id-art-b">B</span>
                <span className="id-art-caption">CREATE · SHARE · INSPIRE</span>
              </div>
              <span className="id-art-tag id-art-tag-one">✧ Your ideas matter</span>
              <span className="id-art-tag id-art-tag-two">◉ Open community</span>
            </div>
          </div>

          <div className="id-hero-stats">
            <div><strong>{posts.length}</strong><span>COMMUNITY POSTS</span></div>
            <div><strong>{posts.filter((p) => p.media_type === "image").length}</strong><span>PHOTO STORIES</span></div>
            <div><strong>{posts.filter((p) => p.media_type === "video").length}</strong><span>VIDEO MOMENTS</span></div>
          </div>
        </header>

        <Notice type="error" onClose={() => setError("")}>{error}</Notice>
        <Notice type="success" onClose={() => setNotice("")}>{notice}</Notice>

        <section className="id-composer" id="create-post">
          <div className="id-section-heading">
            <div>
              <span className="id-eyebrow">YOUR NEXT STORY STARTS HERE</span>
              <h2>नई पोस्ट बनाओ<span className="id-heading-dot">.</span></h2>
              <p>कुछ लिखो, कोई फोटो जोड़ो या अपनी वीडियो शेयर करो।</p>
            </div>
            <span className="id-live-pill"><span /> PUBLIC FEED</span>
          </div>

          <form className="id-form" onSubmit={handleSubmit}>
            <label className="id-label" htmlFor="id-title">पोस्ट का टाइटल <span>वैकल्पिक</span></label>
            <input
              id="id-title"
              className="id-input"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="तुम्हारी पोस्ट का नाम..."
              maxLength={180}
            />

            <label className="id-label" htmlFor="id-body">तुम क्या शेयर करना चाहते हो?</label>
            <textarea
              id="id-body"
              className="id-textarea"
              value={body}
              onChange={(event) => setBody(event.target.value)}
              placeholder="अपनी कहानी, जानकारी या विचार लिखो..."
              rows={4}
              maxLength={10000}
            />

            <div className="id-upload-zone">
              <input
                ref={fileInputRef}
                id="id-media"
                className="id-file-input"
                type="file"
                accept="image/*,video/*,.pdf,.doc,.docx,.txt,.ppt,.pptx,.xls,.xlsx"
                onChange={handleFileChange}
              />
              <label htmlFor="id-media" className="id-file-label">
                <span className="id-upload-icon">＋</span>
                <span className="id-upload-copy">
                  <strong>फोटो, वीडियो या डॉक्यूमेंट चुनो</strong>
                  <small>वीडियो 3 मिनट तक · फ़ाइल अधिकतम 50 MB</small>
                </span>
                <span className="id-choose-button">Choose file ↗</span>
              </label>
              {file && (
                <div className="id-selected-file">
                  <span>✓</span>
                  <div><strong>{file.name}</strong><small>{formatSize(file.size)}</small></div>
                  <button type="button" onClick={clearFile}>हटाएँ ×</button>
                </div>
              )}
            </div>

            <div className="id-composer-bottom">
              <span>✦ Share responsibly with the community</span>
              <button className="id-publish-button" type="submit" disabled={uploading}>
                {uploading ? <><span className="id-spinner" /> पब्लिश हो रहा है...</> : <>↗ <span>पोस्ट पब्लिश करो</span></>}
              </button>
            </div>
          </form>
        </section>

        <section className="id-feed-section">
          <div className="id-section-heading id-feed-heading">
            <div>
              <span className="id-eyebrow">DISCOVER THE COMMUNITY</span>
              <h2>Public feed<span className="id-heading-dot">.</span></h2>
              <p>नई कहानियाँ, तस्वीरें और community के विचार।</p>
            </div>
            <button className="id-refresh" type="button" onClick={() => loadPosts({ quiet: true })} disabled={refreshing}>
              <span className={refreshing ? "id-spin-icon" : ""}>↻</span> Refresh
            </button>
          </div>

          <div className="id-feed-toolbar">
            <label className="id-search">
              <span>⌕</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="पोस्ट, टाइटल या फ़ाइल खोजो..."
                aria-label="पोस्ट खोजो"
              />
              {search && <button type="button" onClick={() => setSearch("")} aria-label="खोज साफ़ करें">×</button>}
            </label>
            <label className="id-sort">
              <span>Sort:</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                {SORTS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </label>
          </div>

          <div className="id-filter-tabs" role="group" aria-label="पोस्ट फ़िल्टर">
            {FILTERS.map((item) => (
              <button
                type="button"
                key={item.id}
                className={filter === item.id ? "active" : ""}
                onClick={() => setFilter(item.id)}
              >
                <span>{item.icon}</span> {item.label}
              </button>
            ))}
            <span className="id-results-count">{visiblePosts.length} posts</span>
          </div>

          {loading ? (
            <div className="id-state-card">
              <span className="id-spinner id-spinner-large" />
              <h3>फीड तैयार हो रही है...</h3>
              <p>BIRO community से posts लोड की जा रही हैं।</p>
            </div>
          ) : visiblePosts.length === 0 ? (
            <EmptyState search={search} filter={filter} onReset={resetFilters} />
          ) : (
            <div className="id-post-grid">
              {visiblePosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={handleLike}
                  onComment={handleComment}
                  onShare={handleShare}
                  commentValue={commentDrafts[post.id] || ""}
                  onCommentChange={(id, value) => setCommentDrafts((current) => ({ ...current, [id]: value }))}
                  busy={busyPostId === post.id}
                  onImageClick={(item) => setViewer(item)}
                />
              ))}
            </div>
          )}
        </section>

        <footer className="id-footer">
          <a className="id-footer-mark" href="#biro-top">B</a>
          <p><strong>BIRO</strong> · Ideas are better when shared.</p>
          <a href="#create-post">Create a story ↑</a>
        </footer>
      </div>

      {viewer && (
        <div className="id-viewer" role="dialog" aria-modal="true" aria-label="फुलस्क्रीन फोटो" onClick={() => setViewer(null)}>
          <button className="id-viewer-close" type="button" onClick={() => setViewer(null)} aria-label="बंद करें">×</button>
          <div className="id-viewer-content" onClick={(event) => event.stopPropagation()}>
            <img src={viewer.media_url} alt={viewer.title || "BIRO fullscreen image"} />
            {viewer.title && <p>{viewer.title}</p>}
          </div>
        </div>
      )}
    </main>
  );
}
