# IG Follow Checker

A simple Node.js script that compares your Instagram **followers** and **following** JSON exports and identifies users you follow who **are not following you back**. The output is saved in an easy-to-read file for review.

---

## Features

* Works entirely with **local Instagram JSON exports**
* No Instagram login or third-party apps required
* Outputs both **username** and **profile URL**
* Saves results to a `.txt` file for easy browsing

---

## Setup

1. Download your Instagram data in **JSON** format.
2. Extract the ZIP file.
3. Navigate to the folder:

   ```
   followers_and_following/
   ```
4. Copy the following files into this project folder:

   * `followers_1.json`
   * `following.json`
5. Ensure your script file is named **index.js**.
6. Make sure you have **Node.js** installed: [Download Node.js](https://nodejs.org/)

---

## Usage

Open a terminal in the project folder and run:

```
node index.js
```

---

## Output

* The script creates a file called `not_following_back.txt`
* Each entry includes **username** and **profile URL**, for example:

```
Username: johndoe
Profile: https://www.instagram.com/_u/johndoe

Username: amaka_szn
Profile: https://www.instagram.com/_u/amaka_szn
```

* The terminal will also display the total number of users not following you back.

---

## Notes

* The script works with the JSON format exported directly from Instagram.
* Ensure your JSON files match the expected structure (`followers_1.json` and `following.json`).
