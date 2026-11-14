const express = require('express');
const bodyParser = require('body-parser');
const app = express();
 
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
 
// ===============================
// 1️⃣ Simple Payment Form UI
// ===============================
app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Simple Restaurant Payment Simulation</title>
        </head>
        <body style="font-family: Arial; text-align:center; margin-top:50px;">
            <h2>Restaurant Payment Simulation</h2>
            <form action="/create-payment" method="post">
                <input type="number" name="amount" placeholder="Enter amount (e.g 100000)" required />
                <br><br>
                <button type="submit">Pay Now</button>
            </form>
        </body>
        </html>
    `);
});
 
// ===============================
// 2️⃣ Create Payment Endpoint
// ===============================
app.post('/create-payment', async (req, res) => {
    const amount = req.body.amount;
 
    console.log("Creating payment for:", amount);
 
    // Simulate calling Xendit API internally
    const fakeXenditResponse = await simulateXendit(amount);
 
    if (fakeXenditResponse.status === "SUCCESS") {
        res.send(`
            <h2>Payment Successful!</h2>
            <p>Amount: Rp ${amount}</p>
            <p>Reference ID: ${fakeXenditResponse.reference_id}</p>
            <a href="/">Back</a>
        `);
    } else {
        res.send(`
            <h2>Payment Failed</h2>
            <a href="/">Back</a>
        `);
    }
});
 
// ===============================
// 3️⃣ Fake Xendit API Simulation
// ===============================
function simulateXendit(amount) {
    return new Promise((resolve) => {
        console.log("Simulating call to Xendit...");
 
        setTimeout(() => {
            resolve({
                status: "SUCCESS",
                reference_id: "ORD-" + Math.floor(Math.random() * 100000),
                paid_amount: amount
            });
        }, 2000); // simulate network delay
    });
}
 
// ===============================
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
