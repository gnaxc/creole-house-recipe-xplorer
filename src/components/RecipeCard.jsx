import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

export default function RecipeCard({ id, title, image }) {
  return (
    <article className="card">
      <img className="thumb" src={image} alt={title} />
      <h3 className="title">{title}</h3>
      <Link className="link" to={`/recipe/${id}`}>
        View
      </Link>
    </article>
  );
}

RecipeCard.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired
};
