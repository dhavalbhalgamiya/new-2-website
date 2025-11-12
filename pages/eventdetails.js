/** @format */

import React, { useState } from "react";
import {
  FacebookShareButton,
  FacebookIcon,
  LinkedinShareButton,
  LinkedinIcon,
  TwitterShareButton,
  TwitterIcon,
  WhatsappShareButton,
  WhatsappIcon,
  EmailShareButton,
  EmailIcon,
} from "react-share";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { Player } from "video-react";
import Slider from "react-slick";
import {
  Button,
  Form,
  FormGroup,
  Label,
  Input,
  FormText,
  Collapse,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";

import { getTranslations } from "../redux/actions/translations/index";
import MainHeader from "../components/MainHeader";
import MainFooter from "../components/MainFooter";
import CommentView from "../components/CommentComponent";
import LeaveComment from "../components/LeaveComment";

export default function eventdetails({ translateKeys }) {
  var settings = {
    className: "center",
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    speed: 500,
    dots: true,
  };
  const [showCommentView, setShowCommentView] = useState(true);
  const [accordCollapse, setaccordCollapse] = useState(true);
  const [accordCollapse1, setaccordCollapse1] = useState(false);
  const [accordCollapse2, setaccordCollapse2] = useState(false);

  const [modal, setModal] = useState(false);

  const toggle = () => setModal(!modal);

  return (
    <>
      <div className="main-wrapper artical-details event-details">
        <MainHeader translateKeys={translateKeys} />
        <section className="content-body unselectable">
          {/* BEGIN: page header */}
          <div>
            <ul className="breadcum-list">
              <li className="breadcum">
                <span className="tx-cl1 mb-0">Home</span>
              </li>
              <li className="breadcum active">
                <span className="tx-cl1 mb-0">Events &#38; Workshop</span>
              </li>
            </ul>
          </div>
          <div className="mat-title common-structure flex-wrap">
            <div className="left-portion mr-auto">
              <h1 className="mattitle-header mb-2">
                Indian Musical Night
                <svg
                  class="premium-label"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 28 28"
                >
                  <circle cx="14" cy="14" r="14" fill="#F58634"></circle>
                  <path
                    fill="#fff"
                    d="M19.85 19.375H8.15c-.248 0-.45.183-.45.406v.813c0 .223.202.406.45.406h11.7c.247 0 .45-.183.45-.406v-.813c0-.223-.203-.406-.45-.406zm1.8-8.125c-.745 0-1.35.546-1.35 1.219 0 .18.045.348.124.503l-2.037 1.101c-.433.234-.992.102-1.243-.294l-2.292-3.62c.301-.224.498-.56.498-.94C15.35 8.546 14.745 8 14 8c-.745 0-1.35.546-1.35 1.219 0 .38.197.716.498.94l-2.292 3.62c-.25.396-.813.528-1.243.294l-2.034-1.101c.076-.153.124-.323.124-.503 0-.673-.605-1.219-1.35-1.219-.745 0-1.353.546-1.353 1.219s.605 1.219 1.35 1.219c.073 0 .146-.01.217-.02L8.6 18.562h10.8l2.033-4.896c.07.01.144.02.217.02.745 0 1.35-.545 1.35-1.218 0-.673-.605-1.219-1.35-1.219z"
                  ></path>
                </svg>
              </h1>
            </div>
            <div className="right-box ">
              <div className="artical-list-action mb-2">
                <div className="inner-wrapper ml-0">
                  <button className={`app-btn-clear action-btn like-btn `}>
                    {/* <img src='/assets/images/heart.svg' alt='Like' /> */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19">
                      <path
                        fill="#FFF"
                        d="M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z"
                      />
                      <path
                        fill="#E3261A"
                        d="M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z"
                      />
                    </svg>
                  </button>
                  <span>197k</span>
                </div>
                <div className="inner-wrapper sharetooltip-wrapper">
                  <button className="app-btn-clear action-btn">
                    <img
                      src="/assets/images/icon-share-orange.svg"
                      alt="Share"
                    />
                  </button>
                  <div className="share-tooltip">
                    <div className="tooltip-inner-wrapper">
                      <EmailShareButton url="#">
                        <EmailIcon size={20} round />
                      </EmailShareButton>
                      <WhatsappShareButton url="#">
                        <WhatsappIcon size={20} round />
                      </WhatsappShareButton>
                      <LinkedinShareButton url="#">
                        <LinkedinIcon size={20} round />
                      </LinkedinShareButton>
                      <FacebookShareButton url="#">
                        <FacebookIcon size={20} round />
                      </FacebookShareButton>
                      <TwitterShareButton url="#">
                        <TwitterIcon size={20} round />
                      </TwitterShareButton>
                      <CopyToClipboard>
                        <a className="copy-link-btn">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                          >
                            <path fill="none" d="M0 0h24v24H0z" />
                            <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z" />
                          </svg>
                        </a>
                      </CopyToClipboard>
                    </div>
                  </div>
                  <span>Share</span>
                </div>
                <div className="inner-wrapper">
                  <button className="app-btn-clear action-btn bookmark-btn ">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 24">
                      <g fill="#FFF">
                        <path d="M1.17 23.94l.18.06H0V0h1.49c-.5 0-.9.4-.9.9v22.2c0 .38.24.72.58.84zM20 0v24h-1.49l.181-.01.13-.04a.91.91 0 00.59-.851V.9c0-.5-.4-.9-.9-.9H20z" />
                        <path d="M19.41.9v22.2a.91.91 0 01-.59.851l-.13.04-.18.009c-.27 0-.52-.12-.689-.33L10 14.41l-7.82 9.27c-.17.2-.42.32-.69.32h-.14l-.18-.06a.893.893 0 01-.58-.841V.9c0-.5.4-.9.9-.9h17.02c.5 0 .9.4.9.9z" />
                      </g>
                      <path
                        fill="#0095DA"
                        d="M18.51 0H1.49c-.5 0-.9.4-.9.9v22.2c0 .381.24.721.58.841l.18.059h.14c.27 0 .52-.12.69-.32L10 14.41l7.82 9.26c.17.21.42.33.69.33l.181-.01.13-.04a.91.91 0 00.59-.851V.9a.898.898 0 00-.901-.9zm-.6 21.46L10 12.08l-7.91 9.38V1.5h15.82v19.96z"
                      />
                    </svg>
                  </button>
                  <span>Bookmark</span>
                </div>
              </div>
            </div>
          </div>
          {/* END: page header */}
          <div className="main-content-block common-structure align-items-start flex-wrap my-5">
            <div className="left-portion">
              {/* BEGIN: event slide */}
              <div className="res-container w-100 overflow-hidden ">
                <div className="app-slider">
                  <Slider {...settings}>
                    <div className="slider-item">
                      <div className="article-card event-card">
                        <div
                          className="event-img-box"
                          style={{
                            backgroundImage: `url(/assets/images/eventimg-big-1.png)`,
                          }}
                        >
                          <label class="event-cate-label label-black">
                            In-Person
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="slider-item">
                      <div className="article-card event-card">
                        <div
                          className="event-img-box"
                          style={{
                            backgroundImage: `url(/assets/images/eventimg-big-1.png)`,
                          }}
                        >
                          <label class="event-cate-label label-black">
                            In-Person
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="slider-item">
                      <div className="article-card event-card">
                        <div
                          className="event-img-box"
                          style={{
                            backgroundImage: `url(/assets/images/eventimg-big-1.png)`,
                          }}
                        >
                          <label class="event-cate-label label-black">
                            In-Person
                          </label>
                        </div>
                      </div>
                    </div>
                  </Slider>
                </div>
              </div>
              {/* END: event slide */}
              {/* BEGIN: Event Details */}
              <h2 className="section-title">Event Details</h2>
              <p className="sec-desc-text mb-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled.
              </p>
              <ul className="list-unstyled cust-bullet-list ">
                <li>Lorem Ipsum is simply dummy text </li>
                <li>
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting
                </li>
                <li>Lorem Ipsum is simply dummy text </li>
                <li>
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting
                </li>
              </ul>
              <div className="capual-list-view-wrapper">
                <div className="capual-list-view mb-0">
                  <a href="#" className="capual-element">
                    #germany
                  </a>
                  <a href="#" className="capual-element">
                    #dance
                  </a>
                  <a href="#" className="capual-element">
                    #consrt
                  </a>
                  <a href="#" className="capual-element">
                    #liveevent
                  </a>
                </div>
              </div>
              {/* END: Event Details */}

              <hr className="section-devider" />
              {/* BEGIN: Download Ticket */}
              <h2 className="section-title mb-4">Download Ticket</h2>
              <div class="media app-media">
                <div className="icon-box mr-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 36 34"
                  >
                    <path
                      fill="#fff"
                      d="M34.886 25.713c-1.225-2.39-6.586-3.912-11.32-4.201a68.335 68.335 0 01-1.307-1.564c-4.069-5.03-5.716-12.339-6.331-16.21a46.72 46.72 0 00-.222-2.011c-.054-.405-.17-1.248-.98-1.248-.26 0-.51.12-.69.335-.288.357-.245.74-.194 1.184.058.508.145 1.188.268 1.964.347 3.931.51 11.416-2.288 17.362-.292.62-.583 1.215-.872 1.782C5.714 24.753 1.488 27.69.87 30.126c-.224.882-.03 1.727.55 2.381.673.761 1.469 1.147 2.364 1.147 2.477 0 5.301-2.984 8.393-8.864a24.77 24.77 0 014.065-.809 40.809 40.809 0 001.86-.259c1.41-.235 3.007-.33 4.647-.272 3.796 4.267 6.9 6.43 9.226 6.43 1.249-.001 2.283-.66 2.91-1.854.386-.74.388-1.562.002-2.313zM3.782 31.677c-.388 0-.719-.17-1.043-.537-.133-.15-.162-.278-.107-.49.319-1.254 3-3.404 6.917-4.965-2.214 3.777-4.332 5.992-5.767 5.992zM17.82 21.77c-.486.081-1.276.192-1.764.247-.888.095-1.8.246-2.721.45l.115-.245c1.372-2.915 2.223-6.41 2.537-10.417 1.259 3.81 2.901 6.979 4.895 9.444.058.073.12.147.178.222-1.15.03-2.237.132-3.24.299zm15.47 5.284c-.304.582-.736.852-1.355.852-1.454 0-3.69-1.488-6.366-4.216 4.142.562 7.174 1.917 7.719 2.98.078.154.078.236.001.384z"
                    />
                  </svg>
                </div>
                <div className="media-body">
                  <h5 className="mt-0">
                    <a href="#" title="Event_Name_Ticket.pdf">
                      Event_Name_Ticket.pdf
                    </a>
                  </h5>
                  <p> Booked On 23.08.2021 </p>
                </div>
              </div>
              {/* END: Download Ticket */}
              <hr className="section-devider" />
              {/* BEGIN: film week Preview  */}
              <h2 class="section-title mb-4"> Film Week Preview </h2>
              <div className="banner-image-wrapper ct-player-bl pt-0">
                {/* <img src="/assets/images/mask-group.png" alt="Date" /> */}
                <div className="ct-video-box my-0">
                  <div
                    className="disp-img-box "
                    style={{
                      backgroundImage: "url(/assets/images/111.png)",
                    }}
                  >
                    <div className="video-wrapper videobg-50">
                      <Player>
                        <source src="https://media.w3.org/2010/05/sintel/trailer_hd.mp4" />
                      </Player>
                      {/* <React.Fragment>
                    <ModalVideo channel='youtube' autoplay isOpen={isOpen} videoId="L61p2uyiMSo" onClose={() => setOpen(false)} />

                    <button className="btn-primary" onClick={()=> setOpen(true)}>VIEW DEMO</button>
                  </React.Fragment> */}
                      <span class="video-time-lbl">25:35</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="capual-list-view-wrapper">
                <div class="capual-list-view">
                  <a href="#" class="capual-element">
                    #cleaning
                  </a>
                  <a href="#" class="capual-element">
                    #insurance
                  </a>
                  <a href="#" class="capual-element">
                    #ophthalmologist
                  </a>
                </div>
              </div>
              {/* END: film week Preview  */}
              <hr className="section-devider" />
              {/* BEGIN: Bronz Package Content */}
              <h2 className="section-title mb-4">Bronz Package Content</h2>
              <div class="media app-media packageinfo-media">
                <div className="icon-box mr-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 8.458 40.001 25.027"
                  >
                    <path
                      fill="#FFF"
                      d="M28.603 11.375v19.193c-.002 1.611-1.245 2.915-2.778 2.917H2.778C1.244 33.483.002 32.18 0 30.568V11.375c.002-1.61 1.244-2.915 2.778-2.917h23.046c1.533.002 2.777 1.307 2.779 2.917zm1.852 5.665v7.927l9.546 5.473V11.567l-9.546 5.473z"
                    />
                  </svg>
                </div>
                <div className="media-body">
                  <h5 className="mt-0">
                    <a href="#" title="Event_Name_Ticket.pdf">
                      Event_Name_Ticket.pdf
                    </a>
                  </h5>
                  <p className="video-imfo">
                    <svg
                      className="list-icon"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 22 23"
                    >
                      <path
                        fill="#0095DA"
                        d="M5.817 5.21V.924c0-.39.309-.707.689-.707s.689.316.689.707V5.21c0 .39-.309.707-.689.707s-.689-.317-.689-.707zm9.677.707c.38 0 .688-.316.688-.707V.924a.699.699 0 00-.688-.707.698.698 0 00-.689.707V5.21c0 .39.308.707.689.707zM1.045 19.769c0 1.661 1.318 3.014 2.938 3.014h14.034c1.62 0 2.938-1.353 2.938-3.014V10.02H1.045v9.749zM18.018 2.361h-.457V5.21c0 1.169-.927 2.12-2.066 2.12s-2.066-.951-2.066-2.12V2.36H8.573v2.85c0 1.168-.927 2.12-2.066 2.12-1.14 0-2.067-.951-2.067-2.12V2.36h-.457c-1.62 0-2.938 1.352-2.938 3.014v3.232h19.91V5.375c0-1.663-1.317-3.014-2.937-3.014z"
                      />
                    </svg>
                    <a href="#">
                      Streaming from 21 May 2021 (13:00) to 24 May 2021 (12:59)
                    </a>
                  </p>
                </div>
                <button className="app-btn-primary action-btn">Join Now</button>
              </div>
              {/* END: Bronz Package Content */}
              <hr className="section-devider" />
              {/* BEGIN: Bronz Offer Includes */}
              <h2 className="section-title mb-4">Bronz Offer Includes</h2>
              <div className="app-media-list">
                <div class="media app-media video-info-media">
                  <div
                    className="icon-box video-thumb mr-3"
                    style={{
                      backgroundImage: `url(/assets/images/video-thumb-img1.png)`,
                    }}
                  >
                    <span className="time-label">01:03:12</span>
                  </div>
                  <div className="media-body">
                    <h5 className="mt-0">Film-1 Name</h5>
                    <h6 className="event-card-content">
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry.
                    </h6>
                    <p className="link" onClick={toggle}>
                      Read more & Watch Priview
                    </p>
                    <p className="video-imfo">
                      <svg
                        className="list-icon"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 22 23"
                      >
                        <path
                          fill="#0095DA"
                          d="M5.817 5.21V.924c0-.39.309-.707.689-.707s.689.316.689.707V5.21c0 .39-.309.707-.689.707s-.689-.317-.689-.707zm9.677.707c.38 0 .688-.316.688-.707V.924a.699.699 0 00-.688-.707.698.698 0 00-.689.707V5.21c0 .39.308.707.689.707zM1.045 19.769c0 1.661 1.318 3.014 2.938 3.014h14.034c1.62 0 2.938-1.353 2.938-3.014V10.02H1.045v9.749zM18.018 2.361h-.457V5.21c0 1.169-.927 2.12-2.066 2.12s-2.066-.951-2.066-2.12V2.36H8.573v2.85c0 1.168-.927 2.12-2.066 2.12-1.14 0-2.067-.951-2.067-2.12V2.36h-.457c-1.62 0-2.938 1.352-2.938 3.014v3.232h19.91V5.375c0-1.663-1.317-3.014-2.937-3.014z"
                        />
                      </svg>
                      <a href="#">
                        Streaming from 21 May 2021 (13:00) to 24 May 2021
                        (12:59)
                      </a>
                    </p>
                  </div>
                  <button className="btn play-btn active">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 17 22"
                    >
                      <path
                        fill="#fff"
                        d="M15.305 8.957L3.085.591C2.52.205 1.952 0 1.479 0 .565 0 0 .733 0 1.96v18.082C0 21.268.565 22 1.476 22c.473 0 1.033-.205 1.599-.593L15.3 13.042c.786-.54 1.221-1.264 1.221-2.043 0-.778-.43-1.503-1.217-2.042z"
                      />
                    </svg>
                  </button>
                </div>
                <div class="media app-media video-info-media">
                  <div
                    className="icon-box video-thumb mr-3"
                    style={{
                      backgroundImage: `url(/assets/images/video-thumb-img2.png)`,
                    }}
                  >
                    <span className="time-label">01:03:12</span>
                  </div>
                  <div className="media-body">
                    <h5 className="mt-0">Film-1 Name</h5>
                    <h6 className="event-card-content">
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry.
                    </h6>
                    <p className="link" onClick={toggle}>
                      Read more & Watch Priview
                    </p>
                    <p className="video-imfo">
                      <svg
                        className="list-icon"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 22 23"
                      >
                        <path
                          fill="#0095DA"
                          d="M5.817 5.21V.924c0-.39.309-.707.689-.707s.689.316.689.707V5.21c0 .39-.309.707-.689.707s-.689-.317-.689-.707zm9.677.707c.38 0 .688-.316.688-.707V.924a.699.699 0 00-.688-.707.698.698 0 00-.689.707V5.21c0 .39.308.707.689.707zM1.045 19.769c0 1.661 1.318 3.014 2.938 3.014h14.034c1.62 0 2.938-1.353 2.938-3.014V10.02H1.045v9.749zM18.018 2.361h-.457V5.21c0 1.169-.927 2.12-2.066 2.12s-2.066-.951-2.066-2.12V2.36H8.573v2.85c0 1.168-.927 2.12-2.066 2.12-1.14 0-2.067-.951-2.067-2.12V2.36h-.457c-1.62 0-2.938 1.352-2.938 3.014v3.232h19.91V5.375c0-1.663-1.317-3.014-2.937-3.014z"
                        />
                      </svg>
                      <a href="#">
                        Streaming from 21 May 2021 (13:00) to 24 May 2021
                        (12:59)
                      </a>
                    </p>
                  </div>
                  <button className="btn play-btn">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 17 22"
                    >
                      <path
                        fill="#fff"
                        d="M15.305 8.957L3.085.591C2.52.205 1.952 0 1.479 0 .565 0 0 .733 0 1.96v18.082C0 21.268.565 22 1.476 22c.473 0 1.033-.205 1.599-.593L15.3 13.042c.786-.54 1.221-1.264 1.221-2.043 0-.778-.43-1.503-1.217-2.042z"
                      />
                    </svg>
                  </button>
                </div>
                <div class="media app-media video-info-media">
                  <div
                    className="icon-box video-thumb mr-3"
                    style={{
                      backgroundImage: `url(/assets/images/video-thumb-img3.png)`,
                    }}
                  >
                    <span className="time-label">01:03:12</span>
                  </div>
                  <div className="media-body">
                    <h5 className="mt-0">Film-1 Name</h5>
                    <h6 className="event-card-content">
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry.
                    </h6>
                    <p className="link" onClick={toggle}>
                      Read more & Watch Priview
                    </p>
                    <p className="video-imfo">
                      <svg
                        className="list-icon"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 22 23"
                      >
                        <path
                          fill="#0095DA"
                          d="M5.817 5.21V.924c0-.39.309-.707.689-.707s.689.316.689.707V5.21c0 .39-.309.707-.689.707s-.689-.317-.689-.707zm9.677.707c.38 0 .688-.316.688-.707V.924a.699.699 0 00-.688-.707.698.698 0 00-.689.707V5.21c0 .39.308.707.689.707zM1.045 19.769c0 1.661 1.318 3.014 2.938 3.014h14.034c1.62 0 2.938-1.353 2.938-3.014V10.02H1.045v9.749zM18.018 2.361h-.457V5.21c0 1.169-.927 2.12-2.066 2.12s-2.066-.951-2.066-2.12V2.36H8.573v2.85c0 1.168-.927 2.12-2.066 2.12-1.14 0-2.067-.951-2.067-2.12V2.36h-.457c-1.62 0-2.938 1.352-2.938 3.014v3.232h19.91V5.375c0-1.663-1.317-3.014-2.937-3.014z"
                        />
                      </svg>
                      <a href="#">
                        Streaming from 21 May 2021 (13:00) to 24 May 2021
                        (12:59)
                      </a>
                    </p>
                  </div>
                  <button className="btn play-btn">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 17 22"
                    >
                      <path
                        fill="#fff"
                        d="M15.305 8.957L3.085.591C2.52.205 1.952 0 1.479 0 .565 0 0 .733 0 1.96v18.082C0 21.268.565 22 1.476 22c.473 0 1.033-.205 1.599-.593L15.3 13.042c.786-.54 1.221-1.264 1.221-2.043 0-.778-.43-1.503-1.217-2.042z"
                      />
                    </svg>
                  </button>
                </div>
                <div class="media app-media video-info-media">
                  <div
                    className="icon-box video-thumb mr-3"
                    style={{
                      backgroundImage: `url(/assets/images/video-thumb-img4.png)`,
                    }}
                  >
                    <span className="time-label">01:03:12</span>
                  </div>
                  <div className="media-body">
                    <h5 className="mt-0">Film-1 Name</h5>
                    <h6 className="event-card-content">
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry.
                    </h6>
                    <p className="link" onClick={toggle}>
                      Read more & Watch Priview
                    </p>
                    <p className="video-imfo">
                      <svg
                        className="list-icon"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 22 23"
                      >
                        <path
                          fill="#0095DA"
                          d="M5.817 5.21V.924c0-.39.309-.707.689-.707s.689.316.689.707V5.21c0 .39-.309.707-.689.707s-.689-.317-.689-.707zm9.677.707c.38 0 .688-.316.688-.707V.924a.699.699 0 00-.688-.707.698.698 0 00-.689.707V5.21c0 .39.308.707.689.707zM1.045 19.769c0 1.661 1.318 3.014 2.938 3.014h14.034c1.62 0 2.938-1.353 2.938-3.014V10.02H1.045v9.749zM18.018 2.361h-.457V5.21c0 1.169-.927 2.12-2.066 2.12s-2.066-.951-2.066-2.12V2.36H8.573v2.85c0 1.168-.927 2.12-2.066 2.12-1.14 0-2.067-.951-2.067-2.12V2.36h-.457c-1.62 0-2.938 1.352-2.938 3.014v3.232h19.91V5.375c0-1.663-1.317-3.014-2.937-3.014z"
                        />
                      </svg>
                      <a href="#">
                        Streaming from 21 May 2021 (13:00) to 24 May 2021
                        (12:59)
                      </a>
                    </p>
                  </div>
                  <button className="btn play-btn">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 17 22"
                    >
                      <path
                        fill="#fff"
                        d="M15.305 8.957L3.085.591C2.52.205 1.952 0 1.479 0 .565 0 0 .733 0 1.96v18.082C0 21.268.565 22 1.476 22c.473 0 1.033-.205 1.599-.593L15.3 13.042c.786-.54 1.221-1.264 1.221-2.043 0-.778-.43-1.503-1.217-2.042z"
                      />
                    </svg>
                  </button>
                </div>
                <div class="media app-media video-info-media">
                  <div
                    className="icon-box video-thumb mr-3"
                    style={{
                      backgroundImage: `url(/assets/images/video-thumb-img5.png)`,
                    }}
                  >
                    <span className="time-label">01:03:12</span>
                  </div>
                  <div className="media-body">
                    <h5 className="mt-0">Film-1 Name</h5>
                    <h6 className="event-card-content">
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry.
                    </h6>
                    <p className="link" onClick={toggle}>
                      Read more & Watch Priview
                    </p>
                    <p className="video-imfo">
                      <svg
                        className="list-icon"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 22 23"
                      >
                        <path
                          fill="#0095DA"
                          d="M5.817 5.21V.924c0-.39.309-.707.689-.707s.689.316.689.707V5.21c0 .39-.309.707-.689.707s-.689-.317-.689-.707zm9.677.707c.38 0 .688-.316.688-.707V.924a.699.699 0 00-.688-.707.698.698 0 00-.689.707V5.21c0 .39.308.707.689.707zM1.045 19.769c0 1.661 1.318 3.014 2.938 3.014h14.034c1.62 0 2.938-1.353 2.938-3.014V10.02H1.045v9.749zM18.018 2.361h-.457V5.21c0 1.169-.927 2.12-2.066 2.12s-2.066-.951-2.066-2.12V2.36H8.573v2.85c0 1.168-.927 2.12-2.066 2.12-1.14 0-2.067-.951-2.067-2.12V2.36h-.457c-1.62 0-2.938 1.352-2.938 3.014v3.232h19.91V5.375c0-1.663-1.317-3.014-2.937-3.014z"
                        />
                      </svg>
                      <a href="#">
                        Streaming from 21 May 2021 (13:00) to 24 May 2021
                        (12:59)
                      </a>
                    </p>
                  </div>
                  <button className="btn play-btn">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 17 22"
                    >
                      <path
                        fill="#fff"
                        d="M15.305 8.957L3.085.591C2.52.205 1.952 0 1.479 0 .565 0 0 .733 0 1.96v18.082C0 21.268.565 22 1.476 22c.473 0 1.033-.205 1.599-.593L15.3 13.042c.786-.54 1.221-1.264 1.221-2.043 0-.778-.43-1.503-1.217-2.042z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              {/* END: Bronz Offer Includes */}

              <hr className="section-devider" />
              {/* BEGIN: user comments */}
              <div className="btn-block">
                <button
                  class="custom-primary text-uppercase width-100 ct-blk-btn"
                  type="button"
                  onClick={() => setShowCommentView(!showCommentView)}
                >
                  Hide Comments (2){" "}
                  <span>
                    <svg
                      width="14"
                      height="8"
                      viewBox="0 0 14 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.99972 0.0100245C6.74881 0.0100245 6.49793 0.105827 6.30664 0.297029L0.286954 6.31677C-0.0959768 6.6997 -0.0959768 7.32056 0.286954 7.70334C0.669729 8.08611 1.29046 8.08611 1.67342 7.70334L6.99972 2.37673L12.326 7.70315C12.709 8.08593 13.3296 8.08593 13.7124 7.70315C14.0955 7.32037 14.0955 6.69952 13.7124 6.31659L7.6928 0.296842C7.50141 0.105609 7.25053 0.0100245 6.99972 0.0100245Z"
                        fill="white"
                      />
                    </svg>
                  </span>
                </button>
              </div>
              <div className={showCommentView ? "" : "d-none"}>
                <CommentView />
              </div>
              <div className="hr"></div>
              <LeaveComment />
              {/* END: user comments */}
            </div>
            <div className="right-panel-box">
              {/* BEGIN: event summary */}
              <div className="event-summary-card app-card mb-4">
                <h2 className="card-title">Event Date &#38; Location</h2>
                <div className="card-content">
                  <ul className="list-unstyled summery-list">
                    <li>
                      <svg
                        className="list-icon"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 22 23"
                      >
                        <path
                          fill="#0095DA"
                          d="M5.817 5.21V.924c0-.39.309-.707.689-.707s.689.316.689.707V5.21c0 .39-.309.707-.689.707s-.689-.317-.689-.707zm9.677.707c.38 0 .688-.316.688-.707V.924a.699.699 0 00-.688-.707.698.698 0 00-.689.707V5.21c0 .39.308.707.689.707zM1.045 19.769c0 1.661 1.318 3.014 2.938 3.014h14.034c1.62 0 2.938-1.353 2.938-3.014V10.02H1.045v9.749zM18.018 2.361h-.457V5.21c0 1.169-.927 2.12-2.066 2.12s-2.066-.951-2.066-2.12V2.36H8.573v2.85c0 1.168-.927 2.12-2.066 2.12-1.14 0-2.067-.951-2.067-2.12V2.36h-.457c-1.62 0-2.938 1.352-2.938 3.014v3.232h19.91V5.375c0-1.663-1.317-3.014-2.937-3.014z"
                        />
                      </svg>
                      <span className="date-text">
                        21 May 2021 to 24 May 2021
                      </span>
                    </li>
                    <li>
                      <svg
                        className="list-icon"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 22 22"
                      >
                        <path
                          fill="#0095DA"
                          d="M11 0C4.934 0 0 4.934 0 11s4.934 11 11 11 11-4.934 11-11S17.066 0 11 0zm5.231 16.69a.914.914 0 01-1.296 0l-4.583-4.584a.913.913 0 01-.269-.648V5.5a.916.916 0 111.834 0v5.579l4.314 4.315a.916.916 0 010 1.296z"
                        />
                      </svg>
                      <span>06:00 PM to 12:00 AM UTC+01:00)</span>
                    </li>
                    <li>
                      <svg
                        className="list-icon"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 17 22"
                      >
                        <path
                          fill="#0095DA"
                          d="M8.3 0C3.724 0 0 3.727 0 8.31c0 6.51 7.52 13.234 7.84 13.516a.693.693 0 00.92 0c.32-.282 7.84-7.005 7.84-13.516C16.6 3.727 12.876 0 8.3 0zm0 12.833c-2.543 0-4.611-2.056-4.611-4.583s2.068-4.583 4.61-4.583c2.543 0 4.612 2.056 4.612 4.583s-2.069 4.583-4.611 4.583z"
                        />
                      </svg>
                      <span>
                        Luckenwalder Strasse 123, Schweindorf, Niedersachsen
                        26556,
                      </span>
                    </li>
                  </ul>
                </div>
                <hr />
                <h2 className="card-title">Event Website</h2>
                <a className="web-link" href="#">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0.348 40 40"
                  >
                    <path
                      fill="#F58634"
                      d="M20 .348c-11.046 0-20 8.954-20 20s8.954 20 20 20 20-8.954 20-20-8.954-20-20-20zm-7.19 13.041c.056-.059.115-.115.173-.172.066-.065.132-.131.2-.194.06-.057.121-.109.182-.164.069-.061.137-.122.208-.181.062-.053.126-.104.19-.154.074-.057.143-.114.216-.169a16.985 16.985 0 01.422-.3c.068-.046.136-.09.205-.134.077-.048.153-.097.231-.144.069-.042.139-.083.211-.122a7.976 7.976 0 01.699-.364l.219-.1.254-.107c.074-.03.147-.061.222-.089.086-.032.174-.063.262-.094.075-.026.149-.053.225-.077.09-.028.179-.055.269-.081.075-.022.15-.045.226-.064l.087-.021a8.865 8.865 0 00-2.283 3.707 11.977 11.977 0 01-2.449-.942c.01-.012.02-.024.031-.034zM15 19.99a17.86 17.86 0 01.704-4.769c1.292.294 2.613.452 3.938.469v4.3H15zm4.642.715v4.301a18.771 18.771 0 00-3.938.469 17.861 17.861 0 01-.704-4.77h4.642zm-7.347-6.739c.858.465 1.769.827 2.712 1.079a18.555 18.555 0 00-.722 4.945H10a9.986 9.986 0 012.295-6.024zM10 20.705h4.286c.016 1.674.259 3.338.722 4.945-.943.252-1.854.615-2.712 1.08A9.982 9.982 0 0110 20.705zm7.426 9.313a8.232 8.232 0 01-.224-.064c-.092-.025-.181-.053-.271-.081-.076-.024-.15-.051-.224-.077a6.338 6.338 0 01-.263-.094l-.222-.088c-.085-.036-.17-.07-.255-.107a11.002 11.002 0 01-.468-.221c-.071-.035-.143-.074-.214-.11a11.165 11.165 0 01-.449-.255 6.993 6.993 0 01-.233-.146c-.068-.044-.136-.087-.203-.132-.076-.053-.151-.105-.226-.159-.065-.048-.131-.095-.195-.144-.076-.055-.147-.113-.219-.171l-.188-.152a7.39 7.39 0 01-.209-.183c-.061-.055-.122-.107-.182-.162-.068-.063-.134-.13-.201-.195a4.56 4.56 0 01-.201-.204 11.941 11.941 0 012.449-.942 8.88 8.88 0 002.284 3.709c-.028-.009-.057-.015-.086-.022zm2.217.31c-1.529-.217-2.871-1.813-3.714-4.171a18.275 18.275 0 013.714-.438v4.609zm0-15.352a18.065 18.065 0 01-3.714-.437c.843-2.357 2.185-3.954 3.714-4.171v4.608zm2.93-4.297a26.502 26.502 0 01.496.146c.075.023.149.05.225.076.088.03.176.062.262.095.074.028.148.058.222.088.085.035.171.069.255.107a8.618 8.618 0 01.469.22c.071.036.143.075.215.11a14.423 14.423 0 01.449.256c.078.047.155.096.232.146.068.043.136.087.203.132.076.051.15.104.226.158a6.798 6.798 0 01.414.315l.188.151c.07.06.141.122.209.183.061.056.123.107.182.163.068.063.135.13.201.194.057.058.116.113.172.172a.938.938 0 01.031.033c-.78.403-1.603.72-2.452.943a8.857 8.857 0 00-2.284-3.71l.085.022zm-2.216-.311c1.529.217 2.87 1.813 3.714 4.171-1.22.273-2.464.419-3.714.437v-4.608zm0 5.322a18.838 18.838 0 003.938-.469c.448 1.55.686 3.154.704 4.769h-4.643v-4.3zm0 5.015H25a17.948 17.948 0 01-.704 4.77 18.846 18.846 0 00-3.938-.469v-4.301zm0 9.623V25.72c1.25.018 2.494.164 3.714.438-.843 2.357-2.184 3.953-3.714 4.17zm6.833-3.019c-.056.058-.114.113-.172.171-.066.065-.134.132-.202.194-.059.057-.119.109-.181.163a9.115 9.115 0 01-.209.183 9.08 9.08 0 01-.19.153c-.07.058-.145.114-.216.169-.065.049-.132.096-.198.144a8.864 8.864 0 01-.869.556c-.079.045-.158.09-.238.133l-.215.111c-.082.041-.164.08-.246.119a8.741 8.741 0 01-.22.101l-.255.107c-.073.03-.146.06-.221.088-.088.033-.176.064-.264.095-.074.026-.148.053-.224.076-.089.029-.18.056-.271.082-.074.022-.149.046-.226.067l-.087.021a8.844 8.844 0 002.284-3.709c.849.224 1.67.54 2.449.942a.674.674 0 01-.029.034zm.515-.579a12.456 12.456 0 00-2.713-1.08c.463-1.607.705-3.271.722-4.945H30a9.987 9.987 0 01-2.295 6.025zm-1.991-6.74a18.555 18.555 0 00-.722-4.945 12.453 12.453 0 002.713-1.079A9.986 9.986 0 0130 19.99h-4.286z"
                    />
                  </svg>
                </a>
              </div>
              {/* END: event summary */}

              {/* BEGIN: event-list-card */}
              <h2 className="section-title mb-4">Event Attachments</h2>
              <div className="eventcard-list p  y-3 mb-4">
                <div className="event-small-blk">
                  <div className="icon-box">
                    <img
                      src="../assets/images/adobe.png"
                      className="img-bl"
                      alt="adobe"
                    />
                  </div>
                  <div className="content-block">
                    <h6 className="name">Comparision.pdf</h6>
                    <p className="size">2.2 MB</p>
                  </div>
                </div>

                <div className="event-small-blk">
                  <div className="icon-box">
                    <img
                      src="../assets/images/image-pp.png"
                      className="img-bl"
                      alt="adobe"
                    />
                  </div>
                  <div className="content-block">
                    <h6 className="name">Photo.jpeg</h6>
                    <p className="size">1.2 MB</p>
                  </div>
                </div>
                <div className="event-small-blk">
                  <div className="icon-box">
                    <img
                      src="../assets/images/image-pp.png"
                      className="img-bl"
                      alt="adobe"
                    />
                  </div>
                  <div className="content-block">
                    <h6 className="name">Comparision.mp3</h6>
                    <p className="size">1.2 MB</p>
                  </div>
                </div>
              </div>
              {/* END: event-list-card */}

              {/* BEGIN: Contact & Inquiry */}
              <h2 className="section-title mb-4">Contact &#38; Inquiry</h2>
              <div className="event-summary-card contactInq-card app-card py-3 mb-4">
                <Form>
                  <FormGroup>
                    <Input
                      type="text"
                      placeholder="Subject*"
                      className="inq-input-ctrl"
                    />
                  </FormGroup>
                  <FormGroup>
                    <Input
                      type="textarea"
                      placeholder="Your message*"
                      className="inq-input-ctrl"
                    />
                  </FormGroup>
                  <div className="btn-box">
                    <button className="submit-btn app-btn-primary w-100">
                      Submit
                    </button>
                  </div>
                </Form>
              </div>
              {/* END: Contact & Inquiry */}
              {/* BEGIN: Offer Package(s) */}
              <h2 className="section-title mb-4">Offer Package(s)</h2>
              <div className="event-summary-card offer-card offer-card-1 app-card py-3 mb-4">
                <div
                  className={`header-box ${
                    accordCollapse ? "card-collapsed" : ""
                  }`}
                  onClick={() => {
                    setaccordCollapse(!accordCollapse);
                  }}
                >
                  <h3 className="card-title card-color">Adults</h3>
                  <h2 className="big-text">€ 10.00</h2>
                  <h4 className="sub-title-text">
                    Only <span className="card-title card-color">15</span> Seats
                    Remaining!
                  </h4>
                </div>
                <Collapse isOpen={accordCollapse}>
                  <div className="card-content">
                    <ul className="list-unstyled cust-chk-bullet-list">
                      <li>Lorem Ipsum is simply dummy text </li>
                      <li>
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting
                      </li>
                      <li>Lorem Ipsum is simply dummy text </li>
                      <li>Lorem Ipsum is simply dummy text </li>
                    </ul>
                    <div className="btn-box">
                      <button className="submit-btn app-btn-primary w-100">
                        Book Now
                      </button>
                    </div>
                  </div>
                </Collapse>
              </div>
              <div className="event-summary-card offer-card offer-card-2 app-card py-3 mb-4">
                <div
                  className={`header-box ${
                    accordCollapse1 ? "card-collapsed" : ""
                  }`}
                  onClick={() => {
                    setaccordCollapse1(!accordCollapse1);
                  }}
                >
                  <h3 className="card-title card-color">Children</h3>
                  <h2 className="big-text">€ 20.00</h2>
                  <h4 className="sub-title-text">
                    Only <span className="card-title card-color">05</span> Seats
                    Remaining!
                  </h4>
                </div>
                <Collapse isOpen={accordCollapse1}>
                  <div className="card-content">
                    <ul className="list-unstyled cust-chk-bullet-list">
                      <li>Lorem Ipsum is simply dummy text </li>
                      <li>
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting
                      </li>
                      <li>Lorem Ipsum is simply dummy text </li>
                      <li>Lorem Ipsum is simply dummy text </li>
                    </ul>
                    <div className="btn-box">
                      <button className="submit-btn app-btn-primary w-100">
                        Book Now
                      </button>
                    </div>
                  </div>
                </Collapse>
              </div>
              <div className="event-summary-card offer-card offer-card-3 app-card py-3 mb-4">
                <div
                  className={`header-box ${
                    accordCollapse2 ? "card-collapsed" : ""
                  }`}
                  onClick={() => {
                    setaccordCollapse2(!accordCollapse2);
                  }}
                >
                  <h3 className="card-title card-color">Film-1</h3>
                  <h2 className="big-text">€ 100.00</h2>
                </div>
                <Collapse isOpen={accordCollapse2}>
                  <div className="card-content">
                    <ul className="list-unstyled cust-chk-bullet-list">
                      <li>Lorem Ipsum is simply dummy text </li>
                      <li>
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting
                      </li>
                      <li>Lorem Ipsum is simply dummy text </li>
                      <li>Lorem Ipsum is simply dummy text </li>
                    </ul>
                    <div className="btn-box">
                      <button className="submit-btn app-btn-primary w-100">
                        Book Now
                      </button>
                    </div>
                  </div>
                </Collapse>
              </div>
              {/* END: Offer Package(s) */}
            </div>
          </div>
        </section>
        <MainFooter translateKeys={translateKeys} />
        <Modal
          size="lg"
          isOpen={modal}
          toggle={toggle}
          className="video-event-modal artical-details"
          centered="true"
        >
          <ModalBody>
            <div className="hedaer-block">
              <div className="modal-title-block">
                <h1 className="modal-title">Film Details</h1>
              </div>
              <div className="close-button" onClick={toggle}>
                <svg
                  width="51"
                  height="51"
                  viewBox="0 0 51 51"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="25.5" cy="25.5" r="25.5" fill="#F58220" />
                  <rect
                    x="16.3633"
                    y="14.637"
                    width="26.8705"
                    height="2.44277"
                    rx="1.22139"
                    transform="rotate(45 16.3633 14.637)"
                    fill="white"
                  />
                  <rect
                    x="16.3633"
                    y="14.637"
                    width="26.8705"
                    height="2.44277"
                    rx="1.22139"
                    transform="rotate(45 16.3633 14.637)"
                    fill="white"
                  />
                  <rect
                    x="16.3633"
                    y="14.637"
                    width="26.8705"
                    height="2.44277"
                    rx="1.22139"
                    transform="rotate(45 16.3633 14.637)"
                    fill="white"
                  />
                  <rect
                    x="14.6367"
                    y="33.6365"
                    width="26.8705"
                    height="2.44277"
                    rx="1.22139"
                    transform="rotate(-45 14.6367 33.6365)"
                    fill="white"
                  />
                  <rect
                    x="14.6367"
                    y="33.6365"
                    width="26.8705"
                    height="2.44277"
                    rx="1.22139"
                    transform="rotate(-45 14.6367 33.6365)"
                    fill="white"
                  />
                  <rect
                    x="14.6367"
                    y="33.6365"
                    width="26.8705"
                    height="2.44277"
                    rx="1.22139"
                    transform="rotate(-45 14.6367 33.6365)"
                    fill="white"
                  />
                </svg>
              </div>
            </div>
            <div className="content-bl">
              <div className="left-portion">
                <div className="details-view-first">
                  <div className="block-1">
                    <img
                      src="../assets/images/article-img1.png"
                      alt="ar-1"
                      className="img-bl"
                    />
                  </div>
                  <div className="block-2">
                    <div className="media-body">
                      <h5 class="mt-0 main-title mb-c">Film-1 Name</h5>
                      <div className="listing mb-c">
                        <div className="d-inline-flex">
                          <h6>
                            <span className="tx-theme-color f-600">
                              Category
                            </span>{" "}
                            : Dance
                          </h6>
                        </div>
                        <div className="d-inline-flex ml-4">
                          <h6>
                            <span className="tx-theme-color f-600">Gender</span>{" "}
                            : Danceing
                          </h6>
                        </div>
                      </div>
                      <div className="mb-c">
                        <h6>
                          <span className="tx-theme-color f-600">Gender</span> :
                          Danceing
                        </h6>
                      </div>
                      <p class="video-imfo ">
                        <svg
                          class="list-icon"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 22 23"
                        >
                          <path
                            fill="#0095DA"
                            d="M5.817 5.21V.924c0-.39.309-.707.689-.707s.689.316.689.707V5.21c0 .39-.309.707-.689.707s-.689-.317-.689-.707zm9.677.707c.38 0 .688-.316.688-.707V.924a.699.699 0 00-.688-.707.698.698 0 00-.689.707V5.21c0 .39.308.707.689.707zM1.045 19.769c0 1.661 1.318 3.014 2.938 3.014h14.034c1.62 0 2.938-1.353 2.938-3.014V10.02H1.045v9.749zM18.018 2.361h-.457V5.21c0 1.169-.927 2.12-2.066 2.12s-2.066-.951-2.066-2.12V2.36H8.573v2.85c0 1.168-.927 2.12-2.066 2.12-1.14 0-2.067-.951-2.067-2.12V2.36h-.457c-1.62 0-2.938 1.352-2.938 3.014v3.232h19.91V5.375c0-1.663-1.317-3.014-2.937-3.014z"
                          ></path>
                        </svg>
                        <a href="#">
                          Streaming from 21 May 2021 (13:00) to 24 May 2021
                          (12:59)
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mb-c">
                  <h6>
                    <span className="tx-theme-color f-600">Description</span>
                  </h6>
                  <p className="tc">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry's
                    standard dummy text ever since the 1500s, when an unknown
                    printer took a galley of type and scrambled it to make a
                    type specimen book. It has survived not only five centuries,
                    but also the leap into electronic typesetting, remaining
                    essentially unchanged.
                  </p>
                </div>
              </div>
              <div className="right-portion">
                <h5 class="mt-0 main-title mb-c video-title">Watch Preview</h5>
                <div className="banner-image-wrapper pt-0">
                  {/* <img src="/assets/images/mask-group.png" alt="Date" /> */}
                  <div className="ct-video-box my-0">
                    <div
                      className="disp-img-box "
                      style={{
                        backgroundImage:
                          "url(/assets/images/video-details-poster.svg)",
                      }}
                    >
                      <div className="video-wrapper videobg-41">
                        <Player>
                          <source src="https://media.w3.org/2010/05/sintel/trailer_hd.mp4" />
                        </Player>
                        {/* <React.Fragment>
                    <ModalVideo channel='youtube' autoplay isOpen={isOpen} videoId="L61p2uyiMSo" onClose={() => setOpen(false)} />

                    <button className="btn-primary" onClick={()=> setOpen(true)}>VIEW DEMO</button>
                  </React.Fragment> */}
                        <span class="video-time-lbl">25:35</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="divider-popup-section"></div>
            <div className="director-title">
              <h6>
                <span className="tx-theme-color f-600">
                  Director &#38; Producer
                </span>
              </h6>
              <div className="lister-block">
                <div className="list-element">
                  <h5 className="tle">Maria Willums</h5>
                  <h5 className="tle tle-blue">Director</h5>
                </div>
                <div className="list-element divider"></div>
                <div className="list-element">
                  <h5 className="tle">John Doe</h5>
                  <h5 className="tle tle-blue">Producer</h5>
                </div>
                <div className="list-element divider"></div>
                <div className="list-element">
                  <h5 className="tle">Selena Jones</h5>
                  <h5 className="tle tle-blue">Producer</h5>
                </div>
                <div className="list-element divider"></div>
                <div className="list-element">
                  <h5 className="tle">Lalisa Manoban</h5>
                  <h5 className="tle tle-blue">Producer</h5>
                </div>
              </div>
            </div>
            <div className="divider-popup-section"></div>
            <div className="director-title">
              <h6>
                <span className="tx-theme-color f-600">Cast &#38; Crew</span>
              </h6>
              <div className="lister-block">
                <div className="list-element">
                  <h5 className="tle">Christina Aguilera</h5>
                  <h5 className="tle tle-blue">Scriptwriter</h5>
                </div>
                <div className="list-element divider"></div>
                <div className="list-element">
                  <h5 className="tle">Gates Grinbergs</h5>
                  <h5 className="tle tle-blue">Camera operator</h5>
                </div>
                <div className="list-element divider"></div>
                <div className="list-element">
                  <h5 className="tle">Juris Locmelis</h5>
                  <h5 className="tle tle-blue">Film editor</h5>
                </div>
                <div className="list-element divider"></div>
                <div className="list-element">
                  <h5 className="tle">Lalisa Manoban</h5>
                  <h5 className="tle tle-blue">Music soundtrack</h5>
                </div>
                <div className="list-element divider"></div>
                <div className="list-element">
                  <h5 className="tle">Darta Denevica</h5>
                  <h5 className="tle tle-blue">Cast</h5>
                </div>
              </div>
            </div>
          </ModalBody>
        </Modal>
      </div>
    </>
  );
}

export async function getServerSideProps() {
  // Fetch data from external API
  const translateKeys = await getTranslations("home-page");

  // Pass data to the page via props
  return { props: { translateKeys } };
}
