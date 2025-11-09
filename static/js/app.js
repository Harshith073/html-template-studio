// Main Application - Template Management, CSS Editor, Export
let editor;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    editor = new HTMLEditor();
    setupButtons();
    setupModals();
    setupCSSEditor();
});

// Setup button event listeners
function setupButtons() {
    // New button
    document.getElementById('newBtn').addEventListener('click', () => {
        editor.clearCanvas();
    });

    // Save button
    document.getElementById('saveBtn').addEventListener('click', () => {
        openModal('saveModal');
    });

    // Load button
    document.getElementById('loadBtn').addEventListener('click', () => {
        loadTemplatesList();
        openModal('loadModal');
    });

    // Export button
    document.getElementById('exportBtn').addEventListener('click', () => {
        exportTemplate();
    });
}

// Setup modal functionality
function setupModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal .close');

    // Close modal when clicking X or Cancel
    closeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            closeModal(modal.id);
        });
    });

    // Close modal when clicking outside
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });

    // Save template confirmation
    document.getElementById('confirmSaveBtn').addEventListener('click', () => {
        saveTemplate();
    });

    // Enter key in template name input
    document.getElementById('templateName').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveTemplate();
        }
    });
}

// Setup CSS Editor
function setupCSSEditor() {
    const cssTextarea = document.getElementById('customCss');
    const applyCssBtn = document.getElementById('applyCssBtn');

    applyCssBtn.addEventListener('click', () => {
        editor.updatePreview();
        showToast('CSS applied successfully', 'success');
    });

    // Auto-update preview on CSS change (debounced)
    let cssTimeout;
    cssTextarea.addEventListener('input', () => {
        clearTimeout(cssTimeout);
        cssTimeout = setTimeout(() => {
            editor.updatePreview();
        }, 1000);
    });
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('show');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('show');
}

// Save Template
async function saveTemplate() {
    const templateName = document.getElementById('templateName').value.trim();

    if (!templateName) {
        showToast('Please enter a template name', 'error');
        return;
    }

    const templateData = editor.getTemplateData();

    try {
        const response = await fetch('/api/save-template', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: templateName,
                html: templateData.html,
                css: templateData.css
            })
        });

        const result = await response.json();

        if (result.success) {
            showToast('Template saved successfully!', 'success');
            closeModal('saveModal');
            document.getElementById('templateName').value = '';
        } else {
            showToast('Error saving template: ' + result.message, 'error');
        }
    } catch (error) {
        showToast('Error saving template: ' + error.message, 'error');
    }
}

// Load Templates List
async function loadTemplatesList() {
    const templateList = document.getElementById('templateList');
    templateList.innerHTML = '<p>Loading templates...</p>';

    try {
        const response = await fetch('/api/list-templates');
        const result = await response.json();

        if (result.success) {
            if (result.templates.length === 0) {
                templateList.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">No saved templates found</p>';
            } else {
                templateList.innerHTML = '';
                result.templates.forEach(template => {
                    const templateItem = createTemplateItem(template);
                    templateList.appendChild(templateItem);
                });
            }
        } else {
            templateList.innerHTML = '<p style="color: #ff6b6b;">Error loading templates</p>';
        }
    } catch (error) {
        templateList.innerHTML = '<p style="color: #ff6b6b;">Error: ' + error.message + '</p>';
    }
}

// Create Template Item Element
function createTemplateItem(template) {
    const item = document.createElement('div');
    item.className = 'template-item';

    const date = new Date(template.created).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    item.innerHTML = `
        <div class="template-info">
            <h3>${template.name}</h3>
            <p>Created: ${date}</p>
        </div>
        <div class="template-actions">
            <button class="btn btn-primary load-template-btn" data-filename="${template.filename}">Load</button>
            <button class="btn btn-secondary delete-template-btn" data-filename="${template.filename}">Delete</button>
        </div>
    `;

    // Load button
    const loadBtn = item.querySelector('.load-template-btn');
    loadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        loadTemplate(template.filename);
    });

    // Delete button
    const deleteBtn = item.querySelector('.delete-template-btn');
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteTemplate(template.filename);
    });

    return item;
}

// Load Template
async function loadTemplate(filename) {
    try {
        const response = await fetch(`/api/load-template/${filename}`);
        const result = await response.json();

        if (result.success) {
            editor.loadTemplateData(result.data);
            closeModal('loadModal');
            showToast('Template loaded successfully!', 'success');
        } else {
            showToast('Error loading template: ' + result.message, 'error');
        }
    } catch (error) {
        showToast('Error loading template: ' + error.message, 'error');
    }
}

// Delete Template
async function deleteTemplate(filename) {
    if (!confirm('Are you sure you want to delete this template?')) {
        return;
    }

    try {
        const response = await fetch(`/api/delete-template/${filename}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.success) {
            showToast('Template deleted successfully', 'success');
            loadTemplatesList(); // Refresh the list
        } else {
            showToast('Error deleting template: ' + result.message, 'error');
        }
    } catch (error) {
        showToast('Error deleting template: ' + error.message, 'error');
    }
}

// Export Template
async function exportTemplate() {
    const templateData = editor.getTemplateData();

    if (!templateData.html.trim()) {
        showToast('Nothing to export. Add some components first!', 'error');
        return;
    }

    try {
        const response = await fetch('/api/export', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                html: templateData.html,
                css: templateData.css
            })
        });

        if (response.ok) {
            // Create a blob from the response and download it
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `template_${Date.now()}.html`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);

            showToast('Template exported successfully!', 'success');
        } else {
            const result = await response.json();
            showToast('Error exporting template: ' + result.message, 'error');
        }
    } catch (error) {
        showToast('Error exporting template: ' + error.message, 'error');
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + S to save
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        openModal('saveModal');
    }

    // Ctrl/Cmd + E to export
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        exportTemplate();
    }

    // Delete key to delete selected element
    if (e.key === 'Delete' && editor.selectedElement) {
        e.preventDefault();
        editor.deleteElement(editor.selectedElement);
    }

    // Escape to deselect
    if (e.key === 'Escape') {
        if (editor.selectedElement) {
            editor.selectedElement.classList.remove('selected');
            editor.selectedElement = null;
            editor.clearProperties();
        }
    }
});
