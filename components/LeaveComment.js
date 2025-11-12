/** @format */

import React from "react";
import { FormGroup, Input } from "reactstrap";

export default function LeaveComment() {
  return (
    <div className="comment-view leave-comment">
      <div className="comment-title-wrap">
        <h3 className="comment-title">Leave a comment</h3>
      </div>
      <FormGroup>
        <Input
          rows="4"
          type="textarea"
          name="text"
          id="exampleText"
          className="form-contrl"
          placeholder="Your Comment*"
        />
      </FormGroup>

      <div className="btn-block">
        <button class="custom-primary  text-uppercase" type="button">
          Submit comment
        </button>
      </div>
    </div>
  );
}
