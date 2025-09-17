"use client";
import SignUpSection from "@/components/containers/authentication/SignUpSection";
import InitCustomCursor from "@/components/layout/InitCustomCursor";
import ScrollProgressButton from "@/components/layout/ScrollProgressButton";
import Animations from "@/components/layout/Animations";
import { useRouter } from 'next/navigation';
import firebase from 'firebase/app';



// function useMyRouter() {
//   return useRouter();
// }


const page = () => {
  const router = useRouter();



  return (
    <div className="my-app">
      <main>
        <SignUpSection  router={router} />
      </main>
      <InitCustomCursor />
      <ScrollProgressButton />
      <Animations />
    </div>
  );
};

export default page;
