"use client";

import Container from "../../../components/Container";
import data from "../../../data/posts.json";
import { useState, use } from "react";
// import Image from "../../../assets/img (19).webp"
// import Image from 'next/image';

export default function SinglePost({ params }) {

    const { id } = use(params); 

const post = data.find((p) => p.id === Number(id));

  if (!post) {
    return <h1>Post not found</h1>;
  }

  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const addComment = () => {
    if (!text) return;
    setComments([...comments, text]);
    setText("");
  };

  return (

    <div className="container mx-auto">
      <div style={{ width: "100%"}}>
        <img src={post.image} style={{ height: "50%"}} />
      </div>
      <h2>{post.name}</h2>
      <p>{post.description}</p>
      <h3>Comments</h3>
     
      {/* <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write comment"
      />
      <button onClick={addComment}>Add Comment</button> */}
      <section style={{backgroundColor: "#eee"}}>
        <div className="container my-5 py-5">
          <div className="row d-flex justify-content-center">
            <div className="col-md-12 col-lg-10 col-xl-8">
              <div className="card">
          
                <div className="card-footer py-3 border-0" style={{backgroundColor: "#f8f9fa;"}}>
                  <div className="d-flex flex-start w-100">
                    <img className="rounded-circle shadow-1-strong me-3"
                      src="/img (19).webp" alt="avatar" style={{ width: "50px", height: "50px"}} />
                    <div data-mdb-input-init className="form-outline w-100">
                      <textarea className="form-control" placeholder="Please Write Comments...." id="textAreaExample" rows="4"
                        style={{background: "#fff"}} onChange={(e) => setText(e.target.value)} value={text}></textarea>
                      {/* <label className="form-label">Message</label> */}
                    </div>
                  </div>
                  <div className="float-end mt-2 pt-1">
                    <button  type="button" data-mdb-button-init data-mdb-ripple-init className="btn btn-primary btn-sm" onClick={addComment}>Post Comments</button>
                    {/* <button  type="button" data-mdb-button-init data-mdb-ripple-init className="btn btn-outline-primary btn-sm">Cancel</button> */}
                  </div>
                  <br />
                    <div style={{marginTop: "40px"}}>

                   {comments.map((c, i) => (
        <div key={i} style={{ border: "1px solid gray", margin: "5px", padding: "5px" }}>
          {c}
        </div>
      ))}
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}