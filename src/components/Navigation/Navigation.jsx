import styles from './Navigation.module.css';

const Navigation = () => {
  return (
    <nav className={`${styles.navigation} container`}>
    <div className="logo">
    <img src="C:\Users\DELL\OneDrive\Documents\Desktop\React\pr2\images\Frame 2 1.png"/>
    </div>
    <ul>
    <li>Home</li>
    <li>About</li>
    <li>Contact</li>
    </ul>
    </nav>
  );
};

export default Navigation;