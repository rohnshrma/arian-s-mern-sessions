// TASK 20 : Flight upgrade eligibility (plain if/else is fine here - genuine gate)
// You have : var milesFlown = 48000; var isPremiumMember = true; var seatsAvailable = 2;
// This depends on short-circuiting multiple unrelated booleans, not a value
// lookup - plain if/else is the right tool: seatsAvailable === 0 -> "No seats
// available"; else isPremiumMember && milesFlown > 40000 -> "Upgraded to
// Business"; else milesFlown > 40000 -> "Eligible, not premium"; else -> "Not eligible".

var milesFlown = 48000;
var isPremiumMember = true;
var seatsAvailable = 2;
