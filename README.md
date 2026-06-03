#  Flight Information MCP Server

A production-style **Model Context Protocol (MCP) Server** built using **Node.js**, **MCP SDK**, and **Claude Desktop Integration**.

This project exposes flight information through MCP tools, allowing AI assistants such as Claude Desktop to automatically discover, select, and execute tools to answer user queries.


### Example User Queries

* What is the flight price from Melbourne to Sydney?
* How long is the flight from Sydney to Brisbane?
* What is the status of flight QF402?

Claude automatically selects the appropriate MCP tool and retrieves the answer from the server.

---

##  Architecture

```text
User
  ↓
Claude Desktop
  ↓
MCP Client
  ↓
Flight Information MCP Server
  ↓
MCP Tool
  ↓
flights.json
  ↓
Response
```

### MCP Flow

1. User asks a flight-related question.
2. Claude analyzes the request.
3. Claude selects the most relevant MCP tool.
4. MCP Client invokes the tool.
5. MCP Server processes the request.
6. Flight data is retrieved from the data source.
7. Response is returned to Claude.
8. Claude provides a natural language answer to the user.

---

##  Features

* MCP Tool Registration
* Claude Desktop Integration
* MCP Inspector Testing
* Flight Price Lookup
* Flight Duration Lookup
* Flight Status Lookup
* Input Validation using Zod
* JSON-based Data Source
* Node.js Implementation

---

## 🛠 Technologies Used

| Technology     | Purpose                   |
| -------------- | ------------------------- |
| Node.js        | Runtime Environment       |
| MCP SDK        | MCP Server Development    |
| Claude Desktop | MCP Client                |
| Zod            | Input Validation          |
| JSON           | Data Storage              |
| MCP Inspector  | Tool Testing & Debugging  |

---

## 📂 Project Structure

```text
FlightInfoMCPserver
│
├── index.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

---

##  MCP Tools

### 1. get_flight_price

Retrieves the price of a flight between two cities.

#### Input

```json
{
  "fromCity": "Melbourne",
  "toCity": "Sydney"
}
```

#### Output

```text
The flight price from Melbourne to Sydney is $180.
```

---

### 2. get_flight_duration

Retrieves the flight duration between two cities.

#### Input

```json
{
  "fromCity": "Sydney",
  "toCity": "Brisbane"
}
```

#### Output

```text
The flight duration from Sydney to Brisbane is 4h 25m.
```

---

### 3. get_flight_status

Retrieves the current status of a flight.

#### Input

```json
{
  "flightNumber": "QF402"
}
```

#### Output

```text
Flight QF402 status is Delayed.
```

---

##  Sample Flight Data

```json
[
  {
    "flightNumber": "QF401",
    "fromCity": "Melbourne",
    "toCity": "Sydney",
    "price": 180,
    "duration": "1h 25m",
    "status": "On Time"
  }
]
```

---

##  Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/flight-info-mcp-server.git
```

### Navigate to Project

```bash
cd flight-info-mcp-server
```

### Install Dependencies

```bash
npm install
```

### Start MCP Server

```bash
node index.js
```

---

##  Testing with MCP Inspector

Launch MCP Inspector:

```bash
npx @modelcontextprotocol/inspector node index.js
```

Available Tools:

* get_flight_price
* get_flight_duration
* get_flight_status

---

##  Claude Desktop Integration

Configure Claude Desktop MCP settings:

```json
{
  "mcpServers": {
    "flight-info": {
      "command": "node",
      "args": [
        "C:\\path\\to\\FlightInfoMCPserver\\index.js"
      ]
    }
  }
}
```

Once connected, Claude automatically discovers and invokes the available tools.

---

##  Screenshots

Claude Desktop MCP Tool Execution
Results/image.png

---

##  Author

**Laxmi Prasanna**

Master of Information Technology & Systems
Data Analytics | Backend Development | MCP Development | AI Tooling

