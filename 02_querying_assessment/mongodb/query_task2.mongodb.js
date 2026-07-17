// Task 2: Shift Activity Report
// Jane Doe has an upcoming performance review and the manager wants to look at her order history
// ahead of the meeting. They only need to see when each order was placed and what it was worth —
// no other details are required for this particular review.
//
// Hint: Write a query to find all orders handled by the staff member "Jane Doe".
// Your query should only return the order_date and total_price fields for these orders.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task2_bonus.sql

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
// We need a detailed order history report for Jane Doe to review her activity and work performance at our food truck.
// We just need the date, time, and total amount for the orders she handled in the report before we meeting with her.

// First, we need to check her Id in our system.

use("chrome-burger-db");

db.staff.aggregate ([
    { $match: 
        {first_name: "Jane", last_name: "Doe"}
    },
// Now we have her staff details.
// We need to locate the orders she handled.

    { $lookup: {
        from: "orders",
        localField: "_id",
        foreignField: "staff.staff_id",
        as: "Jane_orders"
        }
    },

// Now we have all the orders she handled.
// We only need to report the date, time, and total value of the orders she processed.
// We need to split the "Jane_orders" field.

    { $unwind: "$Jane_orders" },

// Show only need to report the date, time, and total value of the orders she processed.

    { $project: {
        _id: 0,
        "Jane_orders.order_date": 1,
        "Jane_orders.total_price": 1,
        }
    }
    
]);

// Now we have the report showing the date, time, and total value of the required orders and can use in the meeting with Jane Doe.