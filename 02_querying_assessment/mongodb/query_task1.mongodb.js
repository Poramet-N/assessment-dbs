// Task 1: Budget Meal Deal
// The owner wants to introduce a budget-friendly meal deal promotion and needs to identify
// which menu items could be included. To qualify, an item must be priced under $10.00,
// so they can offer good value without cutting too deep into margins.
//
// Hint: Write a query to find all menu items in the menu_items collection that have a price less than 10.00.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task1_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:

// We want to create a meal combo promotion that includes multiple items, but the total price of the set must be under $10.00.
// So we need to know the price of each item we have.
// Then we can combine these items into a combo set and keep the total price under $10.00.

use("chrome-burger-db");

db.menu_items.find({ price: { $lt: 10.00 } }).count();

// And now we know the total number of menu items we have priced under $10.00.

db.menu_items.find({ price: { $lt: 10.00 } });

// Now we can see all the menu items that are priced under $10.00.
// We can we can combine these items into a combo set and keep the total price under $10.00. 
// Such as Classic Fries set (Classic Fries $5 with Soda $2.5 or Bottled Water $2.0) and Onion Rings set (Onion Rings $6.0 with Soda $2.5 or Bottled Water $2.0)
