import React from 'react';

const NewsIteam = ({ titleH, descriptionH, imageUrlH, newsUrlH, authorH, dateH, sourceH }) => {
  return (
    <div>
      <div className="card">
        <span className="position-absolute top-0 translate-middle badge rounded-pill bg-danger" style={{ left: '90%', zIndex: '1', marginTop: '5px' }}>
          {sourceH}
        </span>
        <img src={imageUrlH} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">{titleH}</h5>
          <p className="card-text">{descriptionH}</p>
          <p className="card-text">
            <small className="text-muted">
              By {!authorH ? "Unknown" : authorH} on {new Date(dateH).toGMTString()}
            </small>
          </p>
          <a
            rel="noreferrer"
            href={newsUrlH}
            target="_blank"
            className="btn btn-sm btn-dark"
          >
            Read More
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsIteam;
