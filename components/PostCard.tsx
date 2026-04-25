type Post = {
  title: string;
  desc: string;
  image: string | null;
  feedbacks: string[];
  likes: number;
  liked: boolean;
};

type Props = {
  post: Post;
  index: number;
  handleDelete: (index: number) => void;
  handleEdit: (index: number) => void;
  addFeedback: (index: number) => void;
  handleLike: (index: number) => void;
  feedbackInputs: { [key: number]: string };
  setFeedbackInputs: React.Dispatch<
    React.SetStateAction<{ [key: number]: string }>
  >;
};

export default function PostCard({
  post,
  index,
  handleDelete,
  handleEdit,
  addFeedback,
  handleLike,
  feedbackInputs,
  setFeedbackInputs,
}: Props) {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl bg-zinc-800 p-4 text-left">
      {/* Post title */}
      <h2 className="text-lg font-bold text-purple-400">{post.title}</h2>

      {/* Post description */}
      <p className="mt-2 text-sm text-zinc-300">{post.desc}</p>

      {/* Post image */}
      {post.image && (
        <img
          src={post.image}
          alt="post"
          className="mt-4 w-full rounded-lg"
        />
      )}

      {/* Feedback section */}
      <div className="mt-4">
        <input
          type="text"
          placeholder="Give feedback..."
          value={feedbackInputs[index] || ""}
          onChange={(e) =>
            setFeedbackInputs({
              ...feedbackInputs,
              [index]: e.target.value,
            })
          }
          className="w-full rounded bg-zinc-700 px-3 py-2 text-white"
        />

        <button
          onClick={() => addFeedback(index)}
          className="mt-2 text-sm text-green-400 hover:text-green-300"
        >
          Send Feedback
        </button>
      </div>

      {/* Feedback list */}
      {post.feedbacks.length > 0 ? (
        post.feedbacks.map((fb, i) => (
          <p key={i} className="mt-1 text-xs text-zinc-400">
            💬 {fb}
          </p>
        ))
      ) : (
        <p className="mt-2 text-xs text-zinc-500">No feedback yet</p>
      )}

      {/* Like section */}
      <div className="mt-4 flex items-center gap-2">
        <button
          onClick={() => handleLike(index)}
          className={`text-xl transition ${
            post.liked ? "scale-110 text-pink-500" : "text-zinc-400"
          }`}
        >
          {post.liked ? "❤️" : "🤍"}
        </button>

        <span className="text-sm text-zinc-400">{post.likes}</span>
      </div>

      {/* Post actions */}
      <div className="mt-4 flex justify-between">
        <button
          onClick={() => handleEdit(index)}
          className="text-sm text-blue-400 hover:text-blue-300"
        >
          Edit
        </button>

        <button
          onClick={() => handleDelete(index)}
          className="text-sm text-red-400 transition hover:text-red-300"
        >
          Delete
        </button>
      </div>
    </div>
  );
}