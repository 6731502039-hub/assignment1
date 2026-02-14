#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// --------------------------------------------------------------------------------
// CONFIGURATION - EDIT THESE
// --------------------------------------------------------------------------------
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
// REPLACE WITH YOUR COMPUTER'S IP ADDRESS (e.g., http://192.168.1.100:3000/api/gravity)
const char* serverUrl = "http://YOUR_COMPUTER_IP:3000/api/gravity"; 

// Pin Definitions
const int MOISTURE_PIN = 34; // Analog Input
const int PUMP_PIN = 26;     // Digital Output (Relay or MOSFET)

// Variable to store current state
int moistureLevel = 0; // 0-100%
bool pumpActive = false;

// Calibration (Adjust based on your sensor)
const int AIR_VALUE = 4095;   // Value when sensor is in air
const int WATER_VALUE = 1800; // Value when sensor is in water

void setup() {
  Serial.begin(115200);
  
  pinMode(MOISTURE_PIN, INPUT);
  pinMode(PUMP_PIN, OUTPUT);
  digitalWrite(PUMP_PIN, LOW); // Ensure pump is off

  // Connect to WiFi
  WiFi.begin(ssid, password);
  Serial.println("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("");
  Serial.print("Connected! IP address: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  // 1. Read Moisture Sensor
  int rawValue = analogRead(MOISTURE_PIN);
  
  // Convert to percentage (inverted logic: high value = dry, low value = wet)
  int percentage = map(rawValue, AIR_VALUE, WATER_VALUE, 0, 100);
  percentage = constrain(percentage, 0, 100);
  
  Serial.print("Moisture: ");
  Serial.print(percentage);
  Serial.println("%");

  // 2. Sync with Server
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");

    // Prepare JSON payload
    // We send the moisture level, and in the response we get the pump command
    // Note: We are using POTS to update moisture, but also to poll pump status for simplicity
    // A more robust system might separate these or use WebSockets
    
    StaticJsonDocument<200> doc;
    doc["moistureLevel"] = percentage;
    // We can also report current pump status if needed, but here we let server dictate
    
    String requestBody;
    serializeJson(doc, requestBody);

    int httpResponseCode = http.POST(requestBody);

    if (httpResponseCode > 0) {
      String response = http.getString();
      // Serial.println(httpResponseCode);
      // Serial.println(response);

      StaticJsonDocument<300> subDoc;
      DeserializationError error = deserializeJson(subDoc, response);

      if (!error) {
        bool serverPumpCommand = subDoc["state"]["pumpStatus"];
        if (serverPumpCommand) {
          Serial.println("Command: Turn PUMP ON");
          digitalWrite(PUMP_PIN, HIGH);
        } else {
           digitalWrite(PUMP_PIN, LOW);
        }
      } else {
        Serial.print("deserializeJson() failed: ");
        Serial.println(error.c_str());
      }
    } else {
      Serial.print("Error on sending POST: ");
      Serial.println(httpResponseCode);
    }
    http.end();
  } else {
    Serial.println("WiFi Disconnected");
  }

  delay(2000); // Wait 2 seconds before next update
}
