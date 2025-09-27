import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';
import SearchBar from './SearchBar';
import RecipeGrid from '../layout/RecipeGrid';

const Header = () => {
  return (
    <>
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.logo}>🍽️ Food Recipe</div>
        <ul className={styles.menu}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/recipes">Recipes</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </nav>
    </header>
    <SearchBar />
    <RecipeGrid />
    </>
    
  );
};

export default Header;
