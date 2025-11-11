import axios from "axios";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

if (!GITHUB_TOKEN) {
  throw new Error(
    "Missing GITHUB_TOKEN environment variable. Please add it to your environment."
  );
}

export const githubGraphqlClient = axios.create({
  baseURL: "https://api.github.com/graphql",
  headers: {
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    Authorization: `Bearer ${GITHUB_TOKEN}`,
    "User-Agent": "personal-website-github-calendar",
  },
  timeout: 10_000,
});

