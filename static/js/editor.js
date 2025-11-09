// Editor functionality - Drag & Drop, Element Selection, Properties
class HTMLEditor {
    constructor() {
        this.dropZone = document.getElementById('dropZone');
        this.selectedElement = null;
        this.elementCounter = 0;
        this.customCSS = '';
        this.init();
    }

    init() {
        this.setupDragAndDrop();
        this.setupViewToggle();
        this.updateElementCount();
    }

    setupDragAndDrop() {
        const componentItems = document.querySelectorAll('.component-item');

        // Make components draggable
        componentItems.forEach(item => {
            item.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('componentType', item.dataset.type);
                e.dataTransfer.effectAllowed = 'copy';
            });
        });

        // Setup drop zone
        this.dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
            this.dropZone.classList.add('drag-over');
        });

        this.dropZone.addEventListener('dragleave', (e) => {
            if (e.target === this.dropZone) {
                this.dropZone.classList.remove('drag-over');
            }
        });

        this.dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            this.dropZone.classList.remove('drag-over');

            const componentType = e.dataTransfer.getData('componentType');
            if (componentType) {
                this.addComponent(componentType);
            }
        });
    }

    addComponent(type) {
        const componentHTML = getComponentHTML(type);
        if (!componentHTML) return;

        const wrapper = document.createElement('div');
        wrapper.className = 'element-wrapper';
        wrapper.dataset.type = type;
        wrapper.dataset.id = this.elementCounter++;

        wrapper.innerHTML = `
            ${componentHTML}
            <div class="element-controls">
                <button class="control-btn edit" title="Edit">✏️</button>
                <button class="control-btn delete" title="Delete">🗑️</button>
            </div>
        `;

        this.dropZone.appendChild(wrapper);

        // Setup element interactions
        this.setupElementInteractions(wrapper);
        this.updateElementCount();
        this.updatePreview();
        this.updateCodeView();

        // Show success message
        showToast('Component added successfully', 'success');
    }

    setupElementInteractions(wrapper) {
        // Click to select
        wrapper.addEventListener('click', (e) => {
            if (!e.target.closest('.control-btn')) {
                this.selectElement(wrapper);
            }
        });

        // Edit button
        const editBtn = wrapper.querySelector('.control-btn.edit');
        if (editBtn) {
            editBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.selectElement(wrapper);
                this.showProperties(wrapper);
            });
        }

        // Delete button
        const deleteBtn = wrapper.querySelector('.control-btn.delete');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteElement(wrapper);
            });
        }

        // Make element draggable for reordering
        wrapper.draggable = true;
        wrapper.addEventListener('dragstart', (e) => {
            e.stopPropagation();
            wrapper.classList.add('dragging');
        });

        wrapper.addEventListener('dragend', (e) => {
            wrapper.classList.remove('dragging');
        });

        // Allow dropping between elements
        wrapper.addEventListener('dragover', (e) => {
            e.preventDefault();
            const dragging = document.querySelector('.dragging');
            if (dragging && dragging !== wrapper) {
                const rect = wrapper.getBoundingClientRect();
                const midpoint = rect.top + rect.height / 2;
                if (e.clientY < midpoint) {
                    this.dropZone.insertBefore(dragging, wrapper);
                } else {
                    this.dropZone.insertBefore(dragging, wrapper.nextSibling);
                }
            }
        });
    }

    selectElement(wrapper) {
        // Deselect previous
        if (this.selectedElement) {
            this.selectedElement.classList.remove('selected');
        }

        // Select new
        this.selectedElement = wrapper;
        wrapper.classList.add('selected');
        this.showProperties(wrapper);
    }

    deleteElement(wrapper) {
        if (confirm('Are you sure you want to delete this element?')) {
            if (this.selectedElement === wrapper) {
                this.selectedElement = null;
                this.clearProperties();
            }
            wrapper.remove();
            this.updateElementCount();
            this.updatePreview();
            this.updateCodeView();
            showToast('Element deleted', 'success');
        }
    }

    showProperties(wrapper) {
        const propertiesContent = document.getElementById('propertiesContent');
        const type = wrapper.dataset.type;

        // Get the actual content (excluding controls)
        const content = wrapper.cloneNode(true);
        const controls = content.querySelector('.element-controls');
        if (controls) controls.remove();

        propertiesContent.innerHTML = `
            <div class="property-group">
                <label>Element Type</label>
                <input type="text" value="${type}" disabled>
            </div>
            <div class="property-group">
                <label>Edit Content (HTML)</label>
                <textarea id="editContent" rows="6">${content.innerHTML.trim()}</textarea>
            </div>
            <button id="applyPropertiesBtn" class="btn btn-primary btn-block">Apply Changes</button>
        `;

        // Apply button
        const applyBtn = document.getElementById('applyPropertiesBtn');
        applyBtn.addEventListener('click', () => {
            const newContent = document.getElementById('editContent').value;
            const controls = wrapper.querySelector('.element-controls');
            wrapper.innerHTML = newContent;
            if (controls) {
                wrapper.appendChild(controls);
            } else {
                // Re-create controls if they were removed
                wrapper.innerHTML += `
                    <div class="element-controls">
                        <button class="control-btn edit" title="Edit">✏️</button>
                        <button class="control-btn delete" title="Delete">🗑️</button>
                    </div>
                `;
                this.setupElementInteractions(wrapper);
            }
            this.updatePreview();
            this.updateCodeView();
            showToast('Properties updated', 'success');
        });
    }

    clearProperties() {
        const propertiesContent = document.getElementById('propertiesContent');
        propertiesContent.innerHTML = '<p class="no-selection">Select an element to edit its properties</p>';
    }

    updateElementCount() {
        const count = this.dropZone.querySelectorAll('.element-wrapper').length;
        document.getElementById('elementCount').textContent = `${count} element${count !== 1 ? 's' : ''}`;
    }

    setupViewToggle() {
        const designBtn = document.getElementById('designViewBtn');
        const previewBtn = document.getElementById('previewViewBtn');
        const codeBtn = document.getElementById('codeViewBtn');

        const designView = document.getElementById('designView');
        const previewView = document.getElementById('previewView');
        const codeView = document.getElementById('codeView');

        designBtn.addEventListener('click', () => {
            this.switchView(designBtn, designView);
        });

        previewBtn.addEventListener('click', () => {
            this.updatePreview();
            this.switchView(previewBtn, previewView);
        });

        codeBtn.addEventListener('click', () => {
            this.updateCodeView();
            this.switchView(codeBtn, codeView);
        });
    }

    switchView(activeBtn, activeView) {
        // Deactivate all
        document.querySelectorAll('.btn-toggle').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.canvas').forEach(view => view.classList.remove('active'));

        // Activate selected
        activeBtn.classList.add('active');
        activeView.classList.add('active');
    }

    updatePreview() {
        const previewFrame = document.getElementById('previewFrame');
        const html = this.getHTML();
        const css = this.getAllCSS();

        const fullHTML = `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Preview</title>
                <style>
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    body {
                        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
                    }
                    ${css}
                </style>
            </head>
            <body>
                ${html}
            </body>
            </html>
        `;

        const blob = new Blob([fullHTML], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        previewFrame.src = url;
    }

    updateCodeView() {
        const html = this.getHTML();
        const codeElement = document.querySelector('#htmlCode code');
        codeElement.textContent = this.formatHTML(html);
    }

    getHTML() {
        const elements = this.dropZone.querySelectorAll('.element-wrapper');
        let html = '';

        elements.forEach(element => {
            const content = element.cloneNode(true);
            const controls = content.querySelector('.element-controls');
            if (controls) controls.remove();
            html += content.innerHTML + '\n';
        });

        return html.trim();
    }

    getAllCSS() {
        const componentsCSS = getAllComponentsCSS();
        const customCSS = document.getElementById('customCss').value;
        return componentsCSS + '\n' + customCSS;
    }

    formatHTML(html) {
        // Simple HTML formatter
        let formatted = '';
        let indent = 0;
        const tab = '  ';

        html.split(/>\s*</).forEach((node) => {
            if (node.match(/^\/\w/)) {
                indent--;
            }
            formatted += tab.repeat(Math.max(0, indent)) + '<' + node + '>\n';
            if (node.match(/^<?\w[^>]*[^\/]$/) && !node.startsWith("input") && !node.startsWith("br") && !node.startsWith("hr") && !node.startsWith("img")) {
                indent++;
            }
        });

        return formatted.substring(1, formatted.length - 2);
    }

    clearCanvas() {
        if (confirm('Are you sure you want to clear the canvas? This will remove all elements.')) {
            this.dropZone.innerHTML = '<div class="drop-zone-placeholder"><p>Drag components here to start building your template</p></div>';
            this.selectedElement = null;
            this.clearProperties();
            this.updateElementCount();
            this.updatePreview();
            this.updateCodeView();
            showToast('Canvas cleared', 'success');
        }
    }

    getTemplateData() {
        return {
            html: this.getHTML(),
            css: this.getAllCSS()
        };
    }

    loadTemplateData(data) {
        // Clear current canvas
        this.dropZone.innerHTML = '';
        this.selectedElement = null;
        this.clearProperties();

        // Create a temporary container to parse HTML
        const temp = document.createElement('div');
        temp.innerHTML = data.html;

        // Add each top-level element as a component
        Array.from(temp.children).forEach(child => {
            const wrapper = document.createElement('div');
            wrapper.className = 'element-wrapper';
            wrapper.dataset.type = 'custom';
            wrapper.dataset.id = this.elementCounter++;

            wrapper.innerHTML = child.outerHTML + `
                <div class="element-controls">
                    <button class="control-btn edit" title="Edit">✏️</button>
                    <button class="control-btn delete" title="Delete">🗑️</button>
                </div>
            `;

            this.dropZone.appendChild(wrapper);
            this.setupElementInteractions(wrapper);
        });

        // Load custom CSS
        if (data.css) {
            const customCssTextarea = document.getElementById('customCss');
            customCssTextarea.value = data.css;
        }

        this.updateElementCount();
        this.updatePreview();
        this.updateCodeView();
    }
}

// Utility function for toast notifications
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
