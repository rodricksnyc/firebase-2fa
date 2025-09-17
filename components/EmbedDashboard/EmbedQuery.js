import React, {
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { LookerEmbedSDK } from "@looker/embed-sdk";

import styled from "styled-components";
import { Spinner } from "react-bootstrap";
import Tilt from 'react-parallax-tilt';
import Frame2 from "@/public/images/bot.png";




const Explore = styled.div`
  width: 100%;
  min-height: unset;
  & > iframe {
    width: 100%;
    height: 100%;
  }
`;

const Wrapper = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const EmbedQuery = ({
  queryId,
  queryUrl,
  inputValue,
  setInputValue,
  showMenu2,
  setShowMenu2,
  handleSearchButton,
  handleSubmit,
  setShowGuy,
  showGuy,
  history,
  isHistory,
  link,
  isLink,
}) => {
  // const { core40SDK: sdk, extensionSDK, extensionContext } = useContext(ExtensionContext);
  const [loading, setLoading] = React.useState(true);

  const [file, setFile] = useState();
  const [url, setUrl] = useState("");

  let queryUrl2 = "p2YnbEvJdjgrj7mPvP6cZ3"
  const [url2, setUrl2] = useState("");

  useEffect(() => {
    if (queryUrl !== "") {
      setUrl(queryUrl);
    }
  }, [queryUrl]);


  useEffect(() => {
    if (queryUrl2 !== "") {
      setUrl2(queryUrl2);
    }
  }, [queryUrl2]);




function getBaseUrl(url) {
  const parts = url.split('&');
  return parts[0];
}

  const embedCtrRef = useCallback(
    (el) => {
      const hostUrl = `https://nabcanalytics.cloud.looker.com`;
      if (el && hostUrl && queryUrl) {
        el.innerHTML = "";
        LookerEmbedSDK.init(hostUrl);

        // const build = queryUrl;

        const build = getBaseUrl(`https://nabcanalytics.cloud.looker.com/embed/query/${queryUrl}`);



        LookerEmbedSDK.createExploreWithUrl(build)
          .appendTo(el)
          .build()
          .connect()

          .catch((error) => {
            console.error("Connection error", error);
          });
      }
    },
    [queryUrl]
  );


  // const [iframePath, setIframePath] = useState('');
  //
  // useEffect(() => {
  //
  //
  //   const iframePath = getBaseUrl(`https://bytecodeef.looker.com/embed/query/sales_demo_the_look/order_items?qid=p2YnbEvJdjgrj7mPvP6cZ3&origin_space=434&toggle=pik,vis`);
  //
  //   setIframePath(iframePath);
  // }, []);



  return (
    <>
      <Wrapper>
        {queryUrl ? (
          <Fragment>
            <Explore ref={embedCtrRef} />
          </Fragment>
        ) : (
          <div className="banner-seven__thumb">
          
          </div>
        )}
      </Wrapper>
    </>
  );
};

export default EmbedQuery;
