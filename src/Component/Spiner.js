import React from 'react';
import loading from './Image/loading.gif';

const Spiner = () => {
  return (
    <div className="text-center">
      <img src={loading} alt="loading" />
    </div>
  );
};

export default Spiner;
