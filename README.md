# ⏰ Sesame Exit Timer

A Chrome extension that calculates when you should clock out from work based on your configured daily working hours and current time tracked in Sesame Time.

## 📋 Features

- **Real-time Exit Time Calculation**: Automatically calculates and displays when you should leave based on hours worked
- **Flexible Schedule Configuration**: Set different target hours for each day of the week
- **Quick Presets**: Pre-configured schedules for common work arrangements
- **Sync Across Devices**: Configuration syncs across all your Chrome browsers via Chrome sync storage
- **Weekly Hours Overview**: See your total weekly hours at a glance
- **Live Updates**: Exit time updates every second as you work

## 🚀 Installation

### From Source (Developer Mode)

1. **Download or Clone** this repository to your local machine

2. **Open Chrome Extensions Page**:
   - Navigate to `chrome://extensions/`
   - Or click the three-dot menu → More Tools → Extensions

3. **Enable Developer Mode**:
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the Extension**:
   - Click "Load unpacked"
   - Select the `sesametime` folder containing the extension files
   - The extension should now appear in your extensions list

5. **Verify Installation**:
   - You should see the Sesame Exit Timer icon in your extensions toolbar
   - The extension is now ready to use

## ⚙️ Configuration

### Accessing Settings

There are two ways to access the configuration page:

1. **Right-click** the extension icon → Select "Options"
2. Go to `chrome://extensions/` → Find "Sesame Exit Timer" → Click "Extension options"

### Setting Up Your Schedule

#### Option 1: Use Quick Presets

Choose from three common work schedules:

- **Standard Week**: 8 hours/day, Monday-Friday (40h/week)
- **Early Friday (Even)**: 8.5 hours Mon-Thu, 5 hours Friday (39h/week)
  - Work an extra 30 min Mon-Thu to leave 3 hours early on Friday
- **Early Friday (Remote)**: 8 hours Mon-Tue, 9 hours Wed-Thu, 5 hours Friday (39h/week)
  - Focus extra hours on remote days (Wednesday-Thursday)

#### Option 2: Custom Configuration

Manually adjust hours for each day:

1. Enter your target hours for each day of the week (supports 0.5 hour increments)
2. Watch the weekly total update automatically
3. Click "Save Configuration" to apply your changes

#### Default Configuration

If no configuration is set, the extension defaults to:
- Monday-Friday: 8 hours
- Saturday-Sunday: 0 hours

### Resetting Configuration

Click the "Reset to Default" button to return to the standard 8-hour, 5-day work week.

## 📖 How to Use

1. **Navigate to Sesame Time**: Go to `https://app.sesametime.com/`
2. **Clock In**: Start your work day as usual
3. **View Exit Time**: The extension automatically displays your calculated exit time next to your current hours worked
4. **Display Format**: Shows as "Plegas a las HH:MM (Xh)" where:
   - HH:MM is your calculated clock-out time
   - Xh is your target hours for the day

### Example

If you:
- Configured Thursday for 9 hours
- Clocked in at 09:00
- Have worked 3 hours so far

The extension will display: **"Plegas a las 18:00 (9h)"**

## 🔧 Technical Details

### Files Structure

```
sesametime/
├── manifest.json       # Extension configuration
├── content.js          # Main logic for time calculation
├── options.html        # Configuration page HTML
├── options.js          # Configuration page logic
├── options.css         # Configuration page styling
├── images/
│   └── logo.webp       # Extension icon
└── README.md           # This file
```

### Permissions

- **activeTab**: Access to the active Sesame Time tab
- **storage**: Store and sync configuration across devices

### Browser Compatibility

- Chrome (Manifest V3)
- Edge (Chromium-based)
- Other Chromium-based browsers supporting Manifest V3

## 🐛 Troubleshooting

### Extension Not Working

1. Verify you're on `https://app.sesametime.com/`
2. Refresh the page after installing/updating the extension
3. Check that the extension is enabled in `chrome://extensions/`

### Exit Time Not Displaying

1. Ensure you've clocked in on Sesame Time
2. Wait a few seconds for Vue to render the time element
3. Check browser console for errors (F12 → Console tab)

### Configuration Not Saving

1. Ensure you have an internet connection (for Chrome sync)
2. Verify you're signed into Chrome
3. Check Chrome storage quota hasn't been exceeded

## 📝 Version History

### v2.0
- Added configurable daily hours
- Quick preset schedules
- Sync storage support
- Enhanced UI with weekly totals
- Display target hours alongside exit time

### v1.0
- Initial release
- Fixed 8-hour calculation
- Basic exit time display

## 🤝 Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

## 📄 License

This project is provided as-is for personal use.

## 💡 Tips

- **Sync is automatic**: Once configured, your settings work on all Chrome browsers where you're signed in
- **Daily flexibility**: Set 0 hours for days you don't work
- **Decimal hours**: Use 0.5 increments for precise scheduling (e.g., 8.5 hours)
- **Visual feedback**: The weekly total helps you verify your configuration adds up correctly

---

Made with ❤️ for better work-life balance
