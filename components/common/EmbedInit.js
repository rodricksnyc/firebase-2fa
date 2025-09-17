import { LookerEmbedSDK } from "@looker/embed-sdk"

  export const EmbedSDKInit = () => {
    console.log("Looker");
        LookerEmbedSDK.init(
              process.env.LOOKERSDK_EMBED_HOST || "https://localhost:3001" || "https://nabcanalytics.cloud.looker.com",
            {
              // The location of the service which will privately create a signed URL
              url: '/apis/auth'
              , headers: [
                // include some factor which your auth service can use to uniquely identify a user, so that a user specific url can be returned. This could be a token or ID
                { name: 'usertoken', value: 'user1' },
                { name: 'sec-fetch-mode', value: 'cors' },
                { name: 'sec-fetch-site', value: 'same-origin' }
              ]
            }
          )
    }
