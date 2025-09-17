"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import google from "@/public/images/google.png";
import { createUserWithEmailAndPassword, multiFactor, PhoneAuthProvider, PhoneMultiFactorGenerator, RecaptchaVerifier, sendEmailVerification } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { auth } from '../../../utils/firebaseConfig';


const SignUpSection = ({ router }:{ router:any }) => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [passwordVisibleTwo, setPasswordVisibleTwo] = useState(false);


  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Default
  const onSubmit = async (e:any) => {
    e.preventDefault();

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      await sendEmailVerification(user);

      router.push('/sign-in'); // Use router.push() for navigation
    } catch (error:any) {
      const errorCode = error.code;
      const errorMessage = error.message;
      alert(errorMessage);
    }
  };

  // Example with 2fa enabled but needs to verify email beforehand
  // Can do a step process like
  // 1. Sign up
  // 2. Before proceeding - have them verify email on the spot
  // 3. Prompt 2FA method for SMS as an option - if they select yes then have them provide phone number then verification code

  // const onSubmit = async (e) => {
  //   e.preventDefault();
  //   const recaptchaVerifier = new RecaptchaVerifier(auth, 'sign-up-button', {
  //     'size': 'invisible',
  //     'callback': (response) => {
  //       return response;
  //     }
  //   });
  //   try {

  //     const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  //     const user = userCredential.user;
  //     await sendEmailVerification(user);

  //     let confirmation = confirm("Do you want to set up 2FA phone number verification?");

  //     if (confirmation) {
  //       const phoneNumber = prompt("Please Enter Your Phone Number");

  //       // Enable SMS 2FA
  //       multiFactor(user).getSession().then((multiFactorSession) => {
  //         const phoneAuthProvider = new PhoneAuthProvider(auth);
  //         const phoneInfoOptions = {
  //           phoneNumber: `${phoneNumber}`,
  //           session: multiFactorSession
  //         }

  //         phoneAuthProvider.verifyPhoneNumber(phoneInfoOptions, recaptchaVerifier)
  //           .then((verificationId) => {
  //             const verificationCode = prompt("Verify Phone Number: We sent and SMS code to your phone number");
  //             const cred = PhoneAuthProvider.credential(verificationId, verificationCode)
  //             const multiFactorAssertion = PhoneMultiFactorGenerator.assertion(cred);

  //             multiFactor(user).enroll(multiFactorAssertion, "Personal Phone Number");
  //           })
  //       })
  //     }


  //     // router.push('/sign-in'); // Use router.push() for navigation
  //   } catch (error) {
  //     // recaptchaVerifier.clear();
  //     const errorCode = error.code;
  //     const errorMessage = error.message;
  //     alert(errorMessage);
  //   }
  // };



  return (
    <section className="authentication auth-create">

    <div className="auth-footer" style={{position:"absolute", right:"35px", top:"25px"}}>
      <p style={{color:"white",fontSize:"21px",fontWeight:"300"}}>
      *Already have an account?&nbsp;

      <a href="sign-in" style={{color:"#4bd4ff", marginTop:".25em", textDecoration:"underline", fontSize:"21px", marginBottom:"2em"}}>Sign In!</a>
      </p>
    </div>

      <div className="authentication-wrapper">
        <div className="container">
          <div className="row">
            <div className="col-12 col-md-8 col-lg-6 col-xl-7">
              <div className="authentication__content section">
                <div className="intro">
                  <h2 className="light-title-sm title-animation fw-7 text-white mt-12">
                    Sign Up
                  </h2>
                  <p>Getting started is easy</p>
                </div>
                <div className="authentication__inner">
                  <form action="#" method="post">
                    <div className="input-single">
                      <label htmlFor="createuserName">Your Name</label>
                      <div className="ic-group">
                        <input
                          type="text"
                          name="createuser-name"
                          id="createuserName"
                          placeholder="Full Name"
                          required
                        />
                        <span className="material-symbols-outlined">
                          person
                        </span>
                      </div>
                    </div>
                    <div className="input-single">
                      <label htmlFor="create-useremail">Your Email</label>
                      <div className="ic-group">
                        <input
                          type="text"
                          name="create-user-email"
                          id="create-useremail"
                          placeholder="Enter Mail"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                        <span className="material-symbols-outlined">mail</span>
                      </div>
                    </div>
                    <div className="input-single">
                      <label htmlFor="createPassword">Password</label>
                      <div className="ic-group pass">
                        <span
                          className="material-symbols-outlined show-pass"
                          onClick={() => setPasswordVisible(!passwordVisible)}
                        >
                          {passwordVisible ? "visibility" : "visibility_off"}
                        </span>
                        <input
                          type={passwordVisible ? "text" : "password"}
                          name="create-Password"
                          id="createPassword"
                          placeholder="Enter Password"
                          required
                        />
                        <span className="material-symbols-outlined">key</span>
                      </div>
                    </div>
                    <div className="input-single">
                      <label htmlFor="createconfirmPassword">
                        Confirm Password
                      </label>
                      <div className="ic-group pass">
                        <span
                          className="material-symbols-outlined show-pass"
                          onClick={() =>
                            setPasswordVisibleTwo(!passwordVisibleTwo)
                          }
                        >
                          {passwordVisibleTwo ? "visibility" : "visibility_off"}
                        </span>
                        <input
                          type={passwordVisibleTwo ? "text" : "password"}
                          name="createconfirm-Password"
                          id="createconfirmPassword"
                          placeholder="Confirm Password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                        <span className="material-symbols-outlined">key</span>
                      </div>
                    </div>
                    <div className="section__content-cta">
                      <button
                        type="submit"
                        id="sign-up-button"
                        className="btn btn--primary"

                        onClick={onSubmit}>
                        Create Account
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

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignUpSection;
