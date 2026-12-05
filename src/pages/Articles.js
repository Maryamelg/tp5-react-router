import { Link } from 'react-router-dom';

function Articles() {
  return (
    <div>
      <h1>Liste des articles</h1>
      <Link to="/articles/1">Article 1</Link>
      <br />
      <Link to="/articles/2">Article 2</Link>
    </div>
  );
}

export default Articles;