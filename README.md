**Zensure: AI-Powered Parametric Insurance for Delivery Partners**


---

### Problem Statement

India’s gig delivery partners such as Zomato and Swiggy frequently face uncontrollable disruptions that lead to immediate income loss.

These include:

* Extreme weather such as rain, heat, and pollution
* Traffic congestion and strikes
* Customer-side issues such as incorrect address or unreachability

Currently, there is no real-time financial protection system available for these workers.

---

### Solution

Zensure is an AI-powered parametric insurance platform designed to protect delivery partners from income loss.

Key capabilities include:

* Instant payouts without manual claim filing
* AI-based dynamic pricing
* Real-time validation using GPS and external APIs
* Built-in fraud detection mechanisms

The system handles both large-scale disruptions and hyper-local customer issues.

---

### Core Workflow

**1. User Onboarding**

* Riders register using their mobile number
* They link their UPI or digital wallet

**2. Dynamic Coverage**

* Weekly premium is calculated using AI
* Factors include delivery zone, weather risk, and disruption history

**3. Live Monitoring**

* Weather and traffic APIs are continuously monitored
* Rider GPS is tracked for validation

**4. Automated Payouts**

* When a trigger condition is met, payout is processed instantly
* No manual claims are required

---

### X-Factors and Innovation

**Geospatial Validation**

* The system verifies if the rider actually reached the delivery location
* Conditions include:

  * Distance less than 50 meters from drop location
  * Rider remains stationary for more than 5 minutes

This ensures only genuine claims are approved and prevents fraud.

---

**Proactive Safety Advisories**

* Predicts extreme conditions such as high temperature or heavy rain
* Alerts riders in advance
* Compensates riders for staying offline during unsafe conditions

---

**Distance-Based Payout System**

* Payout amount depends on delivery distance
* Longer trips result in higher compensation
* Ensures fairness based on effort

---

### Financial Model

**Weekly Premium**

* Approximately 25 to 40 INR per week

**Dynamic Pricing Factors**

* Weather risk
* Delivery zone safety
* Customer dispute frequency

---

### Parametric Triggers

**Environmental Triggers**

* Temperature above 45 degrees Celsius
* Rainfall above 50 mm per hour
* Air Quality Index above 450

**Social Triggers**

* Strikes and curfews
* Traffic delays exceeding 45 minutes

**Customer-Side Triggers**

* Customer not reachable
* Fake or incorrect address
* Restricted access to delivery location

---

### AI and Fraud Prevention

* Detects GPS spoofing using movement patterns
* Identifies abnormal speed or behavior
* Prevents duplicate or suspicious claims

**Smart Pricing**

* Machine learning models analyze historical and real-time data
* Premiums are adjusted dynamically based on risk

---

### Prototype Walkthrough

**Database Architecture**

* Built using Prisma and SQLite for quick setup and demo
* Includes four main models: Rider, Policy, Trip, and Claim
* Claim model stores trip distance to support distance-based payouts

---

### Rider Application

**Onboarding**

* Riders register using phone number
* Select high-risk zones such as Koramangala or HSR Layout

**AI Risk Pricing**

* Weekly premium is calculated dynamically
* Based on weather predictions and historical disruption data

---

### Simulation Features

**Customer No-Show Trigger**

* Simulates rider reaching drop location
* Validates distance within 50 meters
* Calculates payout using base value plus distance modifier
* Automatically credits wallet

**Heavy Weather Trigger**

* Simulates extreme rainfall conditions
* Instantly triggers income protection payout

---

### Insurer Command Center

* Central dashboard for monitoring system activity
* Displays all riders and active policies

**Claims Monitoring**

* Live claims ledger
* Tracks trigger events, payouts, and validation logic

---

### Tech Stack

* Frontend: Next.js, React, Tailwind CSS
* Backend: Prisma with SQLite
* APIs: Weather and traffic APIs
* Payments: UPI sandbox environment

---

### Platform Approach

**Mobile-first application**

* Enables background GPS tracking
* Supports real-time trigger detection
* Provides better usability for delivery partners

---

### Value Proposition

Zensure provides:

* Financial protection for gig workers
* Fully automated claim process
* Fair and transparent payouts
* AI-driven pricing system
* Coverage for real-world disruptions

