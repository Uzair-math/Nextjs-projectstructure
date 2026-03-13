'use client';

import { Container } from 'react-bootstrap';
// import Button from 'react-bootstrap/Button';
// import Card from 'react-bootstrap/Card';
import data from '../../data/posts.json'
import Link from 'next/link';

import styles from "../../styles/header.module.css"

function PostCardComponent() {
  return (
    <>
      <Container style={{ maxWidth: "1200px", margin: '0 auto' }}>
        <div className='h-75 mt-5'>
          <div className='flex justify-content-between gap-4 rounded'>
            {data.map((post) => (
              <Link key={post.id} href={`/posts/${post.id}`} style={{ textDecoration: "none" }}>
                <div className="card">
                  <img src={post.image} className="card-img-top" style={{ width: "100%", height: "200px"}} alt="..." />
                  <div className="card-body" >
                    <h5 className="card-title" >{post.name}</h5>
                    <p className="card-text" style={{ textDecoration: "none"}}>{post.description}</p>
                  </div>
                  <button className="btn btn-primary ">
                    Read Post
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>

    </>
  );
}

export default PostCardComponent;
