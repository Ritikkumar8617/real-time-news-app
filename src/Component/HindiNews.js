import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Spiner from './Spiner';
import HindiNewsItem from './HindiNewsItem';
import InfiniteScroll from 'react-infinite-scroll-component';

const HindiNews = ({ country = 'in', size = 5, category = 'top' }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [nextPage, setNextPage] = useState(null);
  const [totalResults, setTotalResults] = useState(0);

  const capitalizeFirstLetter = (string) =>
    string.charAt(0).toUpperCase() + string.slice(1);

  const apiKey = process.env.REACT_APP_HINDI_NEWS_API_KEY;

  const fetchInitialData = async () => {
    setLoading(true);
    let url = `https://newsdata.io/api/1/news?apikey=${apiKey}&language=hi&country=${country}&category=${category}&size=${size}`;
    
    try {
      let data = await fetch(url);
      let parseData = await data.json();
      if (Array.isArray(parseData.results)) {
        setArticles(parseData.results);
        setTotalResults(parseData.totalResults || 0);
        setNextPage(parseData.nextPage || null);
      } else {
        console.error("API did not return an array in 'results'");
      }
    } catch (error) {
      console.error("Error fetching news:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, [category, size, country]);

  const fetchMoreData = async () => {
    if (!nextPage) return;
    setLoading(true);

    let url = `https://newsdata.io/api/1/news?apikey=${apiKey}&language=hi&country=${country}&category=${category}&size=${size}&page=${nextPage}`;

    try {
      let data = await fetch(url);
      let parseData = await data.json();
      setArticles((prevArticles) => prevArticles.concat(parseData.results || []));
      setTotalResults(parseData.totalResults || totalResults);
      setNextPage(parseData.nextPage || null);
    } catch (error) {
      console.error("Error in fetchMoreData:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div style={{ marginTop: '90px' }}>
        <h2 className="text-center mb-4" style={{ fontWeight: 'bold' }}>
          RealNews - Top Headlines from {capitalizeFirstLetter(category)}
        </h2>
      </div>
      <br />
      {loading && <Spiner />}

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={nextPage !== null}
        loader={<Spiner />}
      >
        <div className='container'>
          <div className='row'>
            {articles.map((element) => (
              <div className='col-md-4' key={element.link}>
                <HindiNewsItem
                  titleH={element.title}
                  descriptionH={element.description?.slice(0, 300)}
                  imageUrlH={element.image_url}
                  newsUrlH={element.link}
                  authorH={element.source_id}
                  dateH={element.pubDate}
                  sourceH={element.source_name}
                />
              </div>
            ))}
          </div>
        </div>
      </InfiniteScroll>
    </>
  );
};

HindiNews.propTypes = {
  country: PropTypes.string,
  size: PropTypes.number,
  category: PropTypes.string,
};

export default HindiNews;
