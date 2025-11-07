// Default configuration
const DEFAULT_CONFIG = {
  monday: 8,
  tuesday: 8,
  wednesday: 8,
  thursday: 8,
  friday: 8,
  saturday: 0,
  sunday: 0
};

function waitForVue(selector, callback) {
  const checkInterval = setInterval(() => {
    const element = document.querySelector(selector);
    if (element !== null) {
      console.log("Vue has rendered the element.");
      clearInterval(checkInterval);
      callback();
    }
  }, 100); // Check every 100 milliseconds
}

// Get target hours for current day
function getTargetHoursForToday(config) {
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const today = new Date().getDay();
  const dayName = days[today];
  return config[dayName] || 8;
}

function updateTargetTime() {
  const element = document.querySelector(
    ".min-w-20.px-2.text-right.text-font-primary"
  );
  if (!element) {
    console.error("The required element was not found on the page.");
    return;
  }

  const timeText = element.innerText.trim();
  const parts = timeText.split(" ");
  const hours = parseInt(parts[0]);
  const minutes = parseInt(parts[1]) || 0;
  const totalMinutes = hours * 60 + minutes;

  // Load configuration and calculate target time
  chrome.storage.sync.get('workHoursConfig', (data) => {
    const config = data.workHoursConfig || DEFAULT_CONFIG;
    const targetHours = getTargetHoursForToday(config);
    const deltaMinutes = targetHours * 60 - totalMinutes;
    const now = new Date();
    now.setMinutes(now.getMinutes() + deltaMinutes);

    const targetTime = now.toLocaleTimeString(["ES-es"], {
      hour: "2-digit",
      minute: "2-digit",
    });

    // Update or create a new element to show the target time
    let targetTimeElement = document.querySelector(".work-hour-tracker");
    if (!targetTimeElement) {
      targetTimeElement = document.createElement("span");
      targetTimeElement.classList.add("work-hour-tracker");
      targetTimeElement.style.color = "green";
      targetTimeElement.style.marginLeft = "10px";
      // targetTimeElement.style.fontWeight = "bold";
      element.parentNode.insertBefore(targetTimeElement, element.nextSibling);
    }

    targetTimeElement.textContent = `Plegas a las ${targetTime} (${targetHours}h)`;
  });
}

waitForVue(".min-w-20.px-2.text-right.text-font-primary", function () {
  // Start updating every second after the element is first available
  updateTargetTime();
  setInterval(updateTargetTime, 1000); // Update every second
});
