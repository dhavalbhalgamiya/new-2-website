import React, { useState } from 'react';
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
} from 'react-share';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import Link from 'next/link';
import AddContainer1 from '../components/AddContainer1';

export default function EventCardsListing() {
    return (<>
        <div className="event-list-cards">
            <div className="row event-card-row">
                <div className="col-sm-12 col-md-6 col-xl-4  event-card-col">
                    <div className="article-card event-card">
                        <div className="event-card-content">
                            <div className="header-box">
                                    <h3 className="card-title">
                                        <Link href="/eventdetails">
                                        Berlin Diwali Party 2021
                                        </Link>
                                    </h3>
                                <p className="location-text">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.246 14.16"><path fill="#0095DA" d="M7.124 0a5.352 5.352 0 00-5.343 5.349c0 4.19 4.84 8.519 5.046 8.7a.45.45 0 00.592 0c.206-.182 5.046-4.51 5.046-8.7A5.35 5.35 0 007.124 0zm0 8.26a2.962 2.962 0 01-2.968-2.95c0-1.626 1.331-2.95 2.968-2.95 1.636 0 2.968 1.324 2.968 2.95 0 1.627-1.332 2.95-2.968 2.95z" /></svg>
                                    Berlin, Germany.
                                </p>
                                <svg className="premium-label" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#F58634" /><path fill="#fff" d="M19.85 19.375H8.15c-.248 0-.45.183-.45.406v.813c0 .223.202.406.45.406h11.7c.247 0 .45-.183.45-.406v-.813c0-.223-.203-.406-.45-.406zm1.8-8.125c-.745 0-1.35.546-1.35 1.219 0 .18.045.348.124.503l-2.037 1.101c-.433.234-.992.102-1.243-.294l-2.292-3.62c.301-.224.498-.56.498-.94C15.35 8.546 14.745 8 14 8c-.745 0-1.35.546-1.35 1.219 0 .38.197.716.498.94l-2.292 3.62c-.25.396-.813.528-1.243.294l-2.034-1.101c.076-.153.124-.323.124-.503 0-.673-.605-1.219-1.35-1.219-.745 0-1.353.546-1.353 1.219s.605 1.219 1.35 1.219c.073 0 .146-.01.217-.02L8.6 18.562h10.8l2.033-4.896c.07.01.144.02.217.02.745 0 1.35-.545 1.35-1.218 0-.673-.605-1.219-1.35-1.219z" /></svg>
                            </div>
                            <div className="event-img-box" style={{ backgroundImage: `url(/assets/images/eventimg-1.png)` }}>
                                <label className="date-label">
                                    <span className="month">Sept</span>
                                    <span className="date">20</span>
                                </label>
                                <label className="event-cate-label label-black">
                                    In-Person
                                </label>
                            </div>
                        </div>
                        <div className='card-footer d-flex justify-content-between align-items-center'>
                            <div className='left-box d-flex align-items-center'>
                                <div className='inner-wrapper'>
                                    <button
                                        className={`app-btn-clear action-btn like-btn`}

                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 21 19'
                                        >
                                            <path
                                                fill='#FFF'
                                                d='M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z'
                                            />
                                            <path
                                                fill='#E3261A'
                                                d='M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z'
                                            />
                                        </svg>
                                    </button>
                                    <span>197k</span>
                                </div>
                                <div
                                    className='inner-wrapper sharetooltip-wrapper'
                                // onClick={() => share(a)}
                                >
                                    <button className='app-btn-clear action-btn'>
                                        <img
                                            src='/assets/images/icon-share-orange.svg'
                                            alt='Share'
                                        />
                                    </button>
                                    <div className='share-tooltip'>
                                        <div className='tooltip-inner-wrapper'>
                                            <EmailShareButton
                                                url="#"
                                            >
                                                <EmailIcon size={20} round />
                                            </EmailShareButton>
                                            <WhatsappShareButton
                                                url="#"
                                            >
                                                <WhatsappIcon size={20} round />
                                            </WhatsappShareButton>
                                            <LinkedinShareButton
                                                url="#"
                                            >
                                                <LinkedinIcon size={20} round />
                                            </LinkedinShareButton>
                                            <FacebookShareButton
                                                url="#"
                                            >
                                                <FacebookIcon size={20} round />
                                            </FacebookShareButton>
                                            <TwitterShareButton
                                                url="#"
                                            >
                                                <TwitterIcon size={20} round />
                                            </TwitterShareButton>
                                            <CopyToClipboard

                                            >
                                                <a className='copy-link-btn'>
                                                    <svg
                                                        xmlns='http://www.w3.org/2000/svg'
                                                        viewBox='0 0 24 24'
                                                    >
                                                        <path fill='none' d='M0 0h24v24H0z' />
                                                        <path d='M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z' />
                                                    </svg>
                                                </a>
                                            </CopyToClipboard>
                                        </div>
                                    </div>
                                    <span>
                                        Share
                                    </span>
                                </div>
                                <div className="inner-wrapper">
                                    <button
                                        className={`app-btn-clear action-btn bookmark-btn `}
                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 20 24'
                                        >
                                            <g fill='#FFF'>
                                                <path d='M1.17 23.94l.18.06H0V0h1.49c-.5 0-.9.4-.9.9v22.2c0 .38.24.72.58.84zM20 0v24h-1.49l.181-.01.13-.04a.91.91 0 00.59-.851V.9c0-.5-.4-.9-.9-.9H20z' />
                                                <path d='M19.41.9v22.2a.91.91 0 01-.59.851l-.13.04-.18.009c-.27 0-.52-.12-.689-.33L10 14.41l-7.82 9.27c-.17.2-.42.32-.69.32h-.14l-.18-.06a.893.893 0 01-.58-.841V.9c0-.5.4-.9.9-.9h17.02c.5 0 .9.4.9.9z' />
                                            </g>
                                            <path
                                                fill='#0095DA'
                                                d='M18.51 0H1.49c-.5 0-.9.4-.9.9v22.2c0 .381.24.721.58.841l.18.059h.14c.27 0 .52-.12.69-.32L10 14.41l7.82 9.26c.17.21.42.33.69.33l.181-.01.13-.04a.91.91 0 00.59-.851V.9a.898.898 0 00-.901-.9zm-.6 21.46L10 12.08l-7.91 9.38V1.5h15.82v19.96z'
                                            />
                                        </svg>
                                    </button>
                                    <span>
                                        Bookmark
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-12 col-md-6 col-xl-4  event-card-col">
                    <div className="article-card event-card">
                        <div className="event-card-content">
                            <div className="header-box">
                                    <h3 className="card-title">
                                        <Link href="/eventdetails">
                                        Live singing concert
                                        </Link>
                                    </h3>
                                <p className="location-text">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.246 14.16"><path fill="#0095DA" d="M7.124 0a5.352 5.352 0 00-5.343 5.349c0 4.19 4.84 8.519 5.046 8.7a.45.45 0 00.592 0c.206-.182 5.046-4.51 5.046-8.7A5.35 5.35 0 007.124 0zm0 8.26a2.962 2.962 0 01-2.968-2.95c0-1.626 1.331-2.95 2.968-2.95 1.636 0 2.968 1.324 2.968 2.95 0 1.627-1.332 2.95-2.968 2.95z" /></svg>
                                    Berlin, Germany.
                                </p>
                                <svg className="premium-label" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#F58634" /><path fill="#fff" d="M19.85 19.375H8.15c-.248 0-.45.183-.45.406v.813c0 .223.202.406.45.406h11.7c.247 0 .45-.183.45-.406v-.813c0-.223-.203-.406-.45-.406zm1.8-8.125c-.745 0-1.35.546-1.35 1.219 0 .18.045.348.124.503l-2.037 1.101c-.433.234-.992.102-1.243-.294l-2.292-3.62c.301-.224.498-.56.498-.94C15.35 8.546 14.745 8 14 8c-.745 0-1.35.546-1.35 1.219 0 .38.197.716.498.94l-2.292 3.62c-.25.396-.813.528-1.243.294l-2.034-1.101c.076-.153.124-.323.124-.503 0-.673-.605-1.219-1.35-1.219-.745 0-1.353.546-1.353 1.219s.605 1.219 1.35 1.219c.073 0 .146-.01.217-.02L8.6 18.562h10.8l2.033-4.896c.07.01.144.02.217.02.745 0 1.35-.545 1.35-1.218 0-.673-.605-1.219-1.35-1.219z" /></svg>
                            </div>
                            <div className="event-img-box" style={{ backgroundImage: `url(/assets/images/eventimg-2.png)` }}>
                                <label className="date-label">
                                    <span className="month">Oct</span>
                                    <span className="date">15</span>
                                </label>
                                <label className="event-cate-label label-orange">
                                    Live
                                </label>
                            </div>
                        </div>
                        <div className='card-footer d-flex justify-content-between align-items-center'>
                            <div className='left-box d-flex align-items-center'>
                                <div className='inner-wrapper'>
                                    <button
                                        className={`app-btn-clear action-btn like-btn`}

                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 21 19'
                                        >
                                            <path
                                                fill='#FFF'
                                                d='M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z'
                                            />
                                            <path
                                                fill='#E3261A'
                                                d='M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z'
                                            />
                                        </svg>
                                    </button>
                                    <span>197k</span>
                                </div>
                                <div
                                    className='inner-wrapper sharetooltip-wrapper'
                                // onClick={() => share(a)}
                                >
                                    <button className='app-btn-clear action-btn'>
                                        <img
                                            src='/assets/images/icon-share-orange.svg'
                                            alt='Share'
                                        />
                                    </button>
                                    <div className='share-tooltip'>
                                        <div className='tooltip-inner-wrapper'>
                                            <EmailShareButton
                                                url="#"
                                            >
                                                <EmailIcon size={20} round />
                                            </EmailShareButton>
                                            <WhatsappShareButton
                                                url="#"
                                            >
                                                <WhatsappIcon size={20} round />
                                            </WhatsappShareButton>
                                            <LinkedinShareButton
                                                url="#"
                                            >
                                                <LinkedinIcon size={20} round />
                                            </LinkedinShareButton>
                                            <FacebookShareButton
                                                url="#"
                                            >
                                                <FacebookIcon size={20} round />
                                            </FacebookShareButton>
                                            <TwitterShareButton
                                                url="#"
                                            >
                                                <TwitterIcon size={20} round />
                                            </TwitterShareButton>
                                            <CopyToClipboard

                                            >
                                                <a className='copy-link-btn'>
                                                    <svg
                                                        xmlns='http://www.w3.org/2000/svg'
                                                        viewBox='0 0 24 24'
                                                    >
                                                        <path fill='none' d='M0 0h24v24H0z' />
                                                        <path d='M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z' />
                                                    </svg>
                                                </a>
                                            </CopyToClipboard>
                                        </div>
                                    </div>
                                    <span>
                                        Share
                                    </span>
                                </div>
                                <div className="inner-wrapper">
                                    <button
                                        className={`app-btn-clear action-btn bookmark-btn `}
                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 20 24'
                                        >
                                            <g fill='#FFF'>
                                                <path d='M1.17 23.94l.18.06H0V0h1.49c-.5 0-.9.4-.9.9v22.2c0 .38.24.72.58.84zM20 0v24h-1.49l.181-.01.13-.04a.91.91 0 00.59-.851V.9c0-.5-.4-.9-.9-.9H20z' />
                                                <path d='M19.41.9v22.2a.91.91 0 01-.59.851l-.13.04-.18.009c-.27 0-.52-.12-.689-.33L10 14.41l-7.82 9.27c-.17.2-.42.32-.69.32h-.14l-.18-.06a.893.893 0 01-.58-.841V.9c0-.5.4-.9.9-.9h17.02c.5 0 .9.4.9.9z' />
                                            </g>
                                            <path
                                                fill='#0095DA'
                                                d='M18.51 0H1.49c-.5 0-.9.4-.9.9v22.2c0 .381.24.721.58.841l.18.059h.14c.27 0 .52-.12.69-.32L10 14.41l7.82 9.26c.17.21.42.33.69.33l.181-.01.13-.04a.91.91 0 00.59-.851V.9a.898.898 0 00-.901-.9zm-.6 21.46L10 12.08l-7.91 9.38V1.5h15.82v19.96z'
                                            />
                                        </svg>
                                    </button>
                                    <span>
                                        Bookmark
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-12 col-md-6 col-xl-4  event-card-col">
                    <div className="article-card event-card">
                        <div className="event-card-content">
                            <div className="header-box">
                                    <h3 className="card-title">
                                        <Link href="/eventdetails">
                                        IndoGerman Film Week
                                        </Link>
                                    </h3>
                                <p className="location-text">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.246 14.16"><path fill="#0095DA" d="M7.124 0a5.352 5.352 0 00-5.343 5.349c0 4.19 4.84 8.519 5.046 8.7a.45.45 0 00.592 0c.206-.182 5.046-4.51 5.046-8.7A5.35 5.35 0 007.124 0zm0 8.26a2.962 2.962 0 01-2.968-2.95c0-1.626 1.331-2.95 2.968-2.95 1.636 0 2.968 1.324 2.968 2.95 0 1.627-1.332 2.95-2.968 2.95z" /></svg>
                                    Berlin, Germany.
                                </p>
                                <svg className="premium-label" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#F58634" /><path fill="#fff" d="M19.85 19.375H8.15c-.248 0-.45.183-.45.406v.813c0 .223.202.406.45.406h11.7c.247 0 .45-.183.45-.406v-.813c0-.223-.203-.406-.45-.406zm1.8-8.125c-.745 0-1.35.546-1.35 1.219 0 .18.045.348.124.503l-2.037 1.101c-.433.234-.992.102-1.243-.294l-2.292-3.62c.301-.224.498-.56.498-.94C15.35 8.546 14.745 8 14 8c-.745 0-1.35.546-1.35 1.219 0 .38.197.716.498.94l-2.292 3.62c-.25.396-.813.528-1.243.294l-2.034-1.101c.076-.153.124-.323.124-.503 0-.673-.605-1.219-1.35-1.219-.745 0-1.353.546-1.353 1.219s.605 1.219 1.35 1.219c.073 0 .146-.01.217-.02L8.6 18.562h10.8l2.033-4.896c.07.01.144.02.217.02.745 0 1.35-.545 1.35-1.218 0-.673-.605-1.219-1.35-1.219z" /></svg>
                            </div>
                            <div className="event-img-box" style={{ backgroundImage: `url(/assets/images/eventimg-3.png)` }}>
                                <label className="date-label">
                                    <span className="month">Nov</span>
                                    <span className="date">02</span>
                                </label>
                                <label className="event-cate-label label-blue">
                                VoD or Films
                                </label>
                            </div>
                        </div>
                        <div className='card-footer d-flex justify-content-between align-items-center'>
                            <div className='left-box d-flex align-items-center'>
                                <div className='inner-wrapper'>
                                    <button
                                        className={`app-btn-clear action-btn like-btn`}

                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 21 19'
                                        >
                                            <path
                                                fill='#FFF'
                                                d='M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z'
                                            />
                                            <path
                                                fill='#E3261A'
                                                d='M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z'
                                            />
                                        </svg>
                                    </button>
                                    <span>197k</span>
                                </div>
                                <div
                                    className='inner-wrapper sharetooltip-wrapper'
                                // onClick={() => share(a)}
                                >
                                    <button className='app-btn-clear action-btn'>
                                        <img
                                            src='/assets/images/icon-share-orange.svg'
                                            alt='Share'
                                        />
                                    </button>
                                    <div className='share-tooltip'>
                                        <div className='tooltip-inner-wrapper'>
                                            <EmailShareButton
                                                url="#"
                                            >
                                                <EmailIcon size={20} round />
                                            </EmailShareButton>
                                            <WhatsappShareButton
                                                url="#"
                                            >
                                                <WhatsappIcon size={20} round />
                                            </WhatsappShareButton>
                                            <LinkedinShareButton
                                                url="#"
                                            >
                                                <LinkedinIcon size={20} round />
                                            </LinkedinShareButton>
                                            <FacebookShareButton
                                                url="#"
                                            >
                                                <FacebookIcon size={20} round />
                                            </FacebookShareButton>
                                            <TwitterShareButton
                                                url="#"
                                            >
                                                <TwitterIcon size={20} round />
                                            </TwitterShareButton>
                                            <CopyToClipboard

                                            >
                                                <a className='copy-link-btn'>
                                                    <svg
                                                        xmlns='http://www.w3.org/2000/svg'
                                                        viewBox='0 0 24 24'
                                                    >
                                                        <path fill='none' d='M0 0h24v24H0z' />
                                                        <path d='M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z' />
                                                    </svg>
                                                </a>
                                            </CopyToClipboard>
                                        </div>
                                    </div>
                                    <span>
                                        Share
                                    </span>
                                </div>
                                <div className="inner-wrapper">
                                    <button
                                        className={`app-btn-clear action-btn bookmark-btn `}
                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 20 24'
                                        >
                                            <g fill='#FFF'>
                                                <path d='M1.17 23.94l.18.06H0V0h1.49c-.5 0-.9.4-.9.9v22.2c0 .38.24.72.58.84zM20 0v24h-1.49l.181-.01.13-.04a.91.91 0 00.59-.851V.9c0-.5-.4-.9-.9-.9H20z' />
                                                <path d='M19.41.9v22.2a.91.91 0 01-.59.851l-.13.04-.18.009c-.27 0-.52-.12-.689-.33L10 14.41l-7.82 9.27c-.17.2-.42.32-.69.32h-.14l-.18-.06a.893.893 0 01-.58-.841V.9c0-.5.4-.9.9-.9h17.02c.5 0 .9.4.9.9z' />
                                            </g>
                                            <path
                                                fill='#0095DA'
                                                d='M18.51 0H1.49c-.5 0-.9.4-.9.9v22.2c0 .381.24.721.58.841l.18.059h.14c.27 0 .52-.12.69-.32L10 14.41l7.82 9.26c.17.21.42.33.69.33l.181-.01.13-.04a.91.91 0 00.59-.851V.9a.898.898 0 00-.901-.9zm-.6 21.46L10 12.08l-7.91 9.38V1.5h15.82v19.96z'
                                            />
                                        </svg>
                                    </button>
                                    <span>
                                        Bookmark
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-12 col-md-6 col-xl-4  event-card-col">
                    <div className="article-card event-card">
                        <div className="event-card-content">
                            <div className="header-box">
                                    <h3 className="card-title">
                                        <Link href="/eventdetails">
                                        Musical Event Night
                                        </Link>
                                    </h3>
                                <p className="location-text">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.246 14.16"><path fill="#0095DA" d="M7.124 0a5.352 5.352 0 00-5.343 5.349c0 4.19 4.84 8.519 5.046 8.7a.45.45 0 00.592 0c.206-.182 5.046-4.51 5.046-8.7A5.35 5.35 0 007.124 0zm0 8.26a2.962 2.962 0 01-2.968-2.95c0-1.626 1.331-2.95 2.968-2.95 1.636 0 2.968 1.324 2.968 2.95 0 1.627-1.332 2.95-2.968 2.95z" /></svg>
                                    Berlin, Germany.
                                </p>
                                <svg className="premium-label" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#F58634" /><path fill="#fff" d="M19.85 19.375H8.15c-.248 0-.45.183-.45.406v.813c0 .223.202.406.45.406h11.7c.247 0 .45-.183.45-.406v-.813c0-.223-.203-.406-.45-.406zm1.8-8.125c-.745 0-1.35.546-1.35 1.219 0 .18.045.348.124.503l-2.037 1.101c-.433.234-.992.102-1.243-.294l-2.292-3.62c.301-.224.498-.56.498-.94C15.35 8.546 14.745 8 14 8c-.745 0-1.35.546-1.35 1.219 0 .38.197.716.498.94l-2.292 3.62c-.25.396-.813.528-1.243.294l-2.034-1.101c.076-.153.124-.323.124-.503 0-.673-.605-1.219-1.35-1.219-.745 0-1.353.546-1.353 1.219s.605 1.219 1.35 1.219c.073 0 .146-.01.217-.02L8.6 18.562h10.8l2.033-4.896c.07.01.144.02.217.02.745 0 1.35-.545 1.35-1.218 0-.673-.605-1.219-1.35-1.219z" /></svg>
                            </div>
                            <div className="event-img-box" style={{ backgroundImage: `url(/assets/images/eventimg-1.png)` }}>
                                <label className="date-label">
                                    <span className="month">Nov</span>
                                    <span className="date">05</span>
                                </label>
                                <label className="event-cate-label label-black">In-Person</label>
                            </div>
                        </div>
                        <div className='card-footer d-flex justify-content-between align-items-center'>
                            <div className='left-box d-flex align-items-center'>
                                <div className='inner-wrapper'>
                                    <button
                                        className={`app-btn-clear action-btn like-btn`}

                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 21 19'
                                        >
                                            <path
                                                fill='#FFF'
                                                d='M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z'
                                            />
                                            <path
                                                fill='#E3261A'
                                                d='M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z'
                                            />
                                        </svg>
                                    </button>
                                    <span>197k</span>
                                </div>
                                <div
                                    className='inner-wrapper sharetooltip-wrapper'
                                // onClick={() => share(a)}
                                >
                                    <button className='app-btn-clear action-btn'>
                                        <img
                                            src='/assets/images/icon-share-orange.svg'
                                            alt='Share'
                                        />
                                    </button>
                                    <div className='share-tooltip'>
                                        <div className='tooltip-inner-wrapper'>
                                            <EmailShareButton
                                                url="#"
                                            >
                                                <EmailIcon size={20} round />
                                            </EmailShareButton>
                                            <WhatsappShareButton
                                                url="#"
                                            >
                                                <WhatsappIcon size={20} round />
                                            </WhatsappShareButton>
                                            <LinkedinShareButton
                                                url="#"
                                            >
                                                <LinkedinIcon size={20} round />
                                            </LinkedinShareButton>
                                            <FacebookShareButton
                                                url="#"
                                            >
                                                <FacebookIcon size={20} round />
                                            </FacebookShareButton>
                                            <TwitterShareButton
                                                url="#"
                                            >
                                                <TwitterIcon size={20} round />
                                            </TwitterShareButton>
                                            <CopyToClipboard

                                            >
                                                <a className='copy-link-btn'>
                                                    <svg
                                                        xmlns='http://www.w3.org/2000/svg'
                                                        viewBox='0 0 24 24'
                                                    >
                                                        <path fill='none' d='M0 0h24v24H0z' />
                                                        <path d='M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z' />
                                                    </svg>
                                                </a>
                                            </CopyToClipboard>
                                        </div>
                                    </div>
                                    <span>
                                        Share
                                    </span>
                                </div>
                                <div className="inner-wrapper">
                                    <button
                                        className={`app-btn-clear action-btn bookmark-btn `}
                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 20 24'
                                        >
                                            <g fill='#FFF'>
                                                <path d='M1.17 23.94l.18.06H0V0h1.49c-.5 0-.9.4-.9.9v22.2c0 .38.24.72.58.84zM20 0v24h-1.49l.181-.01.13-.04a.91.91 0 00.59-.851V.9c0-.5-.4-.9-.9-.9H20z' />
                                                <path d='M19.41.9v22.2a.91.91 0 01-.59.851l-.13.04-.18.009c-.27 0-.52-.12-.689-.33L10 14.41l-7.82 9.27c-.17.2-.42.32-.69.32h-.14l-.18-.06a.893.893 0 01-.58-.841V.9c0-.5.4-.9.9-.9h17.02c.5 0 .9.4.9.9z' />
                                            </g>
                                            <path
                                                fill='#0095DA'
                                                d='M18.51 0H1.49c-.5 0-.9.4-.9.9v22.2c0 .381.24.721.58.841l.18.059h.14c.27 0 .52-.12.69-.32L10 14.41l7.82 9.26c.17.21.42.33.69.33l.181-.01.13-.04a.91.91 0 00.59-.851V.9a.898.898 0 00-.901-.9zm-.6 21.46L10 12.08l-7.91 9.38V1.5h15.82v19.96z'
                                            />
                                        </svg>
                                    </button>
                                    <span>
                                        Bookmark
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-12 col-md-6 col-xl-4  event-card-col">
                    <div className="article-card event-card">
                        <div className="event-card-content">
                            <div className="header-box">
                                    <h3 className="card-title">
                                        <Link href="/eventdetails">
                                        Live singing concert
                                        </Link>
                                    </h3>
                                <p className="location-text">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.246 14.16"><path fill="#0095DA" d="M7.124 0a5.352 5.352 0 00-5.343 5.349c0 4.19 4.84 8.519 5.046 8.7a.45.45 0 00.592 0c.206-.182 5.046-4.51 5.046-8.7A5.35 5.35 0 007.124 0zm0 8.26a2.962 2.962 0 01-2.968-2.95c0-1.626 1.331-2.95 2.968-2.95 1.636 0 2.968 1.324 2.968 2.95 0 1.627-1.332 2.95-2.968 2.95z" /></svg>
                                    Berlin, Germany.
                                </p>
                                <svg className="premium-label" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#F58634" /><path fill="#fff" d="M19.85 19.375H8.15c-.248 0-.45.183-.45.406v.813c0 .223.202.406.45.406h11.7c.247 0 .45-.183.45-.406v-.813c0-.223-.203-.406-.45-.406zm1.8-8.125c-.745 0-1.35.546-1.35 1.219 0 .18.045.348.124.503l-2.037 1.101c-.433.234-.992.102-1.243-.294l-2.292-3.62c.301-.224.498-.56.498-.94C15.35 8.546 14.745 8 14 8c-.745 0-1.35.546-1.35 1.219 0 .38.197.716.498.94l-2.292 3.62c-.25.396-.813.528-1.243.294l-2.034-1.101c.076-.153.124-.323.124-.503 0-.673-.605-1.219-1.35-1.219-.745 0-1.353.546-1.353 1.219s.605 1.219 1.35 1.219c.073 0 .146-.01.217-.02L8.6 18.562h10.8l2.033-4.896c.07.01.144.02.217.02.745 0 1.35-.545 1.35-1.218 0-.673-.605-1.219-1.35-1.219z" /></svg>
                            </div>
                            <div className="event-img-box" style={{ backgroundImage: `url(/assets/images/eventimg-2.png)` }}>
                                <label className="date-label">
                                    <span className="month">Sept</span>
                                    <span className="date">20</span>
                                </label>
                                <label className="event-cate-label label-blue">
                                VoD or Films
                                </label>
                            </div>
                        </div>
                        <div className='card-footer d-flex justify-content-between align-items-center'>
                            <div className='left-box d-flex align-items-center'>
                                <div className='inner-wrapper'>
                                    <button
                                        className={`app-btn-clear action-btn like-btn`}

                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 21 19'
                                        >
                                            <path
                                                fill='#FFF'
                                                d='M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z'
                                            />
                                            <path
                                                fill='#E3261A'
                                                d='M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z'
                                            />
                                        </svg>
                                    </button>
                                    <span>197k</span>
                                </div>
                                <div
                                    className='inner-wrapper sharetooltip-wrapper'
                                // onClick={() => share(a)}
                                >
                                    <button className='app-btn-clear action-btn'>
                                        <img
                                            src='/assets/images/icon-share-orange.svg'
                                            alt='Share'
                                        />
                                    </button>
                                    <div className='share-tooltip'>
                                        <div className='tooltip-inner-wrapper'>
                                            <EmailShareButton
                                                url="#"
                                            >
                                                <EmailIcon size={20} round />
                                            </EmailShareButton>
                                            <WhatsappShareButton
                                                url="#"
                                            >
                                                <WhatsappIcon size={20} round />
                                            </WhatsappShareButton>
                                            <LinkedinShareButton
                                                url="#"
                                            >
                                                <LinkedinIcon size={20} round />
                                            </LinkedinShareButton>
                                            <FacebookShareButton
                                                url="#"
                                            >
                                                <FacebookIcon size={20} round />
                                            </FacebookShareButton>
                                            <TwitterShareButton
                                                url="#"
                                            >
                                                <TwitterIcon size={20} round />
                                            </TwitterShareButton>
                                            <CopyToClipboard

                                            >
                                                <a className='copy-link-btn'>
                                                    <svg
                                                        xmlns='http://www.w3.org/2000/svg'
                                                        viewBox='0 0 24 24'
                                                    >
                                                        <path fill='none' d='M0 0h24v24H0z' />
                                                        <path d='M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z' />
                                                    </svg>
                                                </a>
                                            </CopyToClipboard>
                                        </div>
                                    </div>
                                    <span>
                                        Share
                                    </span>
                                </div>
                                <div className="inner-wrapper">
                                    <button
                                        className={`app-btn-clear action-btn bookmark-btn `}
                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 20 24'
                                        >
                                            <g fill='#FFF'>
                                                <path d='M1.17 23.94l.18.06H0V0h1.49c-.5 0-.9.4-.9.9v22.2c0 .38.24.72.58.84zM20 0v24h-1.49l.181-.01.13-.04a.91.91 0 00.59-.851V.9c0-.5-.4-.9-.9-.9H20z' />
                                                <path d='M19.41.9v22.2a.91.91 0 01-.59.851l-.13.04-.18.009c-.27 0-.52-.12-.689-.33L10 14.41l-7.82 9.27c-.17.2-.42.32-.69.32h-.14l-.18-.06a.893.893 0 01-.58-.841V.9c0-.5.4-.9.9-.9h17.02c.5 0 .9.4.9.9z' />
                                            </g>
                                            <path
                                                fill='#0095DA'
                                                d='M18.51 0H1.49c-.5 0-.9.4-.9.9v22.2c0 .381.24.721.58.841l.18.059h.14c.27 0 .52-.12.69-.32L10 14.41l7.82 9.26c.17.21.42.33.69.33l.181-.01.13-.04a.91.91 0 00.59-.851V.9a.898.898 0 00-.901-.9zm-.6 21.46L10 12.08l-7.91 9.38V1.5h15.82v19.96z'
                                            />
                                        </svg>
                                    </button>
                                    <span>
                                        Bookmark
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-12 col-md-6 col-xl-4  event-card-col">
                    <div className="article-card event-card">
                        <div className="event-card-content">
                            <div className="header-box">
                                    <h3 className="card-title">
                                        <Link href="/eventdetails">
                                    Live Event or Workshop
                                        </Link>
                                    </h3>
                                <p className="location-text">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.246 14.16"><path fill="#0095DA" d="M7.124 0a5.352 5.352 0 00-5.343 5.349c0 4.19 4.84 8.519 5.046 8.7a.45.45 0 00.592 0c.206-.182 5.046-4.51 5.046-8.7A5.35 5.35 0 007.124 0zm0 8.26a2.962 2.962 0 01-2.968-2.95c0-1.626 1.331-2.95 2.968-2.95 1.636 0 2.968 1.324 2.968 2.95 0 1.627-1.332 2.95-2.968 2.95z" /></svg>
                                    Berlin, Germany.
                                </p>
                                <svg className="premium-label" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#F58634" /><path fill="#fff" d="M19.85 19.375H8.15c-.248 0-.45.183-.45.406v.813c0 .223.202.406.45.406h11.7c.247 0 .45-.183.45-.406v-.813c0-.223-.203-.406-.45-.406zm1.8-8.125c-.745 0-1.35.546-1.35 1.219 0 .18.045.348.124.503l-2.037 1.101c-.433.234-.992.102-1.243-.294l-2.292-3.62c.301-.224.498-.56.498-.94C15.35 8.546 14.745 8 14 8c-.745 0-1.35.546-1.35 1.219 0 .38.197.716.498.94l-2.292 3.62c-.25.396-.813.528-1.243.294l-2.034-1.101c.076-.153.124-.323.124-.503 0-.673-.605-1.219-1.35-1.219-.745 0-1.353.546-1.353 1.219s.605 1.219 1.35 1.219c.073 0 .146-.01.217-.02L8.6 18.562h10.8l2.033-4.896c.07.01.144.02.217.02.745 0 1.35-.545 1.35-1.218 0-.673-.605-1.219-1.35-1.219z" /></svg>
                            </div>
                            <div className="event-img-box" style={{ backgroundImage: `url(/assets/images/eventimg-3.png)` }}>
                                <label className="date-label">
                                    <span className="month">Sept</span>
                                    <span className="date">20</span>
                                </label>
                                <label className="event-cate-label label-orange">
                                    Live
                                </label>
                            </div>
                        </div>
                        <div className='card-footer d-flex justify-content-between align-items-center'>
                            <div className='left-box d-flex align-items-center'>
                                <div className='inner-wrapper'>
                                    <button
                                        className={`app-btn-clear action-btn like-btn`}

                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 21 19'
                                        >
                                            <path
                                                fill='#FFF'
                                                d='M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z'
                                            />
                                            <path
                                                fill='#E3261A'
                                                d='M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z'
                                            />
                                        </svg>
                                    </button>
                                    <span>197k</span>
                                </div>
                                <div
                                    className='inner-wrapper sharetooltip-wrapper'
                                // onClick={() => share(a)}
                                >
                                    <button className='app-btn-clear action-btn'>
                                        <img
                                            src='/assets/images/icon-share-orange.svg'
                                            alt='Share'
                                        />
                                    </button>
                                    <div className='share-tooltip'>
                                        <div className='tooltip-inner-wrapper'>
                                            <EmailShareButton
                                                url="#"
                                            >
                                                <EmailIcon size={20} round />
                                            </EmailShareButton>
                                            <WhatsappShareButton
                                                url="#"
                                            >
                                                <WhatsappIcon size={20} round />
                                            </WhatsappShareButton>
                                            <LinkedinShareButton
                                                url="#"
                                            >
                                                <LinkedinIcon size={20} round />
                                            </LinkedinShareButton>
                                            <FacebookShareButton
                                                url="#"
                                            >
                                                <FacebookIcon size={20} round />
                                            </FacebookShareButton>
                                            <TwitterShareButton
                                                url="#"
                                            >
                                                <TwitterIcon size={20} round />
                                            </TwitterShareButton>
                                            <CopyToClipboard

                                            >
                                                <a className='copy-link-btn'>
                                                    <svg
                                                        xmlns='http://www.w3.org/2000/svg'
                                                        viewBox='0 0 24 24'
                                                    >
                                                        <path fill='none' d='M0 0h24v24H0z' />
                                                        <path d='M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z' />
                                                    </svg>
                                                </a>
                                            </CopyToClipboard>
                                        </div>
                                    </div>
                                    <span>
                                        Share
                                    </span>
                                </div>
                                <div className="inner-wrapper">
                                    <button
                                        className={`app-btn-clear action-btn bookmark-btn `}
                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 20 24'
                                        >
                                            <g fill='#FFF'>
                                                <path d='M1.17 23.94l.18.06H0V0h1.49c-.5 0-.9.4-.9.9v22.2c0 .38.24.72.58.84zM20 0v24h-1.49l.181-.01.13-.04a.91.91 0 00.59-.851V.9c0-.5-.4-.9-.9-.9H20z' />
                                                <path d='M19.41.9v22.2a.91.91 0 01-.59.851l-.13.04-.18.009c-.27 0-.52-.12-.689-.33L10 14.41l-7.82 9.27c-.17.2-.42.32-.69.32h-.14l-.18-.06a.893.893 0 01-.58-.841V.9c0-.5.4-.9.9-.9h17.02c.5 0 .9.4.9.9z' />
                                            </g>
                                            <path
                                                fill='#0095DA'
                                                d='M18.51 0H1.49c-.5 0-.9.4-.9.9v22.2c0 .381.24.721.58.841l.18.059h.14c.27 0 .52-.12.69-.32L10 14.41l7.82 9.26c.17.21.42.33.69.33l.181-.01.13-.04a.91.91 0 00.59-.851V.9a.898.898 0 00-.901-.9zm-.6 21.46L10 12.08l-7.91 9.38V1.5h15.82v19.96z'
                                            />
                                        </svg>
                                    </button>
                                    <span>
                                        Bookmark
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <AddContainer1/>
            <div className="row event-card-row">
            <div className="col-sm-12 col-md-6 col-xl-4  event-card-col">
                    <div className="article-card event-card">
                        <div className="event-card-content">
                            <div className="header-box">
                                    <h3 className="card-title">
                                        <Link href="/eventdetails">
                                        Berlin Diwali Party 2021
                                        </Link>
                                    </h3>
                                <p className="location-text">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.246 14.16"><path fill="#0095DA" d="M7.124 0a5.352 5.352 0 00-5.343 5.349c0 4.19 4.84 8.519 5.046 8.7a.45.45 0 00.592 0c.206-.182 5.046-4.51 5.046-8.7A5.35 5.35 0 007.124 0zm0 8.26a2.962 2.962 0 01-2.968-2.95c0-1.626 1.331-2.95 2.968-2.95 1.636 0 2.968 1.324 2.968 2.95 0 1.627-1.332 2.95-2.968 2.95z" /></svg>
                                    Berlin, Germany.
                                </p>
                                <svg className="premium-label" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#F58634" /><path fill="#fff" d="M19.85 19.375H8.15c-.248 0-.45.183-.45.406v.813c0 .223.202.406.45.406h11.7c.247 0 .45-.183.45-.406v-.813c0-.223-.203-.406-.45-.406zm1.8-8.125c-.745 0-1.35.546-1.35 1.219 0 .18.045.348.124.503l-2.037 1.101c-.433.234-.992.102-1.243-.294l-2.292-3.62c.301-.224.498-.56.498-.94C15.35 8.546 14.745 8 14 8c-.745 0-1.35.546-1.35 1.219 0 .38.197.716.498.94l-2.292 3.62c-.25.396-.813.528-1.243.294l-2.034-1.101c.076-.153.124-.323.124-.503 0-.673-.605-1.219-1.35-1.219-.745 0-1.353.546-1.353 1.219s.605 1.219 1.35 1.219c.073 0 .146-.01.217-.02L8.6 18.562h10.8l2.033-4.896c.07.01.144.02.217.02.745 0 1.35-.545 1.35-1.218 0-.673-.605-1.219-1.35-1.219z" /></svg>
                            </div>
                            <div className="event-img-box" style={{ backgroundImage: `url(/assets/images/eventimg-1.png)` }}>
                                <label className="date-label">
                                    <span className="month">Sept</span>
                                    <span className="date">20</span>
                                </label>
                                <label className="event-cate-label label-black">
                                    In-Person
                                </label>
                            </div>
                        </div>
                        <div className='card-footer d-flex justify-content-between align-items-center'>
                            <div className='left-box d-flex align-items-center'>
                                <div className='inner-wrapper'>
                                    <button
                                        className={`app-btn-clear action-btn like-btn`}

                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 21 19'
                                        >
                                            <path
                                                fill='#FFF'
                                                d='M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z'
                                            />
                                            <path
                                                fill='#E3261A'
                                                d='M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z'
                                            />
                                        </svg>
                                    </button>
                                    <span>197k</span>
                                </div>
                                <div
                                    className='inner-wrapper sharetooltip-wrapper'
                                // onClick={() => share(a)}
                                >
                                    <button className='app-btn-clear action-btn'>
                                        <img
                                            src='/assets/images/icon-share-orange.svg'
                                            alt='Share'
                                        />
                                    </button>
                                    <div className='share-tooltip'>
                                        <div className='tooltip-inner-wrapper'>
                                            <EmailShareButton
                                                url="#"
                                            >
                                                <EmailIcon size={20} round />
                                            </EmailShareButton>
                                            <WhatsappShareButton
                                                url="#"
                                            >
                                                <WhatsappIcon size={20} round />
                                            </WhatsappShareButton>
                                            <LinkedinShareButton
                                                url="#"
                                            >
                                                <LinkedinIcon size={20} round />
                                            </LinkedinShareButton>
                                            <FacebookShareButton
                                                url="#"
                                            >
                                                <FacebookIcon size={20} round />
                                            </FacebookShareButton>
                                            <TwitterShareButton
                                                url="#"
                                            >
                                                <TwitterIcon size={20} round />
                                            </TwitterShareButton>
                                            <CopyToClipboard

                                            >
                                                <a className='copy-link-btn'>
                                                    <svg
                                                        xmlns='http://www.w3.org/2000/svg'
                                                        viewBox='0 0 24 24'
                                                    >
                                                        <path fill='none' d='M0 0h24v24H0z' />
                                                        <path d='M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z' />
                                                    </svg>
                                                </a>
                                            </CopyToClipboard>
                                        </div>
                                    </div>
                                    <span>
                                        Share
                                    </span>
                                </div>
                                <div className="inner-wrapper">
                                    <button
                                        className={`app-btn-clear action-btn bookmark-btn `}
                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 20 24'
                                        >
                                            <g fill='#FFF'>
                                                <path d='M1.17 23.94l.18.06H0V0h1.49c-.5 0-.9.4-.9.9v22.2c0 .38.24.72.58.84zM20 0v24h-1.49l.181-.01.13-.04a.91.91 0 00.59-.851V.9c0-.5-.4-.9-.9-.9H20z' />
                                                <path d='M19.41.9v22.2a.91.91 0 01-.59.851l-.13.04-.18.009c-.27 0-.52-.12-.689-.33L10 14.41l-7.82 9.27c-.17.2-.42.32-.69.32h-.14l-.18-.06a.893.893 0 01-.58-.841V.9c0-.5.4-.9.9-.9h17.02c.5 0 .9.4.9.9z' />
                                            </g>
                                            <path
                                                fill='#0095DA'
                                                d='M18.51 0H1.49c-.5 0-.9.4-.9.9v22.2c0 .381.24.721.58.841l.18.059h.14c.27 0 .52-.12.69-.32L10 14.41l7.82 9.26c.17.21.42.33.69.33l.181-.01.13-.04a.91.91 0 00.59-.851V.9a.898.898 0 00-.901-.9zm-.6 21.46L10 12.08l-7.91 9.38V1.5h15.82v19.96z'
                                            />
                                        </svg>
                                    </button>
                                    <span>
                                        Bookmark
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-12 col-md-6 col-xl-4  event-card-col">
                    <div className="article-card event-card">
                        <div className="event-card-content">
                            <div className="header-box">
                                    <h3 className="card-title">
                                        <Link href="/eventdetails">
                                        Live singing concert
                                        </Link>
                                    </h3>
                                <p className="location-text">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.246 14.16"><path fill="#0095DA" d="M7.124 0a5.352 5.352 0 00-5.343 5.349c0 4.19 4.84 8.519 5.046 8.7a.45.45 0 00.592 0c.206-.182 5.046-4.51 5.046-8.7A5.35 5.35 0 007.124 0zm0 8.26a2.962 2.962 0 01-2.968-2.95c0-1.626 1.331-2.95 2.968-2.95 1.636 0 2.968 1.324 2.968 2.95 0 1.627-1.332 2.95-2.968 2.95z" /></svg>
                                    Berlin, Germany.
                                </p>
                                <svg className="premium-label" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#F58634" /><path fill="#fff" d="M19.85 19.375H8.15c-.248 0-.45.183-.45.406v.813c0 .223.202.406.45.406h11.7c.247 0 .45-.183.45-.406v-.813c0-.223-.203-.406-.45-.406zm1.8-8.125c-.745 0-1.35.546-1.35 1.219 0 .18.045.348.124.503l-2.037 1.101c-.433.234-.992.102-1.243-.294l-2.292-3.62c.301-.224.498-.56.498-.94C15.35 8.546 14.745 8 14 8c-.745 0-1.35.546-1.35 1.219 0 .38.197.716.498.94l-2.292 3.62c-.25.396-.813.528-1.243.294l-2.034-1.101c.076-.153.124-.323.124-.503 0-.673-.605-1.219-1.35-1.219-.745 0-1.353.546-1.353 1.219s.605 1.219 1.35 1.219c.073 0 .146-.01.217-.02L8.6 18.562h10.8l2.033-4.896c.07.01.144.02.217.02.745 0 1.35-.545 1.35-1.218 0-.673-.605-1.219-1.35-1.219z" /></svg>
                            </div>
                            <div className="event-img-box" style={{ backgroundImage: `url(/assets/images/eventimg-2.png)` }}>
                                <label className="date-label">
                                    <span className="month">Oct</span>
                                    <span className="date">15</span>
                                </label>
                                <label className="event-cate-label label-orange">
                                    Live
                                </label>
                            </div>
                        </div>
                        <div className='card-footer d-flex justify-content-between align-items-center'>
                            <div className='left-box d-flex align-items-center'>
                                <div className='inner-wrapper'>
                                    <button
                                        className={`app-btn-clear action-btn like-btn`}

                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 21 19'
                                        >
                                            <path
                                                fill='#FFF'
                                                d='M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z'
                                            />
                                            <path
                                                fill='#E3261A'
                                                d='M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z'
                                            />
                                        </svg>
                                    </button>
                                    <span>197k</span>
                                </div>
                                <div
                                    className='inner-wrapper sharetooltip-wrapper'
                                // onClick={() => share(a)}
                                >
                                    <button className='app-btn-clear action-btn'>
                                        <img
                                            src='/assets/images/icon-share-orange.svg'
                                            alt='Share'
                                        />
                                    </button>
                                    <div className='share-tooltip'>
                                        <div className='tooltip-inner-wrapper'>
                                            <EmailShareButton
                                                url="#"
                                            >
                                                <EmailIcon size={20} round />
                                            </EmailShareButton>
                                            <WhatsappShareButton
                                                url="#"
                                            >
                                                <WhatsappIcon size={20} round />
                                            </WhatsappShareButton>
                                            <LinkedinShareButton
                                                url="#"
                                            >
                                                <LinkedinIcon size={20} round />
                                            </LinkedinShareButton>
                                            <FacebookShareButton
                                                url="#"
                                            >
                                                <FacebookIcon size={20} round />
                                            </FacebookShareButton>
                                            <TwitterShareButton
                                                url="#"
                                            >
                                                <TwitterIcon size={20} round />
                                            </TwitterShareButton>
                                            <CopyToClipboard

                                            >
                                                <a className='copy-link-btn'>
                                                    <svg
                                                        xmlns='http://www.w3.org/2000/svg'
                                                        viewBox='0 0 24 24'
                                                    >
                                                        <path fill='none' d='M0 0h24v24H0z' />
                                                        <path d='M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z' />
                                                    </svg>
                                                </a>
                                            </CopyToClipboard>
                                        </div>
                                    </div>
                                    <span>
                                        Share
                                    </span>
                                </div>
                                <div className="inner-wrapper">
                                    <button
                                        className={`app-btn-clear action-btn bookmark-btn `}
                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 20 24'
                                        >
                                            <g fill='#FFF'>
                                                <path d='M1.17 23.94l.18.06H0V0h1.49c-.5 0-.9.4-.9.9v22.2c0 .38.24.72.58.84zM20 0v24h-1.49l.181-.01.13-.04a.91.91 0 00.59-.851V.9c0-.5-.4-.9-.9-.9H20z' />
                                                <path d='M19.41.9v22.2a.91.91 0 01-.59.851l-.13.04-.18.009c-.27 0-.52-.12-.689-.33L10 14.41l-7.82 9.27c-.17.2-.42.32-.69.32h-.14l-.18-.06a.893.893 0 01-.58-.841V.9c0-.5.4-.9.9-.9h17.02c.5 0 .9.4.9.9z' />
                                            </g>
                                            <path
                                                fill='#0095DA'
                                                d='M18.51 0H1.49c-.5 0-.9.4-.9.9v22.2c0 .381.24.721.58.841l.18.059h.14c.27 0 .52-.12.69-.32L10 14.41l7.82 9.26c.17.21.42.33.69.33l.181-.01.13-.04a.91.91 0 00.59-.851V.9a.898.898 0 00-.901-.9zm-.6 21.46L10 12.08l-7.91 9.38V1.5h15.82v19.96z'
                                            />
                                        </svg>
                                    </button>
                                    <span>
                                        Bookmark
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-12 col-md-6 col-xl-4  event-card-col">
                    <div className="article-card event-card">
                        <div className="event-card-content">
                            <div className="header-box">
                                    <h3 className="card-title">
                                        <Link href="/eventdetails">
                                        IndoGerman Film Week
                                        </Link>
                                    </h3>
                                <p className="location-text">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.246 14.16"><path fill="#0095DA" d="M7.124 0a5.352 5.352 0 00-5.343 5.349c0 4.19 4.84 8.519 5.046 8.7a.45.45 0 00.592 0c.206-.182 5.046-4.51 5.046-8.7A5.35 5.35 0 007.124 0zm0 8.26a2.962 2.962 0 01-2.968-2.95c0-1.626 1.331-2.95 2.968-2.95 1.636 0 2.968 1.324 2.968 2.95 0 1.627-1.332 2.95-2.968 2.95z" /></svg>
                                    Berlin, Germany.
                                </p>
                                <svg className="premium-label" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#F58634" /><path fill="#fff" d="M19.85 19.375H8.15c-.248 0-.45.183-.45.406v.813c0 .223.202.406.45.406h11.7c.247 0 .45-.183.45-.406v-.813c0-.223-.203-.406-.45-.406zm1.8-8.125c-.745 0-1.35.546-1.35 1.219 0 .18.045.348.124.503l-2.037 1.101c-.433.234-.992.102-1.243-.294l-2.292-3.62c.301-.224.498-.56.498-.94C15.35 8.546 14.745 8 14 8c-.745 0-1.35.546-1.35 1.219 0 .38.197.716.498.94l-2.292 3.62c-.25.396-.813.528-1.243.294l-2.034-1.101c.076-.153.124-.323.124-.503 0-.673-.605-1.219-1.35-1.219-.745 0-1.353.546-1.353 1.219s.605 1.219 1.35 1.219c.073 0 .146-.01.217-.02L8.6 18.562h10.8l2.033-4.896c.07.01.144.02.217.02.745 0 1.35-.545 1.35-1.218 0-.673-.605-1.219-1.35-1.219z" /></svg>
                            </div>
                            <div className="event-img-box" style={{ backgroundImage: `url(/assets/images/eventimg-3.png)` }}>
                                <label className="date-label">
                                    <span className="month">Nov</span>
                                    <span className="date">02</span>
                                </label>
                                <label className="event-cate-label label-blue">
                                VoD or Films
                                </label>
                            </div>
                        </div>
                        <div className='card-footer d-flex justify-content-between align-items-center'>
                            <div className='left-box d-flex align-items-center'>
                                <div className='inner-wrapper'>
                                    <button
                                        className={`app-btn-clear action-btn like-btn`}

                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 21 19'
                                        >
                                            <path
                                                fill='#FFF'
                                                d='M21 6.42c0 1.81-.66 3.46-2.08 5.2-1.27 1.56-3.1 3.14-5.22 4.979l-.33-.39.28.43c-.71.62-1.511 1.311-2.341 2.051-.219.2-.509.31-.809.31s-.59-.11-.81-.31c-.85-.75-1.66-1.46-2.38-2.08-2.13-1.851-3.96-3.431-5.23-4.99C.66 9.88 0 8.22 0 6.42c0-1.76.59-3.38 1.67-4.56A5.576 5.576 0 015.87 0c1.21 0 2.32.39 3.3 1.16.49.39.94.86 1.33 1.41.39-.55.84-1.02 1.33-1.41C12.81.39 13.92 0 15.13 0c1.62 0 3.12.66 4.2 1.86C20.41 3.04 21 4.66 21 6.42z'
                                            />
                                            <path
                                                fill='#E3261A'
                                                d='M13.7 16.6c2.12-1.84 3.95-3.42 5.22-4.979C20.34 9.88 21 8.23 21 6.42c0-1.76-.59-3.38-1.67-4.56A5.592 5.592 0 0015.13 0c-1.21 0-2.32.39-3.3 1.16-.49.39-.94.86-1.33 1.41-.39-.55-.84-1.02-1.33-1.41C8.19.39 7.08 0 5.87 0c-1.63 0-3.12.66-4.2 1.86C.59 3.04 0 4.66 0 6.42c0 1.8.66 3.46 2.08 5.2 1.27 1.56 3.1 3.14 5.23 4.99.72.62 1.53 1.33 2.38 2.08.22.2.51.31.81.31s.59-.11.81-.31c.83-.74 1.631-1.431 2.341-2.051m4.489-5.649c-1.21 1.49-3.01 3.05-5.09 4.85l-.05.05c-.71.61-1.52 1.311-2.35 2.051a.22.22 0 01-.3 0c-.84-.75-1.66-1.46-2.4-2.101-2.08-1.8-3.88-3.359-5.09-4.85C1.59 9.43 1 7.98 1 6.42c0-1.51.5-2.89 1.41-3.89C3.3 1.54 4.53 1 5.87 1c.98 0 1.88.32 2.68.94.42.33.8.74 1.13 1.21h.01l.81 1.15.82-1.15c.33-.47.71-.88 1.13-1.21.8-.62 1.7-.94 2.68-.94 1.34 0 2.57.54 3.46 1.53.91 1 1.41 2.38 1.41 3.89 0 1.56-.59 3.01-1.86 4.57z'
                                            />
                                        </svg>
                                    </button>
                                    <span>197k</span>
                                </div>
                                <div
                                    className='inner-wrapper sharetooltip-wrapper'
                                // onClick={() => share(a)}
                                >
                                    <button className='app-btn-clear action-btn'>
                                        <img
                                            src='/assets/images/icon-share-orange.svg'
                                            alt='Share'
                                        />
                                    </button>
                                    <div className='share-tooltip'>
                                        <div className='tooltip-inner-wrapper'>
                                            <EmailShareButton
                                                url="#"
                                            >
                                                <EmailIcon size={20} round />
                                            </EmailShareButton>
                                            <WhatsappShareButton
                                                url="#"
                                            >
                                                <WhatsappIcon size={20} round />
                                            </WhatsappShareButton>
                                            <LinkedinShareButton
                                                url="#"
                                            >
                                                <LinkedinIcon size={20} round />
                                            </LinkedinShareButton>
                                            <FacebookShareButton
                                                url="#"
                                            >
                                                <FacebookIcon size={20} round />
                                            </FacebookShareButton>
                                            <TwitterShareButton
                                                url="#"
                                            >
                                                <TwitterIcon size={20} round />
                                            </TwitterShareButton>
                                            <CopyToClipboard

                                            >
                                                <a className='copy-link-btn'>
                                                    <svg
                                                        xmlns='http://www.w3.org/2000/svg'
                                                        viewBox='0 0 24 24'
                                                    >
                                                        <path fill='none' d='M0 0h24v24H0z' />
                                                        <path d='M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z' />
                                                    </svg>
                                                </a>
                                            </CopyToClipboard>
                                        </div>
                                    </div>
                                    <span>
                                        Share
                                    </span>
                                </div>
                                <div className="inner-wrapper">
                                    <button
                                        className={`app-btn-clear action-btn bookmark-btn `}
                                    >
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            viewBox='0 0 20 24'
                                        >
                                            <g fill='#FFF'>
                                                <path d='M1.17 23.94l.18.06H0V0h1.49c-.5 0-.9.4-.9.9v22.2c0 .38.24.72.58.84zM20 0v24h-1.49l.181-.01.13-.04a.91.91 0 00.59-.851V.9c0-.5-.4-.9-.9-.9H20z' />
                                                <path d='M19.41.9v22.2a.91.91 0 01-.59.851l-.13.04-.18.009c-.27 0-.52-.12-.689-.33L10 14.41l-7.82 9.27c-.17.2-.42.32-.69.32h-.14l-.18-.06a.893.893 0 01-.58-.841V.9c0-.5.4-.9.9-.9h17.02c.5 0 .9.4.9.9z' />
                                            </g>
                                            <path
                                                fill='#0095DA'
                                                d='M18.51 0H1.49c-.5 0-.9.4-.9.9v22.2c0 .381.24.721.58.841l.18.059h.14c.27 0 .52-.12.69-.32L10 14.41l7.82 9.26c.17.21.42.33.69.33l.181-.01.13-.04a.91.91 0 00.59-.851V.9a.898.898 0 00-.901-.9zm-.6 21.46L10 12.08l-7.91 9.38V1.5h15.82v19.96z'
                                            />
                                        </svg>
                                    </button>
                                    <span>
                                        Bookmark
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>)
}