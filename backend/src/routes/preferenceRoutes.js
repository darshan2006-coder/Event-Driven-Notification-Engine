const express = require("express");

const { UserPreference } = require("../models");

const router = express.Router();

const USER_ID =
  "3c92ee82-81f9-45a1-b1c0-e8863c04731e";

router.get("/", async (req, res) => {

  const preferences =
    await UserPreference.findOne({
      where: {
        UserId: USER_ID
      }
    });

  res.json(preferences);

});

router.put("/", async (req, res) => {

  const preferences =
    await UserPreference.findOne({
      where: {
        UserId: USER_ID
      }
    });

  await preferences.update(req.body);

  res.json({
    message: "Preferences updated",
    preferences
  });

});

module.exports = router;