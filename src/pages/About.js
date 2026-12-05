import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  const retourAccueil = () => {
    navigate('/');
  };

  return (
    <div>
      <h1>À Propos</h1>
      <button onClick={retourAccueil}>Retour à l'accueil</button>
    </div>
  );
}

export default About;