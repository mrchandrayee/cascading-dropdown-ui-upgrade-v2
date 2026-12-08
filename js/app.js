// Location hierarchy used by both cascading dropdown demos.
// The displayed values follow the video; additional choices make the cascade testable.
const locations = {
  India: {
    Maharashtra: ["Pune", "Mumbai", "Nagpur", "Nashik", "Aurangabad"],
    Karnataka: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi"],
    Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
    Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota"],
    Delhi: ["New Delhi", "Dwarka", "Rohini"]
  },
  USA: {
    California: ["Los Angeles", "San Diego", "San Francisco", "Sacramento"],
    Texas: ["Houston", "Austin", "Dallas", "San Antonio"],
    Florida: ["Miami", "Orlando", "Tampa"]
  },
  Canada: {
    Ontario: ["Toronto", "Ottawa", "Hamilton"],
    Quebec: ["Montreal", "Quebec City", "Laval"],
    Alberta: ["Calgary", "Edmonton"]
  },
  Australia: {
    "New South Wales": ["Sydney", "Newcastle", "Wollongong"],
    Victoria: ["Melbourne", "Geelong", "Ballarat"],
    Queensland: ["Brisbane", "Gold Coast", "Cairns"]
  },
  Germany: {
    Bavaria: ["Munich", "Nuremberg", "Augsburg"],
    Berlin: ["Berlin"],
    "North Rhine-Westphalia": ["Cologne", "Düsseldorf", "Dortmund"]
  }
};

function fillSelect(select, values, placeholder) {
  select.replaceChildren(new Option(placeholder, ""));
  values.forEach(value => select.add(new Option(value, value)));
  select.disabled = values.length === 0;
}

function setupCascade(prefix) {
  const country = document.getElementById(`${prefix}-country`);
  const state = document.getElementById(`${prefix}-state`);
  const city = document.getElementById(`${prefix}-city`);

  fillSelect(country, Object.keys(locations), "Select country");
  fillSelect(state, [], "Select state");
  fillSelect(city, [], "Select city");

  country.addEventListener("change", () => {
    const states = country.value ? Object.keys(locations[country.value]) : [];
    fillSelect(state, states, "Select state");
    fillSelect(city, [], "Select city");
  });

  state.addEventListener("change", () => {
    const cities = country.value && state.value
      ? locations[country.value][state.value]
      : [];
    fillSelect(city, cities || [], "Select city");
  });
}

setupCascade("basic");
setupCascade("premium");
