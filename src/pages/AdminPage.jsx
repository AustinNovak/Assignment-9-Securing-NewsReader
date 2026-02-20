import { useArticles } from '../context/ArticlesContext';
import ArticleCard from '../components/ArticleCard';

function AdminPage() {
  const { getAllUserArticles } = useArticles();
  const allUserArticles = getAllUserArticles();

  const usernames = Object.keys(allUserArticles);

  return (
    <main>
      <h2>Admin Dashboard</h2>

      {usernames.length === 0 ? (
        <p>No saved articles from any users yet.</p>
      ) : (
        usernames.map((username) => (
          <div key={username} style={{ marginBottom: '40px' }}>
            <h3>{username}'s Saved Articles</h3>

            <div className="articles-grid">
              {allUserArticles[username].map((article, index) => (
                <ArticleCard key={index} article={article} />
              ))}
            </div>
          </div>
        ))
      )}
    </main>
  );
}

export default AdminPage;