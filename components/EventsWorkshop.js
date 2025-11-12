import React, { useState, useRef, useEffect } from 'react';
import * as Icon from 'react-feather';
import { Button, Form, FormGroup, Label, Input, FormText } from 'reactstrap';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import EventCardsListing from '../components/EventCardsListing';

export default function EventsWorkshop() {
    const [filterEnabled, setFilterEnabled] = useState(false);

    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1);

    const [startDate, setStartDate] = useState(yesterday);
    const [endDate, setEndDate] = useState(today);

    const onChange = (dates) => {
        const [start, end] = dates;
        setStartDate(start);
        setEndDate(end);
    };

    const searchBoxRef = useRef(null);
    //deletct mouse click on outside of search box
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target)
      ) {
        setFilterEnabled(false);
      }
    }
    // Bind the event listener
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [searchBoxRef]);
    return (
        <>
            <section className="section-eventworkshop common-pad">
                <div className="container-center">
                    <h2 class="common-header">Events &#38; Workshop</h2>
                    <div className="action-row d-flex align-items-center flex-wrap">
                        <div className="filter-labels">
                            <label>
                                <span>Free</span>
                                <button className="btn">
                                    <Icon.X size={20} />
                                </button>
                            </label>
                            <label>
                                <span>Berlin</span>
                                <button className="btn">
                                    <Icon.X size={20} />
                                </button>
                            </label>
                            <label>
                                <span>21 May to 24 May</span>
                                <button className="btn">
                                    <Icon.X size={20} />
                                </button>
                            </label>
                        </div>
                        <div className="filter-dropdown ml-auto">
                            <div className="dropdown">
                                <button className="btn btn-secondary" onClick={() => { setFilterEnabled(!filterEnabled) }}>
                                    <label>Filter By</label>
                                </button>
                                <div ref={searchBoxRef}  className={`cust-filter-box ${filterEnabled ? "" : "d-none"}`}>
                                    <Form >
                                        <div className="row">
                                            <div className="col-sm-12 col-md-6">
                                                <FormGroup>
                                                    <Label className="app-input-label">Event &#38; Workshop Type</Label>
                                                    <Input type="select" className="app-input-ctrl">
                                                        <option>Free</option>
                                                        <option>Paid</option>
                                                    </Input>
                                                </FormGroup>
                                            </div>
                                            <div className="col-sm-12 col-md-6">
                                                <FormGroup>
                                                    <Label className="app-input-label">Event &#38; Workshop Category</Label>
                                                    <Input type="select" className="app-input-ctrl">
                                                        <option>In-Person</option>
                                                        <option>Live</option>
                                                        <option>VoD or Films</option>
                                                    </Input>
                                                </FormGroup>
                                            </div>
                                            <div className="col-sm-12 col-md-6">
                                                <FormGroup>
                                                    <Label className="app-input-label">Event &#38; Workshop City</Label>
                                                    <Input type="select" className="app-input-ctrl">
                                                        <option>Berlin</option>
                                                        <option>Hamburg</option>
                                                        <option>Munich </option>
                                                        
                                                    </Input>
                                                </FormGroup>
                                            </div>
                                            <div className="col-sm-12 col-md-6">
                                                <FormGroup>
                                                    <Label className="app-input-label">Event &#38; Workshop Date</Label>
                                                    <DatePicker
                                                        id=""
                                                        selected=""
                                                        selectsRange
                                                        startDate={startDate}
                                                        endDate={endDate}
                                                        onChange={onChange}
                                                        customInput={<Input type="text" className="app-input-ctrl" />}
                                                    />
                                                </FormGroup>
                                            </div>
                                        </div>
                                        <div className="btn-box d-flex flex-wrap justify-content-center">
                                            <button className="filter-btn app-btn-primary ">Reset Filter</button>
                                            <button className="filter-btn app-btn-blue " onClick={() => { setFilterEnabled(!filterEnabled) }}>Apply Filter</button>
                                        </div>
                                    </Form>
                                </div>
                            </div>
                        </div>
                    </div>
                    <EventCardsListing />
                    <div className="d-flex justify-content-end pt-3 app-pagination-wrapper">
                        <div className="app-pagination">
                            <a className="prevNext-btn prev-btn disabled-btn">
                                <Icon.ChevronLeft size={25} />
                                <span>Prev</span>
                            </a>
                            <div className="page-counts">
                                <a className="page-btn active-page">1</a>
                                <a class="page-btn ">2</a>
                            </div>
                            <a className="prevNext-btn prev-btn">
                                <span>Next</span>
                                <Icon.ChevronRight size={25} />
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}