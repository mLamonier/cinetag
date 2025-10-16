import { NavLink } from "react-router-dom";
import styles from "./CabecalhoLink.module.css";

function CabecalhoLink({ url, children }) {
  return (
    <NavLink
      to={url}
      className={({ isActive }) =>
        isActive ? `${styles.link} ${styles.linkAtivo}` : styles.link
      }>
      {children}
    </NavLink>
  );
}

export default CabecalhoLink;
