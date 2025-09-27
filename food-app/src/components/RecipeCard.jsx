import React from 'react';
import styles from './RecipeCard.module.css';

const RecipeCard = ({ title, publisher, image, link }) => {
  return (
    <div className={styles.card}>
      <img src={image} alt={title} className={styles.image} />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.publisher}>Publisher: {publisher}</p>
      <a href={link} target="_blank" rel="noopener noreferrer" className={styles.link}>
        View Recipe
      </a>
    </div>
  );
};

export default RecipeCard;
