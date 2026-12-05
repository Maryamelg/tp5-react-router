import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [articleTitle, setArticleTitle] = useState('');

  useEffect(() => {
    setArticleTitle('Chargement...');
    const timer = setTimeout(() => {
      if (id === '1') setArticleTitle('Titre du premier article');
      else if (id === '2') setArticleTitle('Titre du deuxième article');
      else setArticleTitle('Article inconnu');
    }, 500);

    return () => clearTimeout(timer);
  }, [id]);

  const handleDeleteAndRedirect = () => {
    console.log("Article supprimé !");
    navigate('/articles');
  };

  return (
    <div>
      <h2>Détail de l'article #{id}</h2>
      <h3>{articleTitle}</h3>
      <button onClick={handleDeleteAndRedirect}>Supprimer l'Article</button>
    </div>
  );
}

export default ArticleDetail;