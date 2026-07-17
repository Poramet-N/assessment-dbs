-- Task 2: Kitchen Staff Contact List
-- The manager has a last-minute change to the kitchen prep schedule and needs to notify
-- all cooks as soon as possible. They need the full names of every staff member
-- whose role is 'Cook' so they can be contacted directly.
--
-- Hint: Write a query to list the first_name and last_name of all staff members whose role is 'Cook'.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task2_bonus.mongodb.js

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
-- We need to send all the cooks' contact details to the manager so he can notify the staff about the new schedule.
-- First, we have to find all the staff details.

SELECT * 
FROM staff;

-- This will allow us to see the details of our staff.
-- We need to filter by the 'Cook' role to find all cooking staff and display their full names.

SELECT first_name, last_name
FROM staff
WHERE role = 'Cook';

-- Now we have the full names of our kitchen staff to send to the manager so he can contact all of them.