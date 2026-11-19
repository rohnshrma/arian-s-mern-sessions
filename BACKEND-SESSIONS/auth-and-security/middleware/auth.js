export const ensureAuth = (req, res, next) => {
  console.log("middleware ran", req.isAuthenticated());
  console.log(
    req.isAuthenticated ? "Yes im authenticated" : "No im an imposter",
  );
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect("/login");
};
