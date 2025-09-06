const ACCESS_TOKEN = "eyJhbGciOi...<rest of token>";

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
    const response = await fetch(proxyUrl+targetUrl, {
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
