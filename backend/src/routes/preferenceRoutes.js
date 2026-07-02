const express = require("express");

const { UserPreference } = require("../models");

const router = express.Router();

const USER_ID =
  "a232756f-d6f7-4f25-995e-eba1c664a210";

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