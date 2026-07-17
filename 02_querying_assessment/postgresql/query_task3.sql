-- Task 3: Staff Performance Review
-- At the end of the month, the owner wants to reward the hardest-working cashiers.
-- To decide fairly, they want to see how many orders each staff member has processed,
-- with the busiest staff member appearing at the top of the list.
--
-- Hint: Write a query to find the total number of orders processed by each staff member.
-- The result should show the staff member's full name (concatenated) and their total order count,
-- ordered by the count in descending order.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task3_bonus.mongodb.js

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
--
-- We need a list of the staff and the total number of orders processed by each member to send to the owner, so they can decide on this month's staff rewards.
-- First, we need to find a list of all the staff.

SELECT *
FROM staff;

-- And we need to find the list of orders we have.

SELECT *
FROM orders;

-- Now we need to count the orders processed by each staff member.

SELECT first_name, last_name, COUNT(orders.order_id) AS order_count
FROM staff
JOIN orders ON staff.staff_id = orders.staff_id
GROUP BY staff.staff_id;

-- Now we will find the staff members who processed the highest number of orders.


SELECT first_name, last_name, COUNT(orders.order_id) AS order_count
FROM staff
JOIN orders ON staff.staff_id = orders.staff_id
GROUP BY staff.staff_id
ORDER BY order_count DESC;

-- Now that we have the winner, we can send the staff details to the owner.