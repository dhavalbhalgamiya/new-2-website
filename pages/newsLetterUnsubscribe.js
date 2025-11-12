/** @format */

import React from "react";
// import img from "../public/assets/images/111.png";
export default function NewsLetterUnsubscribe() {
  return (
    <div className="main-wrapper-unsubscribe-block">
      <div className="subscribe-content">
        <img src="/assets/images/frame.png" className="img-fluid" alt="frame" />
        <div className="content">
          <h1 className="title-subscription">Do you want to unsubscribe?</h1>
          <h2 className="sub-title">
            If you unsubscribe, You will stop reciving our weekly newsletter.
          </h2>
          <div className>
            <div className="btn-box d-flex flex-wrap justify-content-center">
              <button className="subscribe-btn app-btn-primary ">
                Unsubscribe
              </button>
              <button className="subscribe-btn app-btn-blue">Cancel</button>
            </div>
          </div>
        </div>

        {/* unsubscribe content begin */}
        {/* <div className="content">
          <h1 className="title-subscription">We are sad to see you go!</h1>
          <h2 className="sub-title">
            You have been unsubscribe and no longer here from us.
          </h2>
          <div className>
            <div className="btn-box d-flex flex-wrap justify-content-center">
              <button className="subscribe-btn app-btn-blue">Go back</button>
            </div>
          </div>
        </div> */}
        {/* unsubscribe content ends */}

        {/*Cancel content begin */}
        {/* <div className="content">
          <h1 className="title-subscription">Thanks for Staying with us!</h1>
          <h2 className="sub-title">
            You will continue reciving our weekly newsletter. Yay!
          </h2>
          <div className>
            <div className="btn-box d-flex flex-wrap justify-content-center">
              <button className="subscribe-btn app-btn-blue">Go Back</button>
            </div>
          </div>
        </div> */}
        {/*Cancel content Ends */}
      </div>
    </div>
  );
}
