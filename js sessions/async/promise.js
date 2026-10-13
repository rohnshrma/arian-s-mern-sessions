function checkEligibility(age) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (age >= 18) resolve("Eligible");
      else reject("Not Eligible");
    }, 4000);
  });
}

checkEligibility(21)
  .then((data) => console.log(data)) // data => resolve
  .catch((err) => console.log(err)); // err => reject
