/** @format */

import React from "react";
import { Player } from "video-react";

export default function AudioDetailsTrendingView() {
  return (
    <div className="trending-block-wrapper videotrending">
      <div className="trending-artical-title-block">
        <h3 className="trending-title">Trending Articles</h3>
      </div>
      <div className="trending-artical-list-wrapper vedio-artical-list-wrapper">
        <div className="card article-card video-card ">
          <div
            className="disp-img-box"
            style={{
              backgroundImage: "url(/assets/images/audiodetails-1.svg)",
            }}
          >
            <div className="video-wrapper">
              <Player>
                <source src="https://media.w3.org/2010/05/sintel/trailer_hd.mp4" />
              </Player>
              <span className="video-time-lbl">25:35</span>
            </div>
          </div>
          <div className="card-description">
            <h3 className="card-title">
              The best legal company for your new Kita
            </h3>
          </div>
          <div className="card-footer d-flex justify-content-between align-items-center">
            <div className="left-box d-flex align-items-center">
              <div className="inner-wrapper">
                <p className="date-text mb-0">
                  <img src="/assets/images/icon-calender-blue.svg" alt="Date" />
                  <span>21 May 2021</span>
                </p>
              </div>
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
          </div>
        </div>
        <div className="card article-card video-card ">
          <div
            className="disp-img-box"
            style={{
              backgroundImage: "url(/assets/images/audiodetails-2.svg)",
            }}
          >
            <div className="video-wrapper">
              <Player>
                <source src="https://media.w3.org/2010/05/sintel/trailer_hd.mp4" />
              </Player>
              <span className="video-time-lbl">25:35</span>
            </div>
          </div>
          <div className="card-description">
            <h3 className="card-title">Preschool Child Care in Germany</h3>
          </div>
          <div className="card-footer d-flex justify-content-between align-items-center">
            <div className="left-box d-flex align-items-center">
              <div className="inner-wrapper">
                <p className="date-text mb-0">
                  <img src="/assets/images/icon-calender-blue.svg" alt="Date" />
                  <span>21 May 2021</span>
                </p>
              </div>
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
          </div>
        </div>
        <div className="card article-card video-card ">
          <div
            className="disp-img-box"
            style={{
              backgroundImage: "url(/assets/images/audiodetails-3.svg)",
            }}
          >
            <div className="video-wrapper">
              <Player>
                <source src="https://media.w3.org/2010/05/sintel/trailer_hd.mp4" />
              </Player>
              <span className="video-time-lbl">25:35</span>
            </div>
          </div>
          <div className="card-description">
            <h3 className="card-title">
              The Child Health Care System of Germany
            </h3>
          </div>
          <div className="card-footer d-flex justify-content-between align-items-center">
            <div className="left-box d-flex align-items-center">
              <div className="inner-wrapper">
                <p className="date-text mb-0">
                  <img src="/assets/images/icon-calender-blue.svg" alt="Date" />
                  <span>21 May 2021</span>
                </p>
              </div>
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
          </div>
        </div>
        <div className="card article-card video-card ">
          <div
            className="disp-img-box"
            style={{
              backgroundImage: "url(/assets/images/audiodetails-4.svg)",
            }}
          >
            <div className="video-wrapper">
              <Player>
                <source src="https://media.w3.org/2010/05/sintel/trailer_hd.mp4" />
              </Player>
              <span className="video-time-lbl">25:35</span>
            </div>
          </div>
          <div className="card-description">
            <h3 className="card-title">Preschool learning at home</h3>
          </div>
          <div className="card-footer d-flex justify-content-between align-items-center">
            <div className="left-box d-flex align-items-center">
              <div className="inner-wrapper">
                <p className="date-text mb-0">
                  <img src="/assets/images/icon-calender-blue.svg" alt="Date" />
                  <span>21 May 2021</span>
                </p>
              </div>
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
          </div>
        </div>
      </div>
    </div>
  );
}
