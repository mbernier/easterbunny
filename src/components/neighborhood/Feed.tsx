import { useState, useCallback } from 'react';
import { posts } from '../../data/posts';
import { mascots } from '../../data/mascots';
import type { NeighborhoodPost, PostComment } from '../../types';

const categoryLabels: Record<NeighborhoodPost['category'], string> = {
  complaint: 'Complaint',
  alert: 'Alert',
  drama: 'Drama',
  lost_and_found: 'Lost & Found',
};

function getAuthorInfo(mascotId: string): { name: string; emoji: string } {
  if (mascotId === 'bunny') {
    return { name: 'The Easter Bunny', emoji: '\u{1F430}' };
  }
  const mascot = mascots.find((m) => m.id === mascotId);
  if (mascot) {
    return { name: mascot.name, emoji: mascot.imageEmoji };
  }
  return { name: 'Unknown', emoji: '\u{2753}' };
}

export default function Feed() {
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const post of posts) {
      initial[post.id] = post.likes;
    }
    return initial;
  });

  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [visibleComments, setVisibleComments] = useState<Record<string, boolean>>({});

  const handleLike = useCallback((postId: string) => {
    setLikedPosts((prev) => {
      const wasLiked = prev[postId] ?? false;
      setLikeCounts((counts) => ({
        ...counts,
        [postId]: (counts[postId] ?? 0) + (wasLiked ? -1 : 1),
      }));
      return { ...prev, [postId]: !wasLiked };
    });
  }, []);

  const toggleComments = useCallback((postId: string) => {
    setVisibleComments((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  }, []);

  return (
    <div className="feed" role="feed" aria-label="Neighborhood feed">
      {posts.map((post) => {
        const author = getAuthorInfo(post.authorMascotId);
        const liked = likedPosts[post.id] ?? false;
        const likeCount = likeCounts[post.id] ?? post.likes;
        const commentsVisible = visibleComments[post.id] ?? false;

        return (
          <article key={post.id} className="feed-post" aria-label={`Post by ${author.name}`}>
            <div className="feed-post-header">
              <span className="feed-avatar" aria-hidden="true">{author.emoji}</span>
              <div>
                <span className="feed-author">{author.name}</span>
                <span className="feed-meta">
                  {post.neighborhood} &middot; {post.postedAt}
                </span>
              </div>
              <span className={`feed-category ${post.category}`}>
                {categoryLabels[post.category]}
              </span>
            </div>

            <p className="feed-content">{post.content}</p>

            <div className="feed-actions">
              <button
                className="feed-action-btn"
                onClick={() => handleLike(post.id)}
                aria-pressed={liked}
                aria-label={`Like, ${likeCount} likes`}
              >
                {liked ? '\u{2764}\u{FE0F}' : '\u{1F90D}'} {likeCount}
              </button>

              <button
                className="feed-action-btn"
                onClick={() => toggleComments(post.id)}
                aria-expanded={commentsVisible}
                aria-label={`Comments, ${post.comments.length} comments`}
              >
                {'\u{1F4AC}'} {post.comments.length}
              </button>

              <button
                className="feed-action-btn"
                aria-label="Report to HOA"
              >
                {'\u{1F6A8}'} Report to HOA
              </button>
            </div>

            {commentsVisible && post.comments.length > 0 && (
              <div className="feed-comments" role="list" aria-label="Comments">
                {post.comments.map((comment: PostComment) => {
                  const commentAuthor = getAuthorInfo(comment.authorMascotId);
                  return (
                    <div key={comment.id} className="feed-comment" role="listitem">
                      <span className="feed-comment-author">
                        {commentAuthor.emoji} {commentAuthor.name}
                      </span>{' '}
                      {comment.content}
                    </div>
                  );
                })}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
