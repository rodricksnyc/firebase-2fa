import React, { useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import { LookerEmbedSDK } from "@looker/embed-sdk";

import { sdk } from "../../helpers/CorsSessionHelper";

const EmbedDashboard1 = () => {
  const [loading, setLoading] = React.useState(true);

  const makeDashboard = useCallback((el) => {
    el.innerHTML = "";

    console.log("-----------------------2", el);
    LookerEmbedSDK.createDashboardWithId(1185)
      // console.log("-----------------------2")

      .withParams({
        _theme: '{"show_filters_bar":false}',
      })
      // .withTheme("nabc")
      .appendTo(el)

      .on("dashboard:loaded", (e) => {
        console.log(
          "LookerEmbedSDK.createDashboardWithId()::Successfully Loaded!"
        );
      })

      .build()

      .connect()
      .then(() => setLoading(false))

      .catch((error) => {
        console.error("An unexpected error occurred", error);
      });
  }, []);

  return <Dashboard ref={makeDashboard}></Dashboard>;
};

// A little bit of style here for heights and widths.
const Dashboard = styled.div`
  iframe {
    width: 100%;
    height: 100%;
  }
`;
export default EmbedDashboard1;
