# HTML Template Studio - Offline Visual Editor

A fully offline HTML template editor that allows users to visually design, preview, and export HTML page structures. Built with Flask and JavaScript, this application provides a drag-and-drop interface for rapid prototyping without any online dependencies.

## Features

### Visual Editor
- **Drag-and-Drop Interface**: Intuitive component placement with visual feedback
- **Live Preview**: See your design in real-time as you build
- **Code View**: View the generated HTML code
- **Element Management**: Select, edit, and delete components easily

### Component Library
The editor includes a comprehensive set of pre-built components:

#### Layout Components
- Container
- Row (multi-column layouts)
- Column
- Section

#### Navigation Components
- Navbar with brand and menu items
- Menu lists
- Breadcrumb navigation

#### Content Components
- Headers (H1-H6)
- Paragraphs
- Images with placeholders
- Cards with modern styling

#### Form Components
- Buttons with hover effects
- Input fields with labels
- Complete form layouts

#### Special Components
- Hero sections with gradient backgrounds
- Footer with links
- Horizontal dividers

### CSS Editor
- **Custom CSS Support**: Write your own CSS styles
- **Live Preview**: See CSS changes instantly
- **Component Styles**: Pre-styled components with professional design

### Template Management
- **Save Templates**: Store your designs locally
- **Load Templates**: Reuse and modify saved templates
- **Delete Templates**: Manage your template library
- **Template List**: View all saved templates with creation dates

### Export Functionality
- **Standalone HTML**: Export as complete, self-contained HTML files
- **No Dependencies**: Exported files work offline without external resources
- **Production Ready**: Clean, formatted code ready for deployment

## Installation

### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)

### Setup Instructions

1. **Clone or download the repository**
```bash
cd html-template-studio
```

2. **Install dependencies**
```bash
pip install -r requirements.txt
```

3. **Run the application**
```bash
python app.py
```

4. **Open your browser**
Navigate to: `http://localhost:5000`

## Usage Guide

### Creating a Template

1. **Drag Components**: Drag components from the left sidebar onto the canvas
2. **Arrange Elements**: Reorder elements by dragging them within the canvas
3. **Edit Content**: Click on any element and use the properties panel to edit
4. **Add Custom CSS**: Use the CSS editor on the right to add custom styles
5. **Preview**: Click the "Preview" tab to see your design rendered

### Editing Components

1. **Select Element**: Click on any component in the canvas
2. **Edit Properties**: Modify the HTML in the properties panel
3. **Apply Changes**: Click "Apply Changes" to update the element
4. **Delete Elements**: Use the delete button (🗑️) on any component

### Working with Templates

#### Save a Template
1. Click the "Save Template" button in the header
2. Enter a template name
3. Click "Save"

#### Load a Template
1. Click the "Load Template" button
2. Select a template from the list
3. Click "Load" to open it

#### Export as HTML
1. Click the "Export HTML" button
2. The file will download automatically
3. Open the exported file in any browser

### Keyboard Shortcuts

- **Ctrl/Cmd + S**: Save template
- **Ctrl/Cmd + E**: Export as HTML
- **Delete**: Remove selected element
- **Escape**: Deselect current element

## Project Structure

```
html-template-studio/
├── app.py                  # Flask backend server
├── requirements.txt        # Python dependencies
├── README.md              # This file
├── templates/             # Flask HTML templates
│   └── index.html         # Main editor interface
├── static/                # Static assets
│   ├── css/
│   │   └── style.css      # Application styles
│   └── js/
│       ├── components.js  # Component library
│       ├── editor.js      # Editor functionality
│       └── app.js         # Main application logic
└── saved_templates/       # Saved template storage (auto-created)
```

## Technical Details

### Backend (Flask)
- **Framework**: Flask 3.0.0
- **API Endpoints**:
  - `GET /`: Main editor interface
  - `POST /api/save-template`: Save a template
  - `GET /api/load-template/<filename>`: Load a template
  - `GET /api/list-templates`: List all templates
  - `DELETE /api/delete-template/<filename>`: Delete a template
  - `POST /api/export`: Export as HTML file

### Frontend
- **Vanilla JavaScript**: No external JS frameworks required
- **Drag and Drop API**: HTML5 native drag-and-drop
- **CSS3**: Modern styling with gradients, transitions, and flexbox
- **Responsive Design**: Works on different screen sizes

### Storage
- **File-based**: Templates stored as JSON files
- **Local Storage**: All data stays on your machine
- **No Database**: Simple file system for portability

## Features in Detail

### Component System
Each component includes:
- Pre-styled HTML structure
- Associated CSS rules
- Editable properties
- Visual controls (edit/delete)

### Live Preview
- Real-time rendering in iframe
- Isolated CSS environment
- Full page preview mode

### CSS Editor
- Syntax highlighting area
- Auto-apply with debouncing
- Combines component CSS with custom CSS

## Use Cases

### For Developers
- Rapid HTML prototyping
- Client mockup creation
- Landing page design
- Component library testing

### For Designers
- Visual layout exploration
- Design handoff to developers
- Template creation
- Style experimentation

### For Educators
- HTML/CSS teaching tool
- Web development exercises
- Student project starter
- Code visualization

## Customization

### Adding New Components
Edit `static/js/components.js` and add new entries to the `ComponentTemplates` object:

```javascript
ComponentTemplates.myComponent = {
    html: `<div class="my-component">...</div>`,
    css: `.my-component { ... }`
};
```

### Modifying Styles
Edit `static/css/style.css` to customize the editor interface appearance.

### Extending Functionality
- `editor.js`: Add new editor features
- `app.js`: Add new template management features
- `app.py`: Add new backend endpoints

## Browser Compatibility

- Chrome/Edge (Recommended): Full support
- Firefox: Full support
- Safari: Full support
- Opera: Full support

## Troubleshooting

### Templates Not Saving
- Check that the `saved_templates/` directory exists
- Verify write permissions on the directory

### Preview Not Updating
- Check browser console for JavaScript errors
- Try refreshing the page

### Export Not Working
- Ensure you have components on the canvas
- Check browser download settings

## Performance

- **Lightweight**: No external dependencies
- **Fast Loading**: Minimal file sizes
- **Offline First**: Works without internet
- **Low Resource**: Runs on basic hardware

## Security

- **Input Sanitization**: Template names are sanitized
- **Local Only**: No data sent to external servers
- **File System**: Limited to template directory

## Future Enhancements

Potential features for future versions:
- Undo/Redo functionality
- Grid/flexbox layout helpers
- Image upload support
- Responsive breakpoint editor
- Component duplication
- Template sharing (export/import)
- Dark mode interface

## License

This project is open source and available for educational and commercial use.

## Contributing

Contributions are welcome! Areas for improvement:
- Additional component types
- Better code formatting
- Accessibility features
- Mobile responsiveness
- Testing suite

## Support

For issues, questions, or suggestions:
1. Check this README
2. Review the code comments
3. Test in a different browser
4. Check the browser console for errors

## Credits

Built with:
- Flask (Python web framework)
- Vanilla JavaScript (No frameworks!)
- CSS3 (Modern styling)
- HTML5 Drag and Drop API

## Version History

**v1.0.0** (2024)
- Initial release
- Core drag-and-drop functionality
- Component library
- Template management
- Export feature
- CSS editor with live preview

---

**Happy Coding!** 🚀

Build beautiful HTML templates without any online dependencies!
