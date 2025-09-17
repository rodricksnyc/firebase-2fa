// _app.js
import { useRouter } from 'next/router';
import { AppProps } from 'next/app';

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return <Component {...pageProps} router={router} />; // Pass router as a prop
}

export default MyApp;

// Custom component
import { useRouter } from 'react-context'; // Use context passed from _app.js

function MyCustomComponent() {
  const router = useRouter();

  // Use router to navigate
  router.push('/new-route');

  // ...
}
