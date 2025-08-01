import styles from "./ButtonsContainer.module.css"
import { IoBackspaceOutline } from "react-icons/io5";
import React from 'react';
const ButtonsContainer = ({ onButtonclick }) => {
  const backspace = () => {
    onButtonclick('Backspace');
  };
  const buttonNames = ['C', '1', '2', '+', '3', '4', '-', '5', '6', '*', '7', '8', '/', '9', '0', '=', '.',];
  return <div className={styles.buttonContainer}>
    {buttonNames.map((buttonName) => <button className={styles.button}
      onClick={() => onButtonclick(buttonName)}>{buttonName}</button>)}
    <button className={styles.button} onClick={backspace}><IoBackspaceOutline /></button>
  </div>
}

export default ButtonsContainer;