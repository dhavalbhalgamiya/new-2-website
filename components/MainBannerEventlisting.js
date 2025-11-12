import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

const responsive = {
    desktop: {
        breakpoint: {
            max: 3000,
            min: 0,
        },
        items: 1,
        partialVisibilityGutter: 14,
    },
};
export default function MainBannerEventlisting() {
    return (
        <>
            <section className="main-banner infoguide-banner">
                <div className="container-full banner-DesktopView">
                    <div className="banner-row d-flex">
                        <div className="banner-col right-col flex-row">
                            <div className="inner-wrapper first-box">
                                <div className="banner-box" style={{ backgroundImage: `url(/assets/images/banner-image10.png)` }}></div>
                            </div>
                            <div className="inner-wrapper second-box">
                                <div className="banner-box" style={{ backgroundImage: `url(/assets/images/banner-image11.png)` }}></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='container-full banner-MobileView'>
                    <div className='app-slider'>
                        <Carousel
                            additionalTransfrom={0}
                            arrows={false}
                            autoPlaySpeed={3000}
                            centerMode={false}
                            className=''
                            containerClass='container-padding-bottom'
                            dotListClass=''
                            draggable
                            focusOnSelect={false}
                            infinite={true}
                            itemClass=''
                            keyBoardControl
                            minimumTouchDrag={80}
                            renderButtonGroupOutside
                            renderDotsOutside={false}
                            showDots={true}
                            sliderClass=''
                            slidesToSlide={1}
                            swipeable
                            responsive={responsive}
                            partialVisibilityGutter='10'
                        >
                            <div className='slider-item' >
                                <div className='banner-row d-flex'>
                                    <div className='banner-col left-col'>
                                        <div className='inner-wrapper first-box'>
                                        <div className="banner-box" style={{ backgroundImage: `url(/assets/images/banner-image10.png)` }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='slider-item' >
                                <div className='banner-row d-flex'>
                                    <div className='banner-col left-col'>
                                        <div className='inner-wrapper first-box'>
                                        <div className="banner-box" style={{ backgroundImage: `url(/assets/images/banner-image11.png)` }}></div>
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