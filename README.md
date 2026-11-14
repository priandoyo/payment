# MiniPay

**MiniPay** is a lightweight web-based payment gateway simulator built with **Node.js and Express**. It demonstrates the basic payment processing workflow, from customer payment submission to transaction confirmation.

The project simulates an integration with a payment service provider (Xendit) without connecting to an actual payment gateway.

## Features

- **Payment Form** – Simple web interface for entering payment amounts.
- **Payment Endpoint** – Express POST endpoint to process payment requests.
- **Payment Simulation** – Mock Xendit API integration with simulated network latency.
- **Transaction Reference** – Generates unique transaction reference IDs.
- **Payment Status** – Displays payment success or failure notifications.

## Technology Stack

- Node.js
- Express.js
- JavaScript
- HTML

## Project Structure

```text
minipay/
├── server.js
└── README.md
```

## Getting Started

**1. Install dependencies**

```bash
npm install express body-parser
```

**2. Start the application**

```bash
node server.js
```

**3. Open in browser**

```text
http://localhost:3000
```

Enter a payment amount and click **Pay Now** to simulate a transaction.

## Payment Workflow

1. Customer enters a payment amount.
2. Express receives the payment request.
3. Backend simulates communication with Xendit.
4. System generates a transaction reference ID.
5. Customer receives a payment confirmation.

## Learning Objectives

MiniPay demonstrates fundamental backend development concepts, including HTTP requests, REST-style endpoints, asynchronous processing, API integration patterns, and transaction simulation.

## Disclaimer

This project is for educational and demonstration purposes only. It does not perform actual financial transactions or integrate with the production Xendit payment gateway.
