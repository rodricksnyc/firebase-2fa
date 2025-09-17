import React, { ReactNode } from "react";
import Head from 'next/head';
import Link from 'next/link';


interface Props {
    children?: ReactNode
    // any props that come into the component
}


const Layout: React.FC<Props>  = ({ children : Props }) => (
  <>

  <div id="zen">

  <script id="ze-snippet" async src={`https://static.zdassets.com/ekr/snippet.js?key=${process.env.ZENDESK_APP_ID}`}> </script>
</div>

  </>
);

export default Layout;
