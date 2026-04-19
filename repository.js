const { Octokit } = require("@octokit/rest");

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
