const { request } = require("@octokit/request");

const QUERY = `
  query {
    user(login: "thaim") {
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

const QUERY2 = `
  query {
    user(login: "thaim") {
      contributionsCollection {
        commitContributionsByRepository {
          contributions
          repository
        }
      }
    }
  }
`;

const pat = process.env.PAT;

request("POST https://api.github.com/graphql", {
  headers: {
    authorization: `bearer ${pat}`,
  },
  query: QUERY2,
})
.then(result => {
  console.log(JSON.stringify(result.data, null));
})
.catch(error => {
  console.error(error);
});
