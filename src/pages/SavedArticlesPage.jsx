import { useAuth } from '../context/AuthContext';
import { useArticles } from '../context/ArticlesContext';
import ArticleCard from '../components/ArticleCard';

function SavedArticlesPage() {
  const { isAuthenticated } = useAuth();
  const { getUserSavedArticles } = useArticles();

  if (!isAuthenticated) {
    return (
      <main>
        <h2>Saved Articles</h2>
        <p>Please log in to see your saved articles.</p>
      </main>
    );
  }

  const savedArticles = getUserSavedArticles();

  return (
    <main>
      <h2>Your Saved Articles</h2>

      {savedArticles.length === 0 ? (
        <p>You haven't saved any articles yet.</p>
      ) : (
        <div className="articles-grid">
          {savedArticles.map((article, index) => (
            <ArticleCard key={index} article={article} />
          ))}
        </div>
      )}
    </main>
  );
}

export default SavedArticlesPage;