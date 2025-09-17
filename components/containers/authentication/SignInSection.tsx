"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import google from "@/public/images/google.png";
import { signInWithEmailAndPassword, RecaptchaVerifier, multiFactor, PhoneAuthProvider, PhoneMultiFactorGenerator, getMultiFactorResolver, sendEmailVerification, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../../utils/firebaseConfig';
import { Button, Form, Alert } from "react-bootstrap";

interface User {
}

const SignInSection = ({ router }:{ router:any }) => {
  const [user, setUser] = useState<any>();
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [is2faSetup, setIs2faSetup] = useState(true); // Add state to track 2FA setup
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState();
  const [show, setShow] = useState(false);
  const [error, setError] = useState('Wrong Password!')

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handlePhoneNumberChange = (event:any) => {
    setPhoneNumber(event.target.value)
  };

  const registerMFA = (event:any, userData:any) => {
    event.preventDefault();

    const existingContainer = document.getElementById('recaptcha-container');
    if (existingContainer) {
      existingContainer.remove();
    }

    const newContainer = document.createElement('div');
    newContainer.id = 'recaptcha-container';
    document.body.appendChild(newContainer);

    const recaptchaVerifier = new RecaptchaVerifier(auth,
      newContainer,
      {
        'size': 'invisible',
        'callback': (response:any) => response,
      },
    );


    // Enable SMS 2FA
    multiFactor(userData).getSession().then((multiFactorSession) => {
      const phoneAuthProvider = new PhoneAuthProvider(auth);
      const phoneInfoOptions = {
        phoneNumber: phoneNumber,
        session: multiFactorSession
      }

      phoneAuthProvider.verifyPhoneNumber(phoneInfoOptions, recaptchaVerifier)
        .then((verificationId) => {
          const verificationCode:any = prompt("Verify Phone Number: We sent and SMS code to your phone number. *Please hit cancel if you do not receive a prompt and enter your phone number again.");
          const cred = PhoneAuthProvider.credential(verificationId, verificationCode)
          const multiFactorAssertion = PhoneMultiFactorGenerator.assertion(cred);

          multiFactor(user).enroll(multiFactorAssertion, "Personal Phone Number")
          .then((userCredential) => {

            window.location.href = "/about-us";
          })
          .catch((error) => {
            console.error("Verification failed:", error);
            recaptchaVerifier.clear();
          })
        })
        .catch((error) => {
          console.error("Verification failed:", error);
          recaptchaVerifier.clear();
        })
    })
  };


  const onLogin = async (e:any) => {
    e.preventDefault();

    const existingContainer = document.getElementById('recaptcha-container');
    if (existingContainer) {
      existingContainer.remove();
    }

    const newContainer = document.createElement('div');
    newContainer.id = 'recaptcha-container';
    document.body.appendChild(newContainer);

    const recaptchaVerifier = new RecaptchaVerifier(auth,
      newContainer,
      {
        'size': 'invisible',
        'callback': (response:any) => response,
      },
    );

    try {
      await signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          const user = userCredential.user;
          if (userCredential) {
            setUser(user);
            console.log(userCredential);
          }
          if (!user.emailVerified) {
            setIsEmailVerified(true);
            sendEmailVerification(user);
          } else {
            if (!multiFactor(user).enrolledFactors.length) {
              setIs2faSetup(false);
            } else {
              window.location.href = "/about-us";
            }
          }
        })
        .catch((error) => {
          if (error.code === 'auth/multi-factor-auth-required') {
            setShow(false)
            handleMultiFactorAuth(error, recaptchaVerifier);
          } else if (error.code === 'auth/wrong-password') {
            recaptchaVerifier.clear();
            setError('Wrong Password!')
            setShow(true)
          }
          else if (error.code === 'auth/user-not-found') {
            recaptchaVerifier.clear();
            setError('User not found!')
            setShow(true)
          }
        });
    } catch (error:any) {
      alert(error.message);
    }
  };

  const handleMultiFactorAuth = async (error:any, recaptchaVerifier:any) => {
    const resolver = getMultiFactorResolver(auth, error);
    const phoneAuthProvider = new PhoneAuthProvider(auth);
    const phoneInfoOptions = {
      multiFactorHint: resolver.hints[0],
      session: resolver.session,
    };

    try {
      const verificationId = await phoneAuthProvider.verifyPhoneNumber(phoneInfoOptions, recaptchaVerifier);
      const verificationCode:any = prompt("Verify Phone Number: We sent an SMS code to your phone number");
      const cred = PhoneAuthProvider.credential(verificationId, verificationCode);
      const multiFactorAssertion = PhoneMultiFactorGenerator.assertion(cred);

      const userCredential = await resolver.resolveSignIn(multiFactorAssertion);
      if(userCredential) {
        window.location.href = "/about-us";
      }
    } catch (error) {
      console.error("Verification failed:", error);
      recaptchaVerifier.clear();
    }
  };



  return (
    <section className="authentication">

    <div className="auth-footer" style={{position:"absolute", right:"35px", top:"25px"}}>
      <p style={{color:"white",fontSize:"21px",fontWeight:"300"}}>
      *Don't have an account?&nbsp;

      <a href="sign-up" style={{color:"#4bd4ff", marginTop:".25em", textDecoration:"underline", fontSize:"21px", marginBottom:"2em"}}>Sign Up!</a>
      </p>
      </div>

      <div className="authentication-wrapper">
        <div className="container">

          {isEmailVerified ? (
            <div className="row">
              <div className="col-12 col-md-8 col-lg-6 col-xl-7">
                <div className="authentication__content section">
                  <h2 className="light-title-sm text-white">Please Verify Email</h2>
                  <p className="mt-4">You're almost there! We sent an email to {user?.email}</p>
                  <br />
                  <p className="mt-4 mb-5">Just click on the link in that email to complete your signup. If you don't see it, check your spam folder.</p>
                  <a className="btn btn--primary pe-5 ps-5" onClick={async () => {
                    await sendEmailVerification(user);
                  }} variant="success">Resend Email</a>
                  <br/>
                  <p className="pt-2 pb-2">OR</p>
                  <br/>
                  <a href="/sign-in" className="btn btn--primary">
                    Back to Sign In
                  </a>
                </div>
              </div>
            </div>
          ) : !is2faSetup ? (
            <div className="row">
              <div className="col-12 col-md-8 col-lg-6 col-xl-7">
                <div className="authentication__content section">
                  <h2 className="light-title-sm text-white">Set Up 2FA</h2>
                  <p className="mt-4">For added security, please set up 2FA by providing a phone number.</p>
                  <Form onSubmit={(event) => { registerMFA(event, user) }}>
                    <Form.Group className="mb-3" controlId="phoneNumber">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control type="tel" placeholder="+1 234-567-7890" onChange={handlePhoneNumberChange} />
                    </Form.Group>
                    <Button id="register-2fa" type="submit" variant="secondary" className="btn btn--primary">Set Up 2FA</Button>
                  </Form>
                </div>
              </div>
            </div>
          ) : (
            <div className="row">
              <div className="col-12 col-md-8 col-lg-6 col-xl-7">
                <div className="authentication__content section">
                  <div className="intro">
                    <h2 className="light-title-sm title-animation fw-7 text-white mt-12">
                      Login
                    </h2>
                    <p>welcome back, we missed you.</p>
                  </div>
                  <div className="authentication__inner">
                    <form action="#" method="post">
                      <div className="input-single">
                        <label htmlFor="userName">User Email</label>
                        <div className="ic-group">
                          <input
                            id="email-address"
                            name="email"
                            type="email"
                            required
                            placeholder="Email address"
                            onChange={(e) => setEmail(e.target.value)}
                          />
                          <span className="material-symbols-outlined">
                            person
                          </span>
                        </div>
                      </div>
                      <div className="input-single">
                        <label htmlFor="userPassword">Password</label>
                        <div className="ic-group pass">
                          <span
                            className="material-symbols-outlined show-pass"
                            onClick={togglePasswordVisibility}
                          >
                            {passwordVisible ? "visibility" : "visibility_off"}
                          </span>
                          <input
                            type={passwordVisible ? "text" : "password"}
                            id="password"
                            name="password"
                            required
                            placeholder="Password"
                            onChange={(e) => setPassword(e.target.value)}
                          />
                          <span className="material-symbols-outlined">key</span>
                        </div>
                          <Link href="contact-us">Forget Password?</Link>
                        <div className="">
                          { show ? <Alert key="danger" variant="danger" onClose={() => setShow(false)} dismissible className="mt-2" style={{background:"#58151c", padding: "10px"}}>
                            <p id="error-message" className="" style={{color:"#ea868f"}}>
                              {error}
                            </p>
                          </Alert> : ''}
                        </div>
                      </div>
                      <div className="section__content-cta">
                        <button
                          id="sign-in-button"
                          className="btn btn--primary"
                          onClick={onLogin}>
                          Sign In
                        </button>
                      </div>
                      {/*<div className="divider">
                        <span></span>
                        <p>Or continue with</p>
                        <span></span>
                      </div>*/}
                    </form>
                    {/*<div className="auth-cta">
                      <button>
                        <Image src={google} alt="Image" priority />
                      </button>

                    </div>*/}
                  </div>


                    <div className="section__content-cta">
                      <a href="/home" className="btn btn--primary">
                        Back To Home
                      </a>
                    </div>
                    <div id="recaptcha-container"></div>

                </div>
              </div>
            </div>
          )
          }

          {/* { isEmailVerified && is2fa} */}

        </div>
      </div>
    </section >
  );
};

export default SignInSection;
