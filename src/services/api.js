export const fetchPosts = async (skip = 0) => {
  const res = await fetch(`https://dummyjson.com/posts?limit=10&skip=${skip}`);

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
};
