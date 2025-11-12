import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

const responsive = {
    desktop: {
      breakpoint: {
        max: 3000,
        min: 1024
      },
      items: 3,
      partialVisibilityGutter: 40
    },
    mobile: {
      breakpoint: {
        max: 767,
        min: 0
      },
      items: 1,
      partialVisibilityGutter: 30
    },
    tablet: {
      breakpoint: {
        max: 1024,
        min: 768
      },
      items: 2,
      partialVisibilityGutter: 30
    }
  };


  export function SliderCustomButtonGroup({ next, previous, goToSlide, ...rest }){
    return(
        <>
            <div className="custom-btn-wrapper">
                <button onClick={() => previous()} className="cust-slider-btn prev-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 24"><path fill="#fff" d="M.16 12c0 .43.164.86.492 1.188l10.32 10.32a1.68 1.68 0 002.377-2.377l-9.132-9.13 9.131-9.132A1.68 1.68 0 1010.971.493L.651 10.813A1.675 1.675 0 00.16 12z"/></svg>
                </button>
                <button onClick={() => next()} className="cust-slider-btn next-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 24"><path fill="#fff" d="M13.84 12c0 .43-.164.86-.492 1.188l-10.32 10.32A1.68 1.68 0 01.652 21.13l9.13-9.13-9.13-9.132A1.68 1.68 0 013.029.493l10.32 10.32c.327.327.491.757.491 1.187z"/></svg>
                </button>
            </div>
        </>
    )
}

export default function FeaturedMarketplaces() {
    return (
        <>
            <section className="featured-marketplaces common-pad">
                <div className="container-center">
                    <h2 className="common-header">
                        Featured Marketplaces
                    </h2>
                    <p className="desc-text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's</p>
                    <div className="app-slider">
                        
                        <Carousel 
                             additionalTransfrom={0}
                             arrows={false}
                             autoPlaySpeed={3000}   
                             centerMode={false}
                             className=""
                            containerClass="container-padding-bottom"                         
                            customButtonGroup={<SliderCustomButtonGroup />}
                            dotListClass=""
                            draggable
                            focusOnSelect={false}
                            infinite={true}
                            itemClass=""
                            dots= {false}
                            keyBoardControl
                            minimumTouchDrag={80}
                            renderButtonGroupOutside
                            renderDotsOutside={false}
                            showDots={false}
                            sliderClass=""
                            slidesToSlide={1}
                            swipeable
                            responsive={responsive}
                            partialVisibilityGutter="22"
                        >
                            <div className="slider-item">
                                <div className="slider-wrapper pb-4">
                                    <div className="card article-card" >
                                        <div className="disp-img-box" style={{ backgroundImage: 'url(/assets/images/article-img9.png)' }}>
                                        </div>
                                        <div className="card-description">
                                            <p className="date-text">
                                                <img src="/assets/images/icon-calender-blue.svg" alt="Date" />
                                                <span>21 May 2021</span>
                                            </p>
                                            <h3 className="card-title">Top 10 most visited places in Germany</h3>
                                            <p className="card-desc">
                                                History, culture, and natural beauty perhaps best describe the essence .... <a href="/articledetails">Read More</a>
                                            </p>
                                            <div className="card-tags">
                                                <a href="#" className="card-tag">germany</a>
                                                <a href="#" className="card-tag">places</a>
                                                <a href="#" className="card-tag">mostvisitated</a>
                                            </div>
                                        </div>
                                        <div className="card-footer d-flex justify-content-between align-items-center">
                                            <div className="left-box d-flex align-items-center">
                                                <div className="inner-wrapper">
                                                    <button className="app-btn-clear action-btn">
                                                        <img src="/assets/images/icon-heart-red.svg" alt="Like" />
                                                    </button>
                                                    <span>197k</span>
                                                </div>
                                                <div className="inner-wrapper">
                                                    <button className="app-btn-clear action-btn">
                                                        <img src="/assets/images/icon-share-orange.svg" alt="Share" />
                                                    </button>
                                                    <span>Share</span>
                                                </div>
                                            </div>
                                            <div className="right-box">
                                                <button className="app-btn-clear action-btn">
                                                    <img src="/assets/images/icon-bookmark-blue.svg" alt="Bookmark" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="slider-item">
                                <div className="slider-wrapper pb-4">
                                    <div className="card article-card" >
                                        <div className="disp-img-box" style={{ backgroundImage: 'url(/assets/images/article-img10.png)' }}>
                                        </div>
                                        <div className="card-description">
                                            <p className="date-text">
                                                <img src="/assets/images/icon-calender-blue.svg" alt="Date" />
                                                <span>21 May 2021</span>
                                            </p>
                                            <h3 className="card-title">Top 10 most visited places in Germany</h3>
                                            <p className="card-desc">
                                                History, culture, and natural beauty perhaps best describe the essence .... <a href="/articledetails">Read More</a>
                                            </p>
                                            <div className="card-tags">
                                                <a href="#" className="card-tag">germany</a>
                                                <a href="#" className="card-tag">places</a>
                                                <a href="#" className="card-tag">mostvisitated</a>
                                            </div>
                                        </div>
                                        <div className="card-footer d-flex justify-content-between align-items-center">
                                            <div className="left-box d-flex align-items-center">
                                                <div className="inner-wrapper">
                                                    <button className="app-btn-clear action-btn">
                                                        <img src="/assets/images/icon-heart-red.svg" alt="Like" />
                                                    </button>
                                                    <span>197k</span>
                                                </div>
                                                <div className="inner-wrapper">
                                                    <button className="app-btn-clear action-btn">
                                                        <img src="/assets/images/icon-share-orange.svg" alt="Share" />
                                                    </button>
                                                    <span>Share</span>
                                                </div>
                                            </div>
                                            <div className="right-box">
                                                <button className="app-btn-clear action-btn">
                                                    <img src="/assets/images/icon-bookmark-blue.svg" alt="Bookmark" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="slider-item">
                                <div className="slider-wrapper pb-4">
                                    <div className="card article-card" >
                                        <div className="disp-img-box" style={{ backgroundImage: 'url(/assets/images/article-img3.png)' }}>
                                        </div>
                                        <div className="card-description">
                                            <p className="date-text">
                                                <img src="/assets/images/icon-calender-blue.svg" alt="Date" />
                                                <span>21 May 2021</span>
                                            </p>
                                            <h3 className="card-title">Top 10 affordable daily needs store in Germany</h3>
                                            <p className="card-desc">
                                                History, culture, and natural beauty perhaps best describe the essence .... <a href="/articledetails">Read More</a>
                                            </p>
                                            <div className="card-tags">
                                                <a href="#" className="card-tag">germany</a>
                                                <a href="#" className="card-tag">places</a>
                                                <a href="#" className="card-tag">mostvisitated</a>
                                            </div>
                                        </div>
                                        <div className="card-footer d-flex justify-content-between align-items-center">
                                            <div className="left-box d-flex align-items-center">
                                                <div className="inner-wrapper">
                                                    <button className="app-btn-clear action-btn">
                                                        <img src="/assets/images/icon-heart-red.svg" alt="Like" />
                                                    </button>
                                                    <span>197k</span>
                                                </div>
                                                <div className="inner-wrapper">
                                                    <button className="app-btn-clear action-btn">
                                                        <img src="/assets/images/icon-share-orange.svg" alt="Share" />
                                                    </button>
                                                    <span>Share</span>
                                                </div>
                                            </div>
                                            <div className="right-box">
                                                <button className="app-btn-clear action-btn">
                                                    <img src="/assets/images/icon-bookmark-blue.svg" alt="Bookmark" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Carousel>
                    </div>
                </div>
            </section>
        </>
    );
}

