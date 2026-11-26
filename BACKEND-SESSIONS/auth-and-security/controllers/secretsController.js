import { saveSecret } from "../models/userModel.js";

export const SHOW_SECRETS = (req, res) => {
  console.log("showing secrets");
  res.render("secrets", { secret: req.user.secret });
};

export const SHOW_SUBMIT = (req, res) => res.render("submit");

export const SUBMIT_SECRET = async (req, res) => {
  try {
    const secret = req.body.secret?.trim();
    if (!secret) {
      return res
        .status(400)
        .render("submit", { error: "Please write some secret" });
    }
    await saveSecret(req.user.id, secret.slice(0, 300));
    res.redirect("/secrets");
  } catch (err) {
    console.error("err");
    res.status(500).send("Could Not save your secret.");
  }
};
