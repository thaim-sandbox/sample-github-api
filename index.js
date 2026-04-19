const { Octokit } = require("@octokit/rest");
const { request } = require("@octokit/request");

// インスタンスを作成
const octokit = new Octokit({
  // auth: "YOUR_PERSONAL_ACCESS_TOKEN", // GitHubから取得したトークン
});

// リポジトリ情報を取得
octokit.repos
  .get({
    owner: "thaim",
    repo: "sample-github-api",
  })
  .then(({ data }) => {
    console.log("Repository details:", data);
  })
  .catch((err) => {
    console.error("Error occurred:", err);
  });


const QUERY = `
  query {
    user(login: "USERNAME") {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              weekday
              contributionCount
            }
          }
        }
      }
    }
  }
`;

request("POST https://api.github.com/graphql", {
  query: QUERY,
})
.then(result => {
  console.log(result.data.data.user.contributionsCollection);
})
.catch(error => {
  console.error(error);
});
