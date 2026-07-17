-- Task 1: Sides Menu Board
-- The owner wants to update the printed menu board that displays only the side dishes.
-- They need a list of every item in the 'Side' category along with its current price,
-- so the designer can produce an accurate board without having to check each item manually.
--
-- Hint: Write a query to find the name and price of all menu items that are in the 'Side' category.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task1_bonus.mongodb.js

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
-- We need a list of all our side menu items and their prices so we can tell the designer to create the new menu board.
-- First, we have to find all the menu items that we have.

SELECT * 
FROM menuitems;

-- This will allow us to see the details of our menu.
-- We need to filter by the 'Side' category to find all side menu items and showing only their names and prices.

SELECT name, price
FROM menuitems
WHERE category = 'Side'

-- Now we have the side menu details to send to the designer to create the new menu board.