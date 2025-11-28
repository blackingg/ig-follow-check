import fs from "fs";

// Load JSON files
const following = JSON.parse(fs.readFileSync("./following.json", "utf8"));
const followers = JSON.parse(fs.readFileSync("./followers_1.json", "utf8"));

// Extract usernames you follow + URL
const followingList = following.relationships_following.map((item) => ({
  username: item.title,
  url: item.string_list_data[0].href,
}));

// Extract followers (usernames only)
const followerUsernames = new Set(
  followers.map((item) => item.string_list_data[0].value)
);

// Find users who don't follow you back
const notFollowingBack = followingList.filter(
  (user) => !followerUsernames.has(user.username)
);

let output = "Users Not Following You Back:\n\n";

notFollowingBack.forEach((user) => {
  output += `Username: ${user.username}\nProfile: ${user.url}\n\n`;
});

fs.writeFileSync("not_following_back.txt", output, "utf8");

console.log(
  `Done! Saved ${notFollowingBack.length} users to not_following_back.txt`
);
