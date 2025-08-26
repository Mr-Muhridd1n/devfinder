import type { User } from "./interfase";

const name = document.getElementById("name") as HTMLElement;
const username = document.getElementById("username") as HTMLElement;
const joined = document.getElementById("joined") as HTMLElement;
const bio = document.getElementById("bio") as HTMLElement;
const repo = document.getElementById("repo") as HTMLElement;
const followers = document.getElementById("followers") as HTMLElement;
const following = document.getElementById("following") as HTMLElement;
const location = document.getElementById("location") as HTMLElement;
const twitter = document.getElementById("twitter") as HTMLLinkElement;
const blog = document.getElementById("blog") as HTMLLinkElement;
const company = document.getElementById("company") as HTMLElement;
const userInfoImage = document.getElementById(
  "user-infoimage"
) as HTMLImageElement;
const mode = document.getElementById("mode") as HTMLElement;
const modeIcon = document.getElementById("mode-icon") as HTMLImageElement;
const modeContainer = document.querySelector(".mode-container") as HTMLElement;

modeContainer.addEventListener("click", () => {
  document.body.dataset.theme =
    document.body.dataset.theme === "dark" ? "light" : "dark";

  const currentTheme = document.body.dataset.theme;

  modeIcon.src =
    currentTheme === "dark"
      ? "./images/light-mood.svg"
      : "./images/dark-mood.svg";

  mode.textContent = currentTheme === "dark" ? "LIGHT" : "DARK";

  localStorage.setItem("theme", currentTheme);
});

function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.body.dataset.theme = savedTheme;

  modeIcon.src =
    savedTheme === "dark"
      ? "./images/light-mood.svg"
      : "./images/dark-mood.svg";

  mode.textContent = savedTheme === "dark" ? "LIGHT" : "DARK";
}

initTheme();

export const updateMainUi = (user: User) => {
  name.textContent = user.name || "The Octocat";
  username.textContent = "@" + user.login;

  const joinedDate = new Date(user.created_at);
  const options = { day: "numeric", month: "short", year: "numeric" } as const;
  joined.textContent = `Joined ${joinedDate.toLocaleDateString(
    "en-GB",
    options
  )}`;

  bio.textContent = user.bio || "This profile has no bio";

  repo.textContent = String(user.public_repos);
  followers.textContent = String(user.followers);
  following.textContent = String(user.following);

  userInfoImage.src = user.avatar_url || "./images/defaulte-avatar.svg";

  const locationContainer = document.querySelector(
    ".user-info__body-extra-location"
  ) as HTMLElement;
  if (user.location) {
    location.textContent = user.location;
    locationContainer.classList.remove("disabled");
  } else {
    location.textContent = "Not Available";
    locationContainer.classList.add("disabled");
  }

  const twitterContainer = document.querySelector(
    ".user-info__body-extra-twitter"
  ) as HTMLElement;
  if (user.twitter_username) {
    twitter.textContent = `@${user.twitter_username}`;
    twitter.href = `https://twitter.com/${user.twitter_username}`;
    twitterContainer.classList.remove("disabled");
  } else {
    twitter.textContent = "Not Available";
    twitter.href = "#";
    twitterContainer.classList.add("disabled");
  }

  const blogContainer = document.querySelector(
    ".user-info__body-extra-blog"
  ) as HTMLElement;
  if (user.blog && user.blog.trim() !== "") {
    const blogUrl = user.blog.startsWith("http")
      ? user.blog
      : `https://${user.blog}`;
    blog.href = blogUrl;
    blogContainer.classList.remove("disabled");
  } else {
    blog.textContent = "Not Available";
    blog.href = "#";
    blogContainer.classList.add("disabled");
  }

  const companyContainer = document.querySelector(
    ".user-info__body-extra-company"
  ) as HTMLElement;
  if (user.company) {
    const companyText = user.company.startsWith("@")
      ? user.company
      : `@${user.company}`;
    company.textContent = companyText;
    companyContainer.classList.remove("disabled");
  } else {
    company.textContent = "Not Available";
    companyContainer.classList.add("disabled");
  }
};
