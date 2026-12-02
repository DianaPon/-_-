function PostList({ posts, onDelete }) {
  if (posts.length === 0) {
    return <p>Пока нет ни одного поста...</p>;
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <div key={post.id} className="post-card">
          <h3>{post.title}</h3>
          <p className="post-date">{post.date}</p>
          <p>{post.text}</p>
          <button className="btn-danger" onClick={() => onDelete(post.id)}>
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
}

export default PostList;
