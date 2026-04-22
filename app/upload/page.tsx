"use client";

// React hooks
import { useEffect, useState } from "react";
import PostCard from "@/components/PostCard";

export default function Upload() {
  // ================================
  // STATE
  // ================================

  // Form state (title & description)
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  // Selected file (image)
  const [file, setFile] = useState<File | null>(null);

  // Edit mode (null = new post)
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  

  // Feedback input per post
  const [feedbackInputs, setFeedbackInputs] = useState<{ [key: number]: string }>({}); 

  // Posts data
  const [posts, setPosts] = useState<
    {
      title: string;
      desc: string;
      image: string | null;
      feedbacks: string[];
      likes: number;
      liked: boolean; 
    }[]
  >([]);

  // ================================
  // LOCAL STORAGE
  // ================================

  // Load posts on page load
  useEffect(() => {
    const saved = localStorage.getItem("techflow-posts");
    if (saved) {
      setPosts(JSON.parse(saved));
    }
  }, []);

  // Save posts when they change
  useEffect(() => {
    localStorage.setItem("techflow-posts", JSON.stringify(posts));
  }, [posts]);

  // ================================
  // FUNCTIONS
  // ================================

  // Create or update a post
  const handlePost = () => {
    if (!title.trim() || !desc.trim() || !file) {
      alert("All fields are required, including media");
      return;
   }

    const imageUrl = file ? URL.createObjectURL(file) : null;

    // Edit existing post
    if (editingIndex !== null) {
      const updated = [...posts];

      updated[editingIndex] = {
        ...updated[editingIndex],
        title,
        desc,
        image: imageUrl || updated[editingIndex].image,
      };

      setPosts(updated);
      setEditingIndex(null);
    } else {
      // Create new post
      setPosts([
        ...posts,
        {
          title,
          desc,
          image: imageUrl,
          feedbacks: [],
          likes: 0,
          liked: false,
        },
      ]);
    }

    // Reset form
    setTitle("");
    setDesc("");
    setFile(null);
  };

  // Delete a post
  const handleDelete = (index: number) => {
    setPosts(posts.filter((_, i) => i !== index));
  };

  // Start editing a post
  const handleEdit = (index: number) => {
    const post = posts[index];
    setTitle(post.title);
    setDesc(post.desc);
    setEditingIndex(index);
  };

  // Add like to a post
  const handleLike = (index: number) => {
    const updated = [...posts];

    if (updated[index].liked) {
      updated[index].liked = false;
      updated[index].likes -= 1;
    } else {
      updated[index].liked = true;
      updated[index].likes += 1;
    }

    setPosts(updated);
  };

  // Add feedback to a post
  const addFeedback = (index: number) => {
    const text = feedbackInputs[index]?.trim();
    if (!text) return;

    const updated = [...posts];
    updated[index].feedbacks.push(text);

    setPosts(updated);

    setFeedbackInputs({
      ...feedbackInputs,
      [index]: "",
    });
  };

  // ================================
  // UI
  // ================================

  return (
    // Page container
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black flex justify-center py-10 px-4 text-white">
      {/* Upload card */}
      <div className="w-full max-w-md bg-zinc-900/60 backdrop-blur-md p-8 rounded-2xl border border-zinc-800">

        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-purple-500">
          Upload Your Project
        </h1>

        {/* Subtitle */}
        <p className="mt-2 text-center text-zinc-400">
          Share your engineering build with the world
        </p>

        {/* Title input */}
        <input
          type="text"
          placeholder="Project title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-6 w-full px-4 py-2 rounded bg-zinc-800"
        />

        {/* Description input */}
        <textarea
          placeholder="Project description..."
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="mt-4 w-full px-4 py-2 rounded bg-zinc-800 h-28"
        />

        {/* File input */}
        <input
          type="file"
          onChange={(e) => setFile(e.currentTarget.files?.[0] || null)}
          className="mt-4"
        />

        {/* Image preview */}
        {file && (
          <img
            src={URL.createObjectURL(file)}
            alt="preview"
            className="mt-4 w-full rounded-lg"
          />
        )}

        {/* Submit button */}
        <button
          onClick={handlePost}
          disabled={!title.trim() || !desc.trim() || !file}
          className={`mt-6 w-full py-2 rounded ${
            !title.trim() || !desc.trim() || !file
              ? "bg-zinc-600 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-700"
            }`}
       >
          Post Project
        </button>

      {/* Posts list */}
        {posts.map((post, index) => (
          <PostCard
            key={index}
            post={post}
            index={index}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
            addFeedback={addFeedback}
            handleLike={handleLike}
            feedbackInputs={feedbackInputs}
            setFeedbackInputs={setFeedbackInputs}
          />
    ))}  
      </div>
    </div>
  );
}