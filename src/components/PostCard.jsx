const PostCard = ({ post }) => {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-lg">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500 text-lg font-bold">
          {post.title.charAt(0)}
        </div>

        <div>
          <h2 className="font-semibold text-white">User {post.userId}</h2>

          <p className="text-sm text-slate-400">
            @{post.title.slice(0, 10).toLowerCase().replace(/\s/g, "")}
          </p>
        </div>
      </div>

      <h3 className="mb-3 text-xl font-bold text-white">{post.title}</h3>

      <p className="mb-4 leading-relaxed text-slate-300">{post.body}</p>

      <div className="mb-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-slate-700 px-3 py-1 text-sm text-slate-300"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between text-sm text-slate-400">
        <span>❤️ {post.reactions.likes}</span>
        <span>👁️‍🗨️ {post.views}</span>
      </div>
    </div>
  );
};

export default PostCard;
