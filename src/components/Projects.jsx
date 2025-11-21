

import React from 'react';

const PortfolioCard = () => {
  const works = [
    {
      image: 'images/works/work1.jpg',
      type: 'photo',
      title: 'Motorcycle Helmet',
      category: 'Photo'
    },
    {
      image: 'images/works/work2.jpg',
      type: 'video',
      title: 'Minimalism Shapes',
      category: 'Video',
      videoUrl: 'https://vimeo.com/97102654'
    },
    {
      image: 'images/works/work3.jpg',
      type: 'music',
      title: 'Staircase',
      category: 'Music',
      musicUrl: 'https://w.soundcloud.com/player/?visual=true&url=http%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F221650664&show_artwork=true'
    },
    {
      image: 'images/works/work4.jpg',
      type: 'design',
      title: 'Mobile Application',
      category: 'Design',
      popupId: 'popup-1'
    },
    {
      image: 'images/works/work5.jpg',
      type: 'photo',
      title: 'Gereal Travels',
      category: 'Photo'
    },
    {
      image: 'images/works/work8.jpg',
      type: 'music',
      title: 'Daylight Entrance',
      category: 'Music',
      musicUrl: 'https://w.soundcloud.com/player/?visual=true&url=http%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F221650664&show_artwork=true'
    },
    {
      image: 'images/works/work6.jpg',
      type: 'video',
      title: 'Architecture',
      category: 'Video',
      videoUrl: 'https://vimeo.com/97102654'
    },
    {
      image: 'images/works/work7.jpg',
      type: 'design',
      title: 'Social Website',
      category: 'Design',
      popupId: 'popup-2'
    }
  ];

  const handleFilter = (filterType) => {
    // Filter logic would be implemented here
    console.log('Filtering by:', filterType);
  };

  return (
    <div className="card-inner" id="portfolio-card">
      <div className="row card-container">

        <div className="card-wrap col col-m-12 col-t-12 col-d-8 col-d-lg-6" data-simplebar>

          {/* Work Image */}
          <div className="card-image col col-m-12 col-t-12 col-d-4 col-d-lg-6" style={{backgroundImage: 'url(images/profile3.jpg)'}}></div>

          {/* Inner Top */}
          <div className="content inner-top">
            <div className="row">
              <div className="col col-m-12 col-t-12 col-d-12 col-d-lg-12">
                <div className="title-bg">Portfolio</div>
              </div>
            </div>
          </div>

          {/* Works */}
          <div className="content works">
            <div className="row">
              <div className="col col-m-12 col-t-5 col-d-5 col-d-lg-5">

                {/* title */}
                <div className="title"><span>My</span> Portfolio</div>

              </div>
              <div className="col col-m-12 col-t-7 col-d-7 col-d-lg-7">

                {/* filters */}
                <div className="filter-menu filter-button-group">
                  <div className="f_btn active">
                    <label><input type="radio" name="fl_radio" value="grid-item" onChange={() => handleFilter('all')} />All</label>
                  </div>
                  <div className="f_btn">
                    <label><input type="radio" name="fl_radio" value="photo" onChange={() => handleFilter('photo')} />Photo</label>
                  </div>
                  <div className="f_btn">
                    <label><input type="radio" name="fl_radio" value="video" onChange={() => handleFilter('video')} />Video</label>
                  </div>
                  <div className="f_btn">
                    <label><input type="radio" name="fl_radio" value="music" onChange={() => handleFilter('music')} />Music</label>
                  </div>
                  <div className="f_btn">
                    <label><input type="radio" name="fl_radio" value="design" onChange={() => handleFilter('design')} />Design</label>
                  </div>
                </div>

              </div>
            </div>

            {/* work items */}
            <div className="row grid-items">
              {works.map((work, index) => (
                <div key={index} className={`col col-m-12 col-t-6 col-d-6 col-d-lg-6 grid-item ${work.type}`}>
                  <div className="box-item card-box">
                    <div className="image">
                      {work.type === 'video' ? (
                        <a href={work.videoUrl} className="has-popup-video">
                          <img src={work.image} alt="" />
                          <span className="info">
                            <span className="icon la la-video-camera"></span>
                          </span>
                        </a>
                      ) : work.type === 'music' ? (
                        <a href={work.musicUrl} className="has-popup-music">
                          <img src={work.image} alt="" />
                          <span className="info">
                            <span className="icon la la-music"></span>
                          </span>
                        </a>
                      ) : work.type === 'design' ? (
                        <a href={`#${work.popupId}`} className="has-popup-media">
                          <img src={work.image} alt="" />
                          <span className="info">
                            <span className="icon la la-image"></span>
                          </span>
                        </a>
                      ) : (
                        <a href={work.image} className="has-popup-image">
                          <img src={work.image} alt="" />
                          <span className="info">
                            <span className="icon la la-camera-retro"></span>
                          </span>
                        </a>
                      )}
                    </div>
                    <div className="desc">
                      <a href={work.type === 'video' ? work.videoUrl : work.type === 'music' ? work.musicUrl : work.type === 'design' ? `#${work.popupId}` : work.image} className={`name ${work.type === 'video' ? 'has-popup-video' : work.type === 'music' ? 'has-popup-music' : work.type === 'design' ? 'has-popup-media' : 'has-popup-image'}`}>
                        {work.title}
                      </a>
                      <div className="category">{work.category}</div>
                    </div>
                    {work.popupId && (
                      <div id={work.popupId} className="popup-box mfp-fade mfp-hide">
                        <div className="content">
                          <div className="image">
                            <img src={work.image} alt="" />
                          </div>
                          <div className="desc">
                            <div className="post-box">
                              <h1>{work.title}</h1>
                              <div className="blog-detail">{work.category}</div>
                              <div className="blog-content">
                                <p>
                                  So striking at of to welcomed resolved. Northward by described up household therefore
                                  attention. Excellence decisively nay man yet impression for contrasted remarkably.
                                </p>
                                <p>
                                  Forfeited you engrossed but gay sometimes explained. Another as studied it to evident.
                                  Merry sense given he be arise. Conduct at an replied removal an amongst. Remaining
                                  determine few her two cordially admitting old.
                                </p>
                                <blockquote>
                                  Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia
                                  Curae; Pellentesque suscipit.
                                </blockquote>
                                <p>
                                  Tiled say decay spoil now walls meant house. My mr interest thoughts screened of outweigh
                                  removing. Evening society musical besides inhabit ye my. Lose hill well up will he over on.
                                  Increasing sufficient everything men him admiration unpleasing sex.
                                </p>
                                <ul className="list-style">
                                  <li>Greatest properly off ham exercise all.</li>
                                  <li>Unsatiable invitation its possession nor off.</li>
                                  <li>All difficulty estimating unreserved increasing the solicitude.</li>
                                </ul>
                                <p>
                                  Unpleasant astonished an diminution up partiality. Noisy an their of meant. Death means
                                  up civil do an offer wound of.
                                </p>
                              </div>
                              <a href="#" className="button">
                                <span className="text">View Project</span>
                                <span className="arrow"></span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioCard;
