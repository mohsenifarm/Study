import React,{ Component } from 'react';
import styles from './GameTimer.module.css';


class GameTimer extends Component {
  render(){
    return (
      <div className={`${styles.GameTimer} flex-h`}>
        00:00
      </div>
    )
  }
}

export default GameTimer;
