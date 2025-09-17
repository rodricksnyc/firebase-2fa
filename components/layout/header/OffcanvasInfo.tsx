import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, Fragment } from "react";
// import logo from "@/public/images/offcanvas-logo.png";

const OffcanvasInfo = ({ isOpen, setIsOpen }: any) => {
  return (
    <>
      <div
        className={"offcanvas-info" + (isOpen ? " offcanvas-info-active" : " ")}
      >
        <div className="offcanvas-info__inner">
          <div className="offcanvas-info__intro">
            <div className="offcanvas-info__logo">
            <img style={{height:"50px"}} src="https://ushbc.blueberry.org/wp-content/mu-plugins/blueberry-base/static/images/logos/ushbc.svg"/>
            </div>
            <h4>BerrySmart Data and Insights Center</h4>
          </div>
          <div className="offcanvas-info__content">
            <h5>Contact Us</h5>
            <h6 style={{color:"black"}}>Joe Vargas, Director of Business Intelligence</h6>


            <ul>
              <li>

                <a href="mailto:jvargas@blueberry.org"><span className="material-symbols-outlined">mail</span> jvargas@blueberry.org</a>
              </li>
              <li>
                <a href="tel:1916-461-2041"><span className="material-symbols-outlined">phone</span> 916.461.2041| EXT 18</a>
              </li>

            </ul>
          </div>
          {/*<div className="offcanvas-info__form">
            <h5>Subscribe to newsletter</h5>
            <form action="#" method="post" autoComplete="off">
              <div className="subscribe-form">
                <input
                  type="email"
                  name="subscribe-newsletter"
                  id="subscribeNewsletter"
                  placeholder="Email"
                  required
                />
                <button
                  type="submit"
                  aria-label="subscribe newsletter"
                  title="subscribe newsletter"
                >
                  <i className="material-symbols-outlined">send</i>
                </button>
              </div>
            </form>
          </div>*/}
          <div className="offcanvas-info__footer">
            <p className="tertiary-text">Follow Us :</p>
            <div className="social">
              <Link
                href="https://www.facebook.com/Blueberries/"
                target="_blank"
                aria-label="share us on facebook"
                title="facebook"
              >
                <i className="bi bi-facebook"></i>
              </Link>
              <Link
                href="https://www.instagram.com/blueberries"
                target="_blank"
                aria-label="share us on instagram"
                title="instagram"
              >
                <i className="bi bi-instagram"></i>
              </Link>
              <Link
                href="https://x.com/i/flow/login?redirect_after_login=%2Fblueberries"
                target="_blank"
                aria-label="share us on twitter"
                title="twitter"
              >
                <i className="bi bi-twitter-x"></i>
              </Link>
              <Link
                href="https://www.pinterest.com/blueberries/"
                target="_blank"
                aria-label="share us on pinterest"
                title="linkedin"
              >
                <i className="bi bi-pinterest"></i>
              </Link>


              <Link
                href="https://www.youtube.com/littlebluedynamos"
                target="_blank"
                aria-label="share us on youtube"
                title="instagram"
              >
                <i className="bi bi-youtube"></i>
              </Link>


              <Link
                href="https://www.threads.net/@blueberries"
                target="_blank"
                aria-label="share us on threads"
                title="instagram"
              >
              <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" className="bi bi-threads" viewBox="0 0 16 16">
    <path d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802.756-1.081 1.753-1.502 3.132-1.502.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137 0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994 1 2.034 4.482 0 8.044 0 9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79 0 4.143 2.254 6.343 5.63 6.343 2.777 0 4.847-1.443 4.847-3.556 0-1.438-1.208-2.127-1.27-2.127-.236 1.234-.868 3.31-3.644 3.31-1.618 0-3.013-1.118-3.013-2.582 0-2.09 1.984-2.847 3.55-2.847.586 0 1.294.04 1.663.114 0-.637-.54-1.728-1.9-1.728-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416 0 .878 1.043 1.168 1.6 1.168 1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"/>
  </svg>
              </Link>






            </div>
          </div>
        </div>
        <button
          className="close-offcanvas-info"
          aria-label="close offcanvas info"
          onClick={() => setIsOpen(false)}
        >
          <i className="bi bi-x-lg"></i>
        </button>
      </div>
      <div
        className={
          "offcanvas-info-backdrop " +
          (isOpen ? " offcanvas-info-backdrop-active" : " ")
        }
        onClick={() => setIsOpen(false)}
      ></div>
    </>
  );
};

export default OffcanvasInfo;
