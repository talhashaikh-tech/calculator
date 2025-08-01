import { useState } from 'react';
import styles from './App.module.css';
import ButtonsContainer from './components/ButtonsContainer';
import Heading from './components/Heading';
import Display from './components/Display';
function App() {
  const [calVal, setCalval] = useState("");
  const onButtonclick = (buttonText) =>{
    if(buttonText === 'C'){
        setCalval("")
    }
    else if(buttonText === '='){
      const result = eval(calVal);
      setCalval(result)
    }
    else if(buttonText === 'Backspace'){
      const newDisplayValue = calVal.slice(0, -1);
      setCalval(newDisplayValue);
    }

    else{
      const newDisplayValue = calVal + buttonText;
      setCalval(newDisplayValue);
    }
  } 


  return (
    
    <div className={styles.calculator}>
     <h1 className={styles.heading}>Calculator</h1>
      <Display displayValue={calVal}></Display>
      <ButtonsContainer onButtonclick={onButtonclick}></ButtonsContainer>
    </div>
  )
}
export default App
