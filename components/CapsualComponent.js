/** @format */

import React from 'react';

export default function Capsual({ keywords }) {
  return (
    <div className='capual-list-view-wrapper'>
      <div className='capual-list-view'>
        {keywords.map((k, index) => {
          return (
            <a href='#' className='capual-element' key={index}>
              #{k}
            </a>
          );
        })}
      </div>
    </div>
  );
}
