const eventList = document.createElement("ul");
const events = document.querySelector("#events");
events.appendChild(eventList);

async function loadWeather() {
  const res = await fetch('/weather');
  const data = await res.json();
  document.querySelector('#weather').textContent =
    `${data.temperature} - ${data.conditions}`;
};

async function loadConditions(){
    const res = await fetch("/ski-conditions");
    const data = await res.json();
    
    document.querySelector("#ski").textContent = `${data.snow} - ${data.status}`;
};

async function loadEvents() {
    const res = await fetch("/events");
    const data = await res.json();

    data.forEach(e =>{
        const newEvent =  document.createElement("li");

        newEvent.textContent = `${e.event}: (${e.date})`;
        eventList.appendChild(newEvent);
    });
};

loadConditions();
loadEvents();
loadWeather();