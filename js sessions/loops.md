# 20 Practice Tasks

Rule for all of these: your data and conditions go in arrays or objects. Your loop or function should never need to be touched when the data changes. If you open your code to change the logic, you did it wrong. Redo it.

---

**1. Email, password, phone, one function**
Every website keeps asking you until you type it right. Write one function that takes a question and a list of rules, and keeps asking until all rules pass. If a rule fails, tell the user which one. Now use the same function for email, password, phone number and age without changing a single line inside it.

**2. Admission form**
A student walks in and you fill the form: name, phone, email, city, course. Make a list of fields, each with its own rules. One loop should go through every field, ask, check, and give you one object at the end with all the answers. Tomorrow you want a job application form instead. Only the list should change.

**3. ATM PIN**
Three chances only. After a wrong PIN, tell how many chances are left. After the third wrong one, block the card. Write the three-chance logic as a separate wrapper so you can use it for OTP and security answers also.

**4. Electricity bill**
First 100 units cost 3 rupees each, next 100 cost 5, anything after that costs 8. Write one function that takes units and the slab list and gives the total, and also tells how much came from each slab. Then use the same function for a water bill with different slabs.

**5. Marks and grade**
A student has marks in 5 subjects. Ask for each mark, reject anything below 0 or above 100, then show total, percentage, grade and pass or fail. A student fails if even one subject is below 33. Keep the subject list and grade table as data, so another school with 6 subjects and different grades works without changes.

**6. Shop billing**
The cashier types the item name and quantity again and again until he types done. Look up the price from a price list, add to the bill, and print everything at the end with GST. Add 10 percent discount if the bill is above 5000. Change the price list and discount rule, code stays same.

**7. Coupon at checkout**
The customer types a coupon code. Some coupons need a minimum bill, some are expired, some give flat money off and some give percent off. Keep all coupons in one object. Your code should check the coupon and say clearly why it did not work if it fails.

**8. Fee installments**
A student pays 23,000 in parts. Keep taking payments. Do not allow a payment bigger than what is left. Show the balance after every payment and stop when it reaches zero. Total fee is the only thing that changes.

**9. Loan EMI table**
Loan of 5 lakh, 12 percent yearly, 24 months. Print every month: the EMI, how much was interest, how much was principal, and how much loan is left. Last month should end at exactly zero. Change the amount, rate and months, the loop stays.

**10. Which debt to clear first**
You have 4 loans and cards with different balances and interest rates, and you have a little extra money every month. Write code that sorts them by a strategy (smallest balance first, or highest interest first), puts the extra on the first one, and tells which debt finishes in which month. The strategy name and the debts are the data.

**11. Topper and weak students**
A class list with names and marks. Find the topper, the top 3, the average, and everyone below a limit that needs extra attention. The list and the limit change, nothing else.

**12. Attendance defaulters**
Each student has a list of days with present or absent. Work out the percentage for each and show the ones below 75 percent. Next month the college changes the limit to 80. That should be a one number change.

**13. Quiz**
Ask 5 questions, each with 4 options. Take the answer, count the score, and at the end show which ones were wrong along with the right answers. Make one quiz for JavaScript and one for SQL by only changing the questions list.

**14. Lead scoring**
You get 40 enquiries. Who should you call first? Give points by rules: visited the office gets 3, asked about fees gets 2, wants to join this month gets 4, and so on. Add the points and mark each lead as Hot, Warm or Cold using score limits. Rules, limits and leads are all data.

**15. Today's follow-up calls**
Each lead has a next follow-up date. Write code that shows only the ones due today or already late, with the oldest first, so nobody is forgotten.

**16. Which marketing is working**
You have leads from pamphlets, Instagram, walk-ins and referrals. For each source, show how many leads came, how many joined, the conversion percent, and the money spent per admission. Find the best and worst source.

**17. How many admissions to survive**
Make a list of all monthly expenses: rent, salary, EMI, electricity and so on. Add them up and tell how many admissions you need this month at a given fee just to break even. Change the fee to 15,000 and 23,000 and compare.

**18. Message for every lead**
You want to send the same WhatsApp message to 30 people but with their name and course in it. Write a template like "Hi {name}, your {course} demo is on {day}". Fill it for every lead from the list and print all messages ready to copy.

**19. Parking**
A small parking has 10 slots. A vehicle comes in, give it a free slot. When it leaves, calculate the fee by hours using a rate table (first hour 20, next hours 10 each, and so on) and free the slot. If it is full, say so. Slots count and rates are the data.

**20. Menu app**
Make a small app that shows a menu, takes a number, checks it is valid, runs that option, and comes back to the menu until the user picks Exit. Build the menu from a list of options, where each option has a label and a function. To add a new option, you should only add one more item to the list.
