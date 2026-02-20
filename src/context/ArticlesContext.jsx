import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const ArticlesContext = createContext(null);

export function useArticles() {
  return useContext(ArticlesContext);
}

export function ArticlesProvider({ children }) {
  const { user } = useAuth();
  const [savedByUser, setSavedByUser] = useState({});

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('userSavedArticles');
    if (stored) {
      setSavedByUser(JSON.parse(stored));
    }
  }, []);

  // Save to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('userSavedArticles', JSON.stringify(savedByUser));
  }, [savedByUser]);

  const saveArticle = (article) => {
    if (!user) return;

    setSavedByUser((prev) => {
      const userArticles = prev[user.username] || [];

      const alreadySaved = userArticles.some(
        (a) => a.url === article.url
      );

      if (alreadySaved) return prev;

      return {
        ...prev,
        [user.username]: [...userArticles, article],
      };
    });
  };

  const removeArticle = (articleUrl) => {
    if (!user) return;

    setSavedByUser((prev) => ({
      ...prev,
      [user.username]: (prev[user.username] || []).filter(
        (a) => a.url !== articleUrl
      ),
    }));
  };

  const getUserSavedArticles = () => {
    if (!user) return [];
    return savedByUser[user.username] || [];
  };

  const isArticleSaved = (articleUrl) => {
    if (!user) return false;
    return (savedByUser[user.username] || []).some(
      (a) => a.url === articleUrl
    );
  };

  const getAllUserArticles = () => {
    return savedByUser;
  };

  return (
    <ArticlesContext.Provider
      value={{
        saveArticle,
        removeArticle,
        getUserSavedArticles,
        isArticleSaved,
        getAllUserArticles,
      }}
    >
      {children}
    </ArticlesContext.Provider>
  );
}