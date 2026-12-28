// The Behance API key comes from the environment, never the repo:
// put REACT_APP_BEHANCE_API_KEY=<your key> in .env.local (git-ignored).
const env = {
    apiKey : process.env.REACT_APP_BEHANCE_API_KEY,
    apiURL : "//api.behance.net/v2/"
};

export default (env);
