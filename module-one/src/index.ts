import { fetchData } from "./utils/fetchData";

async function run() {
  const result = await fetchData<{ current_weather: { temperature: number; windspeed: number } }>({
    url: "https://api.open-meteo.com/v1/forecast?latitude=9.03&longitude=38.74&current_weather=true",
    method: "GET"
  });

  if (result.success) {
    console.log("Addis Ababa Weather:", result.data?.current_weather);
  } else {
    console.error("Error:", result.error);
  }
}

run();
