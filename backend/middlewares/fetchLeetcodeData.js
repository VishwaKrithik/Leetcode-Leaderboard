import axios from 'axios';

export const fetchLeetCodeData = async (username) => {
  const query = `
  query userPublicProfile($username: String!) {
    matchedUser(username: $username) {
        username
        submitStats: submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
    }
}
  `;

  const variables = { username: username };

  const response = await axios.post('https://leetcode.com/graphql', {
    query,
    variables
  });

  if (response.data.data.matchedUser === null) {
    return null;
  }

  const user = response.data.data.matchedUser;
  const stats = user.submitStats.acSubmissionNum;

  return {
    username: user.username,
    totalSolved: stats.find(s => s.difficulty === 'All')?.count || 0,
    easySolved: stats.find(s => s.difficulty === 'Easy')?.count || 0,
    mediumSolved: stats.find(s => s.difficulty === 'Medium')?.count || 0,
    hardSolved: stats.find(s => s.difficulty === 'Hard')?.count || 0
  };
};
