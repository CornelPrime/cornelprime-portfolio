/**
 * Public record, checked against the GitHub API on 27 December 2026. To check
 * again, search GitHub for: is:pr is:merged author:CornelMaze org:opencrvs
 */
export const openSource = {
  merged: 31,
  all: 'https://github.com/search?q=is%3Apr+is%3Amerged+author%3ACornelMaze+org%3Aopencrvs&type=pullrequests',
  base: 'https://github.com/opencrvs/opencrvs-core/pull/',
  picks: [
    { n: 4012, title: 'Vital statistics exports for registrars and system admins', add: 1337, del: 14 },
    { n: 4350, title: 'Configurable login background', add: 657, del: 27 },
    { n: 4204, title: 'Enable and disable client integrations', add: 632, del: 19 },
    { n: 4224, title: 'Issue API client credentials through the GraphQL gateway', add: 401, del: 45 },
    { n: 3953, title: 'Keep critical information in the logs', add: 38, del: 23 },
    { n: 4290, title: 'Send admins to login when their token is invalid', add: 3, del: 1 },
  ],
} as const;
