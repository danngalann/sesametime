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

// Preset configurations
const PRESETS = {
  standard: {
    monday: 8,
    tuesday: 8,
    wednesday: 8,
    thursday: 8,
    friday: 8,
    saturday: 0,
    sunday: 0
  },
  'early-friday-even': {
    monday: 8.5,
    tuesday: 8.5,
    wednesday: 8.5,
    thursday: 8.5,
    friday: 5,
    saturday: 0,
    sunday: 0
  },
  'early-friday-remote': {
    monday: 8,
    tuesday: 8,
    wednesday: 9,
    thursday: 9,
    friday: 5,
    saturday: 0,
    sunday: 0
  }
};

// Load saved configuration
function loadConfig() {
  chrome.storage.sync.get('workHoursConfig', (data) => {
    const config = data.workHoursConfig || DEFAULT_CONFIG;
    
    // Populate form fields
    Object.keys(config).forEach(day => {
      const input = document.getElementById(day);
      if (input) {
        input.value = config[day];
      }
    });
    
    updateWeeklyTotal();
  });
}

// Save configuration
function saveConfig(config) {
  chrome.storage.sync.set({ workHoursConfig: config }, () => {
    showStatus('Configuration saved successfully!', 'success');
  });
}

// Calculate and update weekly total
function updateWeeklyTotal() {
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  let total = 0;
  
  days.forEach(day => {
    const value = parseFloat(document.getElementById(day).value) || 0;
    total += value;
  });
  
  document.getElementById('weekly-total').textContent = total.toFixed(1);
}

// Show status message
function showStatus(message, type = 'success') {
  const statusElement = document.getElementById('status-message');
  statusElement.textContent = message;
  statusElement.className = `status-message ${type}`;
  statusElement.style.display = 'block';
  
  setTimeout(() => {
    statusElement.style.display = 'none';
  }, 3000);
}

// Apply preset configuration
function applyPreset(presetName) {
  const preset = PRESETS[presetName];
  if (!preset) return;
  
  Object.keys(preset).forEach(day => {
    const input = document.getElementById(day);
    if (input) {
      input.value = preset[day];
    }
  });
  
  updateWeeklyTotal();
  showStatus(`Applied preset: ${presetName.replace('-', ' ')}`, 'info');
}

// Handle form submission
document.getElementById('config-form').addEventListener('submit', (e) => {
  e.preventDefault();
  
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const config = {};
  
  days.forEach(day => {
    const value = parseFloat(document.getElementById(day).value);
    config[day] = value;
  });
  
  saveConfig(config);
});

// Handle reset button
document.querySelector('.reset-btn').addEventListener('click', () => {
  if (confirm('Are you sure you want to reset to default configuration (8 hours Mon-Fri)?')) {
    Object.keys(DEFAULT_CONFIG).forEach(day => {
      document.getElementById(day).value = DEFAULT_CONFIG[day];
    });
    updateWeeklyTotal();
    saveConfig(DEFAULT_CONFIG);
  }
});

// Handle preset buttons
document.querySelectorAll('.preset-btn').forEach(button => {
  button.addEventListener('click', () => {
    const preset = button.getAttribute('data-preset');
    applyPreset(preset);
  });
});

// Update weekly total when any input changes
document.querySelectorAll('input[type="number"]').forEach(input => {
  input.addEventListener('input', updateWeeklyTotal);
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  loadConfig();
});
