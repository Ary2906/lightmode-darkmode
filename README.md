# Speaker Submission Form - React App

A modular React application converted from your HTML speaker submission form.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation Steps

1. **Extract and navigate to the project folder:**
   ```bash
   cd speaker-submission
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   This will install React, ReactDOM, and all necessary packages.

3. **Start the development server:**
   ```bash
   npm start
   ```
   The app will automatically open in your browser at `http://localhost:3000`

## 📁 Project Structure

```
speaker-submission/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── SpeakerSubmission.js    # Main container
│   │   ├── SpeakerSubmission.css   # All styles
│   │   ├── FormHeader.js           # Header section
│   │   ├── SpeakerForm.js          # Form with state
│   │   ├── FormInput.js            # Text/Email inputs
│   │   ├── FormRadio.js            # Radio buttons
│   │   ├── FormSelect.js           # Dropdown select
│   │   ├── FormTextarea.js         # Textarea field
│   │   ├── FormCheckbox.js         # Checkbox field
│   │   └── SubmitButton.js         # Submit button
│   ├── App.js                      # Root component
│   ├── App.css                     # App styles
│   ├── index.js                    # Entry point
│   └── index.css                   # Global styles
├── package.json                    # Dependencies
└── README.md                       # This file
```

## 🎯 Components Breakdown

### 1. **SpeakerSubmission.js**
Main container that holds the entire form structure.

### 2. **FormHeader.js**
Displays the form title, subtitle, and description.

### 3. **SpeakerForm.js**
Core form component that:
- Manages all form state using `useState` hook
- Handles form submission
- Passes data and handlers to child components

### 4. **FormInput.js**
Reusable component for text and email input fields.

**Props:**
- `label` - Field label
- `id` - Input ID
- `name` - Input name
- `type` - Input type (text/email)
- `value` - Current value
- `onChange` - Change handler
- `placeholder` - Placeholder text (optional)
- `required` - Whether field is required

### 5. **FormRadio.js**
Reusable component for radio button groups.

**Props:**
- `label` - Group label
- `name` - Radio group name
- `value` - Selected value
- `onChange` - Change handler
- `options` - Array of `{value, label}` objects
- `required` - Whether selection is required

### 6. **FormSelect.js**
Reusable component for dropdown selections.

**Props:**
- `label` - Field label
- `id` - Select ID
- `name` - Select name
- `value` - Selected value
- `onChange` - Change handler
- `options` - Array of option strings
- `required` - Whether selection is required

### 7. **FormTextarea.js**
Reusable component for multi-line text input.

**Props:**
- `label` - Field label
- `id` - Textarea ID
- `name` - Textarea name
- `value` - Current value
- `onChange` - Change handler
- `description` - Helper text below field
- `required` - Whether field is required

### 8. **FormCheckbox.js**
Reusable component for checkboxes.

**Props:**
- `id` - Checkbox ID
- `name` - Checkbox name
- `checked` - Whether checked
- `onChange` - Change handler
- `label` - Checkbox label

### 9. **SubmitButton.js**
Simple submit button component.

## 🔄 How State Management Works

The form uses React's `useState` hook to manage all form data:

```javascript
const [formData, setFormData] = useState({
  name: '',
  email: '',
  talkType: '',
  tshirt: 'Extra Small',
  abstract: '',
  available: false
});
```

Each input component receives:
- Current value from state
- `onChange` handler that updates state
- Other necessary props

When a user types/selects, the component calls `onChange(name, value)` which updates the central state.

## 📝 Form Submission

When the form is submitted:
1. The browser's default submission is prevented
2. Form data is logged to the console
3. An alert confirms submission

**To customize submission:**
Edit the `handleSubmit` function in `SpeakerForm.js`:

```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  console.log('Form submitted:', formData);
  
  // Add your custom logic here:
  // - Send to API
  // - Save to database
  // - Navigate to another page
  // etc.
};
```

## 🎨 Styling

All original styles from your HTML have been preserved in `SpeakerSubmission.css`.

The design is responsive and includes:
- Mobile-first approach
- Media queries for larger screens
- Consistent color scheme
- Hover effects on buttons

## 🛠️ Available Scripts

### `npm start`
Runs the app in development mode at `http://localhost:3000`

### `npm run build`
Builds the app for production to the `build/` folder

### `npm test`
Launches the test runner

### `npm run eject`
**Note: This is a one-way operation!** Ejects from Create React App.

## ✨ Features

✅ Fully modular component architecture  
✅ React state management with hooks  
✅ Form validation (HTML5)  
✅ Responsive design  
✅ All original styles preserved  
✅ Clean separation of concerns  
✅ Easy to customize and extend  

## 🔧 Customization

### Adding New Fields

1. Add the field to the state in `SpeakerForm.js`
2. Create or use an existing form component
3. Pass the necessary props

### Changing Styles

Edit `SpeakerSubmission.css` to modify colors, spacing, fonts, etc.

### Adding Validation

You can add custom validation in the `handleSubmit` function or use libraries like:
- `react-hook-form`
- `formik`
- `yup`

## 🐛 Troubleshooting

**If the app doesn't load:**
1. Make sure Node.js is installed: `node --version`
2. Delete `node_modules` and `package-lock.json`
3. Run `npm install` again
4. Try `npm start`

**Port already in use:**
- The app will ask if you want to use a different port
- Or manually specify: `PORT=3001 npm start`

## 📦 Dependencies

- **react** (^18.2.0) - JavaScript library for building UIs
- **react-dom** (^18.2.0) - React package for working with the DOM
- **react-scripts** (5.0.1) - Scripts and configuration used by Create React App

## 📄 License

This project is open source and available for use.

## 🙋‍♂️ Need Help?

If you encounter any issues:
1. Check that all files are in the correct locations
2. Make sure `npm install` completed successfully
3. Check the browser console for errors
4. Try deleting `node_modules` and reinstalling

---

**Enjoy your React app! 🎉**
