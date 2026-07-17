// Task 4: Total Revenue Summary
// At the end of the trading period, the owner wants a single figure that shows how much revenue
// the truck has generated across all recorded orders. This number will be used in their
// financial summary report, so the result should be returned as a single value named total_revenue.
//
// Hint: Write an aggregation query on the orders collection to calculate the total revenue from all orders combined.
// The result should be a single document with a field named total_revenue.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task4_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
//
// We need to see the total revenue for our food truck at the end of the trading period.
// First, we need to check all the orders we have received to calculate the total revenue.

use("chrome-burger-db");

db.orders.aggregate([
    { $match: {}},

// We now have all the order data.
// Calculate the total revenue.

    { $group: {
        _id: null,
        total_revenue: { $sum: "$total_price"}
        } 
    },

// Show only the total revenue for this trading period.

    { $project: {
        _id: 0,
        total_revenue: 1
    }

    }

]);

// We now have the total revenue to record in the system for the company's bookkeeping.