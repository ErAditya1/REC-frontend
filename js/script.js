console.log("Hello head");

const activeTimeHandler = () => {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "FriDay",
    "Saturday",
    "Sunday",
  ];
  const activeTimeSelector = document.querySelector("#active-time");
  console.log(activeTimeSelector);

  // console.log(new Date().)
  setInterval(() => {
    const d = new Date();
    let year = d.getFullYear();
    let month = months[d.getMonth()];
    let day = days[d.getDay()];
    let date = d.getDate();
    let time = d.toTimeString().split(" ")[0];
    
    console.log(d.toLocaleDateString());

    const formattedDate = `${day}, ${month} ${date}, ${year} at ${time}   `
    activeTimeSelector.innerText = formattedDate;

  }, 1000);
};
activeTimeHandler();
