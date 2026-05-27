import { useState, useEffect, useRef, useCallback } from "react";
import { fetchPosts } from "../services/api";
import PostCard from "./PostCard";
import SkeletonCard from "./SkeletonCard";
import ErrorMessage from "./ErrorMessage";

const LIMIT = 10;

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(true);

  const observer = useRef();

  const loadPosts = useCallback(async () => {
    if (loading) return;

    try {
      setLoading(true);
      setError("");

      const data = await fetchPosts(skip);

      setPosts((prev) => {
        const nextPosts = [...prev, ...data.posts];

        if (nextPosts.length >= data.total) {
          setHasMore(false);
        }

        return nextPosts;
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [loading, skip]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const lastPostRef = useCallback(
    (node) => {
      if (loading) return;

      if (observer.current) {
        observer.current.disconnect();
      }

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setSkip((prev) => prev + LIMIT);
        }
      });

      if (node) {
        observer.current.observe(node);
      }
    },
    [loading, hasMore],
  );

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5 px-4 py-8">
      {posts.map((post, index) => {
        if (index === posts.length - 1) {
          return (
            <div ref={lastPostRef} key={`${post.id}-${index}`}>
              <PostCard post={post} />
            </div>
          );
        }
        return <PostCard key={`${post.id}-${index}`} post={post} />;
      })}

      {loading &&
        Array.from({ length: 3 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}

      {error && <ErrorMessage message={error} />}

      {!hasMore && (
        <div className="py-6 text-center text-slate-400">
          You've reached the end...
        </div>
      )}
    </div>
  );
};

export default Feed;
