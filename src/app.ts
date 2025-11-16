interface dataCuaca {
    time: string;
    temperature_2m: number;
}


const API_URL = "https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m";


async function fetchData(): Promise<dataCuaca[]> {
    const response = await fetch(API_URL);
    const data = await response.json();

    return data.hourly.time.map((time: string, index: number) => ({
        time,
        temperature_2m: data.hourly.temperature_2m[index],
    }));
}
function renderTableCuaca(data: dataCuaca[]): void {
    const tableBody = document.getElementById("data-table-body");

    if (!tableBody) {
        console.error("Table body element not found");
        return;
    }

    tableBody.innerHTML = "";
    // console.log(data);
    data.forEach((entry, index) => {
        const row = document.createElement("tr");
        const cellNumber = document.createElement("td");
        cellNumber.textContent = (index + 1).toString();
        row.appendChild(cellNumber);


        const cellTime = document.createElement("td");
        cellTime.textContent = formattedTime(entry.time);
        row.appendChild(cellTime);

        // console.log(entry.time);
        // console.log(entry.temperature_2m);


        const cellTemperature = document.createElement("td");
        cellTemperature.textContent = entry.temperature_2m.toString();
        row.appendChild(cellTemperature);

        tableBody.appendChild(row);

    });

}

function formattedTime(timeString: string): string {
    const date = new Date(timeString);
    return date.toLocaleString();
}
async function loadCuacaData() {
    const weatherData = await fetchData();

    renderTableCuaca(weatherData);
}
document.addEventListener("DOMContentLoaded", async () => {
    await loadCuacaData();
});
export { };