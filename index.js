import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const API_BASE_URL = "http://localhost:5256/api";

const server = new McpServer({
  name: "flight-management-mcp-server",
  version: "1.0.0",
});

//Tool 1: Get all flights
server.tool("get_all_flights", {}, async () => {
  const response = await fetch(`${API_BASE_URL}/flights`);
  const data = await response.json();

  return {
    content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
  };
});

// Tool 2: Get flight by id
server.tool(
  "get_flight_by_id",
  { id: z.number() },
  async ({ id }) => {
    const response = await fetch(`${API_BASE_URL}/flights/${id}`);
    const data = await response.json();

    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    };
  }
);

//Tool 3: Seaching flights
server.tool(
  "search_flights",
  {
    fromCity: z.string().optional(),
    toCity: z.string().optional(),
    page: z.number().optional(),
    pageSize: z.number().optional(),
    sortBy: z.string().optional(),
  },
  async ({ fromCity, toCity, page = 1, pageSize = 10, sortBy = "price" }) => {
    const params = new URLSearchParams();

    params.append("page", page);
    params.append("pageSize", pageSize);
    params.append("sortBy", sortBy);

    if (fromCity) params.append("fromCity", fromCity);
    if (toCity) params.append("toCity", toCity);

    const response = await fetch(`${API_BASE_URL}/flights?${params}`);
    const data = await response.json();

    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    };
  }
);

//Tool 4: Creating flight
server.tool(
  "create_flight",
  {
    airlineName: z.string(),
    flightNumber: z.string(),
    fromCity: z.string(),
    toCity: z.string(),
    departureTime: z.string(),
    arrivalTime: z.string(),
    price: z.number(),
    totalSeats: z.number(),
    availableSeats: z.number(),
  },
  async (flight) => {
    const response = await fetch(`${API_BASE_URL}/flights`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(flight),
    });

    const data = await response.json();

    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    };
  }
);

//Tool 5: Deleting flight
server.tool(
  "delete_flight",
  { id: z.number() },
  async ({ id }) => {
    const response = await fetch(`${API_BASE_URL}/flights/${id}`, {
      method: "DELETE",
    });

    const data = await response.json();

    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);