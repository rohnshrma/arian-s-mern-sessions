// Allowed course names
const COURSES = ["MERN", "Data Analytics"];

// Fields that are allowed in student data
const FIELDS = ["name", "email", "course", "fee"];

// Export the function so it can be imported and used in other files
// input = student data object
// partial = false means validate all required fields by default
export function validateStudent(input, partial = false) {
  // Create an empty array to store validation error messages
  const errors = [];

  // Create a function that decides whether a field should be validated
  // If partial is false, validate every field
  // If partial is true, validate only fields provided in input
  const shouldCheck = (field) => !partial || input[field] !== undefined;

  // Check the name only if it should be validated
  // typeof checks the data type
  // trim() removes spaces from the beginning and end
  // length counts the number of characters
  if (
    shouldCheck("name") &&
    (typeof input.name !== "string" || input.name.trim().length < 2)
  ) {
    // Add an error if the name is not a string or has fewer than 2 characters
    errors.push("Name must be at least 2 letters");
  }

  // Check the email only if it should be validated
  // The regular expression checks for a basic email format
  // ?? "" provides an empty string if input.email is null or undefined
  if (shouldCheck("email") && !/^\S+@\S+\.\S+$/.test(input.email ?? "")) {
    // Add an error if the email format is invalid
    errors.push("Email does not look right");
  }

  // Check whether the course is one of the allowed courses
  // includes() returns true if the array contains the given value
  if (shouldCheck("course") && !COURSES.includes(input.course)) {
    // join(", ") converts the array into a comma-separated string
    errors.push(`Course must be one of: ${COURSES.join(", ")}`);
  }

  // Validate the fee only when a fee value is provided
  // typeof ensures the fee is a number
  // fee < 0 prevents negative fees
  if (
    input.fee !== undefined &&
    (typeof input.fee !== "number" || input.fee < 0)
  ) {
    // Add an error if the fee is invalid
    errors.push("Fee must be a number, 0 or more");
  }

  // Create an empty object to store cleaned student data
  const clean = {};

  // Loop through each allowed field in the FIELDS array
  for (const field of FIELDS) {
    // If the field was not provided, skip it
    // continue moves directly to the next loop iteration
    if (input[field] === undefined) continue;

    // If the value is a string, remove extra spaces
    // Otherwise, keep the original value
    // This is a ternary operator: condition ? valueIfTrue : valueIfFalse
    clean[field] =
      typeof input[field] === "string" ? input[field].trim() : input[field];
  }

  // Return both the validation errors and the cleaned data
  // An empty errors array means no validation errors were found
  return { errors, clean };
}
