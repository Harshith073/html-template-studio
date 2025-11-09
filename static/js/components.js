// Component Templates Library
const ComponentTemplates = {
    // Layout Components
    container: {
        html: `<div class="component-container" style="max-width: 1200px; margin: 0 auto; padding: 20px;">
            <p style="color: #999; text-align: center;">Container - Drag components inside</p>
        </div>`,
        css: `.component-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}`
    },

    row: {
        html: `<div class="component-row" style="display: flex; gap: 20px; margin: 20px 0;">
            <div style="flex: 1; padding: 20px; background: #f8f9fa; border: 1px dashed #ccc; text-align: center;">Column 1</div>
            <div style="flex: 1; padding: 20px; background: #f8f9fa; border: 1px dashed #ccc; text-align: center;">Column 2</div>
        </div>`,
        css: `.component-row {
    display: flex;
    gap: 20px;
    margin: 20px 0;
}`
    },

    column: {
        html: `<div class="component-column" style="flex: 1; padding: 20px; background: #f8f9fa;">
            <p>Column Content</p>
        </div>`,
        css: `.component-column {
    flex: 1;
    padding: 20px;
    background: #f8f9fa;
}`
    },

    section: {
        html: `<section class="component-section" style="padding: 60px 20px; background: #ffffff;">
            <div style="max-width: 1200px; margin: 0 auto;">
                <h2 style="margin-bottom: 20px;">Section Title</h2>
                <p>Section content goes here. Add more elements as needed.</p>
            </div>
        </section>`,
        css: `.component-section {
    padding: 60px 20px;
    background: #ffffff;
}`
    },

    // Navigation Components
    navbar: {
        html: `<nav class="component-navbar" style="background: #667eea; color: white; padding: 15px 20px;">
            <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center;">
                <div style="font-size: 24px; font-weight: bold;">Brand</div>
                <div style="display: flex; gap: 20px;">
                    <a href="#" style="color: white; text-decoration: none;">Home</a>
                    <a href="#" style="color: white; text-decoration: none;">About</a>
                    <a href="#" style="color: white; text-decoration: none;">Services</a>
                    <a href="#" style="color: white; text-decoration: none;">Contact</a>
                </div>
            </div>
        </nav>`,
        css: `.component-navbar {
    background: #667eea;
    color: white;
    padding: 15px 20px;
}
.component-navbar a {
    color: white;
    text-decoration: none;
    transition: opacity 0.3s;
}
.component-navbar a:hover {
    opacity: 0.8;
}`
    },

    menu: {
        html: `<ul class="component-menu" style="list-style: none; padding: 20px; background: #f8f9fa; border-radius: 8px;">
            <li style="padding: 10px; border-bottom: 1px solid #e0e0e0;"><a href="#" style="text-decoration: none; color: #333;">Menu Item 1</a></li>
            <li style="padding: 10px; border-bottom: 1px solid #e0e0e0;"><a href="#" style="text-decoration: none; color: #333;">Menu Item 2</a></li>
            <li style="padding: 10px; border-bottom: 1px solid #e0e0e0;"><a href="#" style="text-decoration: none; color: #333;">Menu Item 3</a></li>
            <li style="padding: 10px;"><a href="#" style="text-decoration: none; color: #333;">Menu Item 4</a></li>
        </ul>`,
        css: `.component-menu {
    list-style: none;
    padding: 20px;
    background: #f8f9fa;
    border-radius: 8px;
}
.component-menu li {
    padding: 10px;
    border-bottom: 1px solid #e0e0e0;
}
.component-menu li:last-child {
    border-bottom: none;
}`
    },

    breadcrumb: {
        html: `<nav class="component-breadcrumb" style="padding: 15px 20px; background: #f8f9fa;">
            <a href="#" style="color: #667eea; text-decoration: none;">Home</a> /
            <a href="#" style="color: #667eea; text-decoration: none;">Category</a> /
            <span style="color: #666;">Current Page</span>
        </nav>`,
        css: `.component-breadcrumb {
    padding: 15px 20px;
    background: #f8f9fa;
}
.component-breadcrumb a {
    color: #667eea;
    text-decoration: none;
}
.component-breadcrumb a:hover {
    text-decoration: underline;
}`
    },

    // Content Components
    header: {
        html: `<h1 style="font-size: 48px; font-weight: bold; color: #333; margin: 20px 0;">Heading Text</h1>`,
        css: `h1 {
    font-size: 48px;
    font-weight: bold;
    color: #333;
    margin: 20px 0;
}`
    },

    paragraph: {
        html: `<p style="font-size: 16px; line-height: 1.6; color: #555; margin: 15px 0;">
            This is a paragraph of text. You can edit this content and add your own text here. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>`,
        css: `p {
    font-size: 16px;
    line-height: 1.6;
    color: #555;
    margin: 15px 0;
}`
    },

    image: {
        html: `<div class="component-image" style="margin: 20px 0;">
            <img src="https://via.placeholder.com/800x400/667eea/ffffff?text=Your+Image+Here" alt="Placeholder" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
        </div>`,
        css: `.component-image img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}`
    },

    card: {
        html: `<div class="component-card" style="background: white; border: 1px solid #e0e0e0; border-radius: 12px; padding: 30px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); margin: 20px 0;">
            <h3 style="font-size: 24px; margin-bottom: 15px; color: #333;">Card Title</h3>
            <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">Card description goes here. Add your content and customize the styling as needed.</p>
            <button style="background: #667eea; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer;">Learn More</button>
        </div>`,
        css: `.component-card {
    background: white;
    border: 1px solid #e0e0e0;
    border-radius: 12px;
    padding: 30px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    margin: 20px 0;
    transition: transform 0.3s ease;
}
.component-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.15);
}`
    },

    // Form Components
    button: {
        html: `<button class="component-button" style="background: #667eea; color: white; border: none; padding: 12px 30px; border-radius: 6px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
            Click Me
        </button>`,
        css: `.component-button {
    background: #667eea;
    color: white;
    border: none;
    padding: 12px 30px;
    border-radius: 6px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}
.component-button:hover {
    background: #5568d3;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}`
    },

    input: {
        html: `<div class="component-input" style="margin: 15px 0;">
            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">Input Label</label>
            <input type="text" placeholder="Enter text..." style="width: 100%; padding: 12px 15px; border: 1px solid #e0e0e0; border-radius: 6px; font-size: 14px;">
        </div>`,
        css: `.component-input input {
    width: 100%;
    padding: 12px 15px;
    border: 1px solid #e0e0e0;
    border-radius: 6px;
    font-size: 14px;
    transition: border-color 0.3s;
}
.component-input input:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}`
    },

    form: {
        html: `<form class="component-form" style="background: #f8f9fa; padding: 30px; border-radius: 12px; max-width: 500px;">
            <h3 style="margin-bottom: 20px; color: #333;">Contact Form</h3>
            <div style="margin-bottom: 15px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">Name</label>
                <input type="text" placeholder="Your name" style="width: 100%; padding: 12px 15px; border: 1px solid #e0e0e0; border-radius: 6px; font-size: 14px;">
            </div>
            <div style="margin-bottom: 15px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">Email</label>
                <input type="email" placeholder="your@email.com" style="width: 100%; padding: 12px 15px; border: 1px solid #e0e0e0; border-radius: 6px; font-size: 14px;">
            </div>
            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">Message</label>
                <textarea placeholder="Your message..." style="width: 100%; padding: 12px 15px; border: 1px solid #e0e0e0; border-radius: 6px; font-size: 14px; min-height: 100px; resize: vertical;"></textarea>
            </div>
            <button type="submit" style="background: #667eea; color: white; border: none; padding: 12px 30px; border-radius: 6px; font-size: 16px; font-weight: 600; cursor: pointer; width: 100%;">Submit</button>
        </form>`,
        css: `.component-form {
    background: #f8f9fa;
    padding: 30px;
    border-radius: 12px;
    max-width: 500px;
}`
    },

    // Other Components
    footer: {
        html: `<footer class="component-footer" style="background: #2c3e50; color: white; padding: 40px 20px; margin-top: 60px;">
            <div style="max-width: 1200px; margin: 0 auto; text-align: center;">
                <h3 style="margin-bottom: 15px;">Company Name</h3>
                <p style="color: #bdc3c7; margin-bottom: 20px;">Your tagline or description here</p>
                <div style="display: flex; justify-content: center; gap: 20px; margin-bottom: 20px;">
                    <a href="#" style="color: #bdc3c7; text-decoration: none;">About</a>
                    <a href="#" style="color: #bdc3c7; text-decoration: none;">Privacy</a>
                    <a href="#" style="color: #bdc3c7; text-decoration: none;">Terms</a>
                    <a href="#" style="color: #bdc3c7; text-decoration: none;">Contact</a>
                </div>
                <p style="color: #7f8c8d; font-size: 14px;">&copy; 2024 Company Name. All rights reserved.</p>
            </div>
        </footer>`,
        css: `.component-footer {
    background: #2c3e50;
    color: white;
    padding: 40px 20px;
    margin-top: 60px;
}
.component-footer a {
    color: #bdc3c7;
    text-decoration: none;
    transition: color 0.3s;
}
.component-footer a:hover {
    color: white;
}`
    },

    divider: {
        html: `<hr style="border: none; border-top: 2px solid #e0e0e0; margin: 30px 0;">`,
        css: `hr {
    border: none;
    border-top: 2px solid #e0e0e0;
    margin: 30px 0;
}`
    },

    hero: {
        html: `<section class="component-hero" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 100px 20px; text-align: center;">
            <div style="max-width: 800px; margin: 0 auto;">
                <h1 style="font-size: 56px; font-weight: bold; margin-bottom: 20px;">Welcome to Your Site</h1>
                <p style="font-size: 20px; margin-bottom: 30px; opacity: 0.95;">Build amazing web experiences with our powerful platform</p>
                <button style="background: white; color: #667eea; border: none; padding: 15px 40px; border-radius: 8px; font-size: 18px; font-weight: 600; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.2);">Get Started</button>
            </div>
        </section>`,
        css: `.component-hero {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 100px 20px;
    text-align: center;
}
.component-hero button {
    background: white;
    color: #667eea;
    border: none;
    padding: 15px 40px;
    border-radius: 8px;
    font-size: 18px;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.3s ease;
}
.component-hero button:hover {
    transform: scale(1.05);
}`
    }
};

// Get component HTML by type
function getComponentHTML(type) {
    return ComponentTemplates[type] ? ComponentTemplates[type].html : '<p>Unknown component</p>';
}

// Get component CSS by type
function getComponentCSS(type) {
    return ComponentTemplates[type] ? ComponentTemplates[type].css : '';
}

// Get all component CSS
function getAllComponentsCSS() {
    let allCSS = '';
    for (let type in ComponentTemplates) {
        if (ComponentTemplates[type].css) {
            allCSS += ComponentTemplates[type].css + '\n\n';
        }
    }
    return allCSS;
}
