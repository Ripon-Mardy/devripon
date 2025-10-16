import React from "react";

// get posts
async function getPosts() {
  const res = await fetch("https://dummyjson.com/posts", {
    // next: { revalidate: 10 },
  });
  const data = await res.json();
  return data?.posts || [];
}

const posts = async () => {
  const posts = await getPosts();
  console.log('posts', posts)
  return (
    <div>
      <h1 className="text-3xl font-bold">posts</h1>
      <div>

        {posts.map((item, index) => (
           <div key={index}>
            <p> {item?.title} </p>
           </div>
        ))}
        
      </div>
    </div>
  );
};

export default posts;
