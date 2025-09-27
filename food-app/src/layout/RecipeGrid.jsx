import React from 'react';
import RecipeCard from '../components/RecipeCard';
import styles from './RecipeGrid.module.css';
import recipes from '../data/recipes';


const RecipeGrid = () => {
  return (
    <div className={styles.grid}>
      {recipes.map((recipe, index) => (
        <RecipeCard key={index} {...recipe} />
      ))}
    </div>
  );
};

export default RecipeGrid;
