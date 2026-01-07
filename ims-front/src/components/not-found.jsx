import { useNavigate } from 'react-router-dom';
import '../App.css';

export default function NotFound() {
  const navigate = useNavigate(); // programmatic navigate between routes
  return (
    <div>
      <h2>404 - Not Found</h2>
      <p>The page you are looking for does not exist.</p>

      <p className="textblock">This page demonstrates the use of a fallback route for
        handling non-existent pages in the web application.</p>
      <button onClick={() => navigate('/')}>Go Back Home</button>
    </div>
  );
}