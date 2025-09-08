import * as React from 'react';
import VectorIcon from '../../../public/image/vector.svg'

export default function DetailHeader() {
  return (
    <div className='detail-header'>
        <div>
            <img src={VectorIcon}></img>
        </div>
    </div>
  );
}