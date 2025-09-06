// logware.js

const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrc3VuaWw5MzAyMUBnbWFpbC5jb20iLCJleHAiOjE3NTcxNTE4ODEsImlhdCI6MTc1NzE1MDk4MSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjEzNjU4NzIwLTEzMGEtNGNiMy1iMjNmLTYxYmJlNTc0OTU0OCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImRoYXJtaWNoYW5kIHN1bmlsIGt1bWFyIiwic3ViIjoiNzI4NDg0ZjEtMjBmZS00YjJkLWI5ODctNmYyZWE5MDRkZWU0In0sImVtYWlsIjoia3N1bmlsOTMwMjFAZ21haWwuY29tIiwibmFtZSI6ImRoYXJtaWNoYW5kIHN1bmlsIGt1bWFyIiwicm9sbE5vIjoiMjJhazFhMzY0NyIsImFjY2Vzc0NvZGUiOiJ5elp2Z0ciLCJjbGllbnRJRCI6IjcyODQ4NGYxLTIwZmUtNGIyZC1iOTg3LTZmMmVhOTA0ZGVlNCIsImNsaWVudFNlY3JldCI6IndIdUpNZG1EYmdoU2RWS0UifQ.f3LDAMEItpNF1hh4Ux-S8-3_ejsaTReiKOVPF6a2Rbo";

export async function Log({ stack, level, packageName, message }) {
  if (stack !== "frontend") {
    throw new Error("Only 'frontend' stack logs are allowed.");
  }

  const validLevels = ["error", "warn", "info", "debug"];
  if (!validLevels.includes(level)) throw new Error("Invalid log level");
  if (typeof packageName !== "string") throw new Error("Package name must be a string");
  if (typeof message !== "string") throw new Error("Message must be a string");

  const logPayload = {
    stack,
    level,
    package: packageName,
    message,
    timestamp: new Date().toISOString()
  };

  try {
    const proxyUrl = "https://my-cors-proxy-tdxz.onrender.com/";
    const targetUrl = encodeURIComponent("http://20.244.56.144/evaluation-service/logs");
    const response = await fetch(proxyUrl + targetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${ACCESS_TOKEN}`
      },
      body: JSON.stringify(logPayload)
    });

    if (!response.ok) {
      throw new Error("Failed to create log");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Logware error:", error);
    throw error;
  }
}
