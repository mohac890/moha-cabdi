// Create all CSS styles
function createStyles() {
    const style = document.createElement('style');
    style.textContent = `
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            color: #333;
        }

        .header {
            background: rgba(255, 255, 255, 0.95);
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 1000;
            padding: 1rem 0;
        }

        .header-content {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            font-size: 1.8rem;
            color: #667eea;
            font-weight: bold;
        }

        .nav-menu {
            display: flex;
            gap: 2rem;
        }

        .nav-link {
            text-decoration: none;
            color: #333;
            font-weight: 500;
            padding: 0.5rem 1rem;
            border-radius: 5px;
            transition: all 0.3s ease;
        }

        .nav-link:hover,
        .nav-link.active {
            background: #667eea;
            color: white;
        }

        .sidebar {
            position: fixed;
            left: 0;
            top: 80px;
            width: 250px;
            height: calc(100vh - 80px);
            background: rgba(255, 255, 255, 0.95);
            box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
            z-index: 999;
            overflow-y: auto;
            transition: transform 0.3s ease;
        }

        .sidebar.hidden {
            transform: translateX(-100%);
        }

        .menu-toggle {
            display: flex;
            background: none;
            border: none;
            cursor: pointer;
            padding: 0.5rem;
            flex-direction: column;
            gap: 5px;
            justify-content: center;
            align-items: center;
            width: 40px;
            height: 40px;
        }

        .menu-toggle span {
            display: block;
            width: 25px;
            height: 3px;
            background: #667eea;
            border-radius: 3px;
            transition: all 0.3s ease;
        }

        .menu-toggle:hover span {
            background: #5568d3;
        }

        .sidebar-nav {
            display: flex;
            flex-direction: column;
            padding: 2rem 0;
        }

        .sidebar-link {
            text-decoration: none;
            color: #333;
            padding: 1rem 2rem;
            display: flex;
            align-items: center;
            gap: 1rem;
            transition: all 0.3s ease;
            border-left: 3px solid transparent;
        }

        .sidebar-link:hover,
        .sidebar-link.active {
            background: rgba(102, 126, 234, 0.1);
            border-left-color: #667eea;
            color: #667eea;
        }

        .sidebar-link span {
            font-size: 1.2rem;
        }

        .main-content {
            margin-left: 250px;
            margin-top: 80px;
            padding: 2rem;
            min-height: calc(100vh - 80px);
        }

        .section {
            display: none;
            animation: fadeIn 0.5s ease;
        }

        .section.active {
            display: block;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .container {
            max-width: 1000px;
            margin: 0 auto;
            background: white;
            padding: 2rem;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
        }

        h2 {
            color: #667eea;
            margin-bottom: 2rem;
            font-size: 2rem;
        }

        .about-content {
            display: grid;
            grid-template-columns: 1fr 2fr;
            gap: 2rem;
            align-items: start;
        }

        .about-image-container {
            text-align: center;
        }

        .profile-image {
            width: 200px;
            height: 200px;
            border-radius: 50%;
            object-fit: cover;
            border: 5px solid #667eea;
            margin-bottom: 1rem;
        }

        .btn-change-image {
            background: #667eea;
            color: white;
            border: none;
            padding: 0.5rem 1rem;
            border-radius: 5px;
            cursor: pointer;
            transition: background 0.3s ease;
        }

        .btn-change-image:hover {
            background: #5568d3;
        }

        .about-details {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }

        .detail-item {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .detail-item label {
            font-weight: bold;
            color: #667eea;
        }

        .detail-item {
            position: relative;
        }

        .save-msg {
            position: absolute;
            right: 0;
            top: 0;
            font-size: 0.85rem;
            color: #28a745;
            font-weight: bold;
        }


        .link-display {
            display: inline-block;
            margin-top: 0.5rem;
            color: #667eea;
            text-decoration: none;
        }

        .link-display:hover {
            text-decoration: underline;
        }

        .chapters-container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
        }

        .chapter-card {
            background: #f8f9fa;
            padding: 1.5rem;
            border-radius: 10px;
            border: 2px solid #e0e0e0;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .chapter-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .chapter-card h3 {
            color: #667eea;
            margin-bottom: 1rem;
            font-size: 1.5rem;
        }

        .chapter-example {
            margin-top: 1rem;
        }

        .chapter-example h4 {
            color: #333;
            margin-bottom: 1rem;
            font-size: 1.2rem;
        }

        .counter-demo,
        .form-demo,
        .events-demo {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .btn-demo {
            background: #667eea;
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 5px;
            cursor: pointer;
            font-size: 1rem;
            transition: background 0.3s ease;
        }

        .btn-demo:hover {
            background: #5568d3;
        }

        .demo-input {
            padding: 0.75rem;
            border: 2px solid #e0e0e0;
            border-radius: 5px;
            font-size: 1rem;
        }

        .result-text {
            color: #667eea;
            font-weight: bold;
            margin-top: 0.5rem;
        }

        .contact-form {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }

        .form-group {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .form-group label {
            font-weight: bold;
            color: #667eea;
        }

        .form-input {
            padding: 0.75rem;
            border: 2px solid #e0e0e0;
            border-radius: 5px;
            font-size: 1rem;
            font-family: inherit;
            transition: border-color 0.3s ease;
        }

        .form-input:focus {
            outline: none;
            border-color: #667eea;
        }

        .btn-submit {
            background: #667eea;
            color: white;
            border: none;
            padding: 1rem 2rem;
            border-radius: 5px;
            font-size: 1.1rem;
            cursor: pointer;
            transition: background 0.3s ease;
        }

        .btn-submit:hover {
            background: #5568d3;
        }

        .contact-result {
            margin-top: 2rem;
            padding: 1rem;
            background: #d4edda;
            border: 1px solid #c3e6cb;
            border-radius: 5px;
            color: #155724;
            display: none;
        }

        .contact-result.show {
            display: block;
        }

        .info-content {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .info-textarea {
            padding: 1rem;
            border: 2px solid #e0e0e0;
            border-radius: 5px;
            font-size: 1rem;
            font-family: inherit;
            min-height: 200px;
            resize: vertical;
            transition: border-color 0.3s ease;
        }

        .info-textarea:focus {
            outline: none;
            border-color: #667eea;
        }

        .btn-save {
            background: #667eea;
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 5px;
            cursor: pointer;
            font-size: 1rem;
            align-self: flex-start;
            transition: background 0.3s ease;
        }

        .btn-save:hover {
            background: #5568d3;
        }

        .info-display {
            margin-top: 1rem;
            padding: 1rem;
            background: #f8f9fa;
            border-radius: 5px;
            white-space: pre-wrap;
            line-height: 1.6;
        }

        @media (max-width: 768px) {
            .sidebar {
                width: 200px;
            }
            
            .main-content {
                margin-left: 200px;
            }
            
            .about-content {
                grid-template-columns: 1fr;
            }
            
            .chapters-container {
                grid-template-columns: 1fr;
            }
        }

        @media (max-width: 768px) {
            .sidebar {
                transform: translateX(-100%);
            }
            
            .sidebar.show {
                transform: translateX(0);
            }
            
            .main-content {
                margin-left: 0;
            }
        }

        @media (max-width: 600px) {
            .header-content {
                flex-direction: row;
                gap: 1rem;
            }
            
            .nav-menu {
                flex-wrap: wrap;
                justify-content: center;
            }
        }
    `;
    document.head.appendChild(style);
}

// Create Header
function createHeader() {
    const header = document.createElement('header');
    header.className = 'header';

    const headerContent = document.createElement('div');
    headerContent.className = 'header-content';

    // Menu toggle button (hamburger menu)
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.id = 'menuToggle';
    menuToggle.innerHTML = '<span></span><span></span><span></span>';
    menuToggle.onclick = toggleSidebar;

    const logo = document.createElement('h1');
    logo.className = 'logo';
    logo.textContent = 'My Website';

    const navMenu = document.createElement('nav');
    navMenu.className = 'nav-menu';

    const navLinks = [
        { href: '#home', text: 'Home' },
        { href: '#about', text: 'About' },
        { href: '#services', text: 'Services' },
        { href: '#contact', text: 'Contact' },
        { href: '#info', text: 'Info' }
    ];

    navLinks.forEach((link, index) => {
        const a = document.createElement('a');
        a.href = link.href;
        a.className = 'nav-link' + (index === 0 ? ' active' : '');
        a.textContent = link.text;
        navMenu.appendChild(a);
    });

    headerContent.appendChild(menuToggle);
    headerContent.appendChild(logo);
    headerContent.appendChild(navMenu);
    header.appendChild(headerContent);

    return header;
}

// Create Sidebar
function createSidebar() {
    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';
    // On desktop, show sidebar by default. On mobile, it starts hidden.
    if (window.innerWidth > 768) {
        sidebar.classList.add('show');
    } else {
        sidebar.classList.add('hidden');
    }

    const sidebarNav = document.createElement('nav');
    sidebarNav.className = 'sidebar-nav';

    const sidebarLinks = [
        { href: '#home', text: 'Home' },
        { href: '#about', text: 'About' },
        { href: '#services', text: 'Services' },
        { href: '#contact', text: 'Contact' },
        { href: '#info', text: 'Info' }
    ];

    sidebarLinks.forEach((link, index) => {
        const a = document.createElement('a');
        a.href = link.href;
        a.className = 'sidebar-link' + (index === 0 ? ' active' : '');
        a.textContent = link.text;

        sidebarNav.appendChild(a);
    });

    sidebar.appendChild(sidebarNav);
    return sidebar;
}

// Create Home Section
function createHomeSection() {
    const section = document.createElement('section');
    section.id = 'home';
    section.className = 'section active';

    const container = document.createElement('div');
    container.className = 'container';

    const h2 = document.createElement('h2');
    h2.textContent = 'Welcome to My Website';

    const p = document.createElement('p');
    p.textContent = 'magaceygu waa maxamed waxaan isku dayay ama aan sameyay shaqada ay macalimada ii dirta waxaana rajeynaa in aan u soo qabtay shaqada sida la raway .';

    container.appendChild(h2);
    container.appendChild(p);
    section.appendChild(container);

    return section;
}

// Create About Section
function createAboutSection() {
    const section = document.createElement('section');
    section.id = 'about';
    section.className = 'section';

    const container = document.createElement('div');
    container.className = 'container';

    const h2 = document.createElement('h2');
    h2.textContent = 'About Me';

    const aboutContent = document.createElement('div');
    aboutContent.className = 'about-content';

    // Image container
    const imageContainer = document.createElement('div');
    imageContainer.className = 'about-image-container';

    const img = document.createElement('img');
    img.id = 'profileImage';
    // Try to load saved image or use default profile image
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
        img.src = savedImage;
    } else {
        // Load local image file
        img.src = 'awina.jpeg';
        img.onerror = function () {
            // If image file doesn't exist, use placeholder
            this.src = 'https://via.placeholder.com/200';
        };
    }
    img.alt = 'Profile Image';
    img.className = 'profile-image';
    img.style.display = 'block';

    imageContainer.appendChild(img);

    // Details container
    const detailsContainer = document.createElement('div');
    detailsContainer.className = 'about-details';

    const fields = [
        { id: 'nameDisplay', label: 'Name:', value: 'maxaned cabdi kariin maxamed' },
        { id: 'idDisplay', label: 'ID:', value: 'c6240120' },
        { id: 'classDisplay', label: 'Class:', value: 'cns242' },
        { id: 'gmailDisplay', label: 'Gmail:', value: 'maxameddeeq942@gmail.com', isEmail: true },
        { id: 'phoneDisplay', label: 'Phone:', value: '617616890', isPhone: true },
        { id: 'linkDisplay', label: 'Link:', value: 'https://chickingsomalia.com/', isLink: true }
        { id: 'linkDisplay', label: 'Link:', value: 'https://kulmie.com/listing/qoobeey-chips-broast.html', isLink: true }
    ];

    fields.forEach(field => {
        const detailItem = document.createElement('div');
        detailItem.className = 'detail-item';

        const label = document.createElement('label');
        label.textContent = field.label;

        if (field.isLink) {
            const link = document.createElement('a');
            link.id = field.id;
            link.href = field.value.startsWith('http') ? field.value : 'https://' + field.value;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.className = 'link-display';
            link.textContent = field.value;
            link.style.display = 'inline-block';
            link.style.cursor = 'pointer';
            link.style.textDecoration = 'underline';
            detailItem.appendChild(label);
            detailItem.appendChild(link);
        } else if (field.isEmail) {
            const emailLink = document.createElement('a');
            emailLink.id = field.id;
            emailLink.href = 'mailto:' + field.value;
            emailLink.className = 'link-display';
            emailLink.textContent = field.value;
            emailLink.style.display = 'inline-block';
            detailItem.appendChild(label);
            detailItem.appendChild(emailLink);
        } else if (field.isPhone) {
            const phoneLink = document.createElement('a');
            phoneLink.id = field.id;
            phoneLink.href = 'tel:' + field.value;
            phoneLink.className = 'link-display';
            phoneLink.textContent = field.value;
            phoneLink.style.display = 'inline-block';
            phoneLink.style.cursor = 'pointer';
            phoneLink.style.textDecoration = 'underline';
            detailItem.appendChild(label);
            detailItem.appendChild(phoneLink);
        } else {
            const text = document.createElement('p');
            text.id = field.id;
            text.textContent = field.value;
            text.style.cssText = 'margin: 0; padding: 0.5rem 0; font-size: 1rem; color: #333;';
            detailItem.appendChild(label);
            detailItem.appendChild(text);
        }

        detailsContainer.appendChild(detailItem);
    });

    aboutContent.appendChild(imageContainer);
    aboutContent.appendChild(detailsContainer);

    container.appendChild(h2);
    container.appendChild(aboutContent);
    section.appendChild(container);

    return section;
}

// Create Services Section
function createServicesSection() {
    const section = document.createElement('section');
    section.id = 'services';
    section.className = 'section';

    const container = document.createElement('div');
    container.className = 'container';

    const h2 = document.createElement('h2');
    h2.textContent = 'Services - Chapters';

    const chaptersContainer = document.createElement('div');
    chaptersContainer.className = 'chapters-container';

    // Chapter 7
    const chapter7 = document.createElement('div');
    chapter7.className = 'chapter-card';
    const h3_7 = document.createElement('h3');
    h3_7.textContent = 'Chapter 7';
    const example7 = document.createElement('div');
    example7.className = 'chapter-example';
    example7.id = 'chapter7Example';
    const h4_7 = document.createElement('h4');
    h4_7.textContent = 'Example: Interactive Counter';
    const counterDemo = document.createElement('div');
    counterDemo.className = 'counter-demo';
    const p7 = document.createElement('p');
    p7.innerHTML = 'Count: <span id="counter7">0</span>';
    const btnInc = document.createElement('button');
    btnInc.className = 'btn-demo';
    btnInc.textContent = 'Increment';
    btnInc.onclick = incrementCounter7;
    const btnDec = document.createElement('button');
    btnDec.className = 'btn-demo';
    btnDec.textContent = 'Decrement';
    btnDec.onclick = decrementCounter7;
    const btnReset = document.createElement('button');
    btnReset.className = 'btn-demo';
    btnReset.textContent = 'Reset';
    btnReset.onclick = resetCounter7;
    counterDemo.appendChild(p7);
    counterDemo.appendChild(btnInc);
    counterDemo.appendChild(btnDec);
    counterDemo.appendChild(btnReset);
    example7.appendChild(h4_7);
    example7.appendChild(counterDemo);
    chapter7.appendChild(h3_7);
    chapter7.appendChild(example7);

    // Chapter 8
    const chapter8 = document.createElement('div');
    chapter8.className = 'chapter-card';
    const h3_8 = document.createElement('h3');
    h3_8.textContent = 'Chapter 8';
    const example8 = document.createElement('div');
    example8.className = 'chapter-example';
    example8.id = 'chapter8Example';
    const h4_8 = document.createElement('h4');
    h4_8.textContent = 'Example: Form Validation';
    const formDemo = document.createElement('div');
    formDemo.className = 'form-demo';
    const input8 = document.createElement('input');
    input8.type = 'text';
    input8.id = 'demoInput';
    input8.placeholder = 'Enter text';
    input8.className = 'demo-input';
    const btnValidate = document.createElement('button');
    btnValidate.className = 'btn-demo';
    btnValidate.textContent = 'Validate';
    btnValidate.onclick = validateInput;
    const result8 = document.createElement('p');
    result8.id = 'validationResult';
    result8.className = 'result-text';
    formDemo.appendChild(input8);
    formDemo.appendChild(btnValidate);
    formDemo.appendChild(result8);
    example8.appendChild(h4_8);
    example8.appendChild(formDemo);
    chapter8.appendChild(h3_8);
    chapter8.appendChild(example8);

    // Chapter 9
    const chapter9 = document.createElement('div');
    chapter9.className = 'chapter-card';
    const h3_9 = document.createElement('h3');
    h3_9.textContent = 'Chapter 9 - Events';
    const example9 = document.createElement('div');
    example9.className = 'chapter-example';
    example9.id = 'chapter9Example';
    const h4_9 = document.createElement('h4');
    h4_9.textContent = 'Example: Event Handling';
    const eventsDemo = document.createElement('div');
    eventsDemo.className = 'events-demo';
    const btnClick = document.createElement('button');
    btnClick.className = 'btn-demo';
    btnClick.textContent = 'Click Me';
    btnClick.onclick = handleClick;
    const btnHover = document.createElement('button');
    btnHover.className = 'btn-demo';
    btnHover.textContent = 'Hover Me';
    btnHover.onmouseover = handleMouseOver;
    btnHover.onmouseout = handleMouseOut;
    const input9 = document.createElement('input');
    input9.type = 'text';
    input9.id = 'keyInput';
    input9.placeholder = 'Type here';
    input9.className = 'demo-input';
    input9.onkeyup = handleKeyUp;
    const result9 = document.createElement('p');
    result9.id = 'eventResult';
    result9.className = 'result-text';
    eventsDemo.appendChild(btnClick);
    eventsDemo.appendChild(btnHover);
    eventsDemo.appendChild(input9);
    eventsDemo.appendChild(result9);
    example9.appendChild(h4_9);
    example9.appendChild(eventsDemo);
    chapter9.appendChild(h3_9);
    chapter9.appendChild(example9);

    chaptersContainer.appendChild(chapter7);
    chaptersContainer.appendChild(chapter8);
    chaptersContainer.appendChild(chapter9);

    container.appendChild(h2);
    container.appendChild(chaptersContainer);
    section.appendChild(container);

    return section;
}

// Create Contact Section
function createContactSection() {
    const section = document.createElement('section');
    section.id = 'contact';
    section.className = 'section';

    const container = document.createElement('div');
    container.className = 'container';

    const h2 = document.createElement('h2');
    h2.textContent = 'Contact Us';

    const form = document.createElement('form');
    form.id = 'contactForm';
    form.className = 'contact-form';

    const fields = [
        { id: 'contactName', label: 'Name:', type: 'text', required: true },
        { id: 'contactEmail', label: 'Email:', type: 'email', required: true },
        { id: 'contactPhone', label: 'Phone:', type: 'tel', required: false },
        { id: 'contactMessage', label: 'Message:', type: 'textarea', required: true }
    ];

    fields.forEach(field => {
        const formGroup = document.createElement('div');
        formGroup.className = 'form-group';

        const label = document.createElement('label');
        label.setAttribute('for', field.id);
        label.textContent = field.label;

        let input;
        if (field.type === 'textarea') {
            input = document.createElement('textarea');
            input.rows = 5;
        } else {
            input = document.createElement('input');
            input.type = field.type;
        }
        input.id = field.id;
        input.name = field.id.replace('contact', '').toLowerCase();
        input.className = 'form-input';
        if (field.required) input.required = true;

        formGroup.appendChild(label);
        formGroup.appendChild(input);
        form.appendChild(formGroup);
    });

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn-submit';
    submitBtn.textContent = 'Submit';
    form.appendChild(submitBtn);

    const result = document.createElement('div');
    result.id = 'contactResult';
    result.className = 'contact-result';

    container.appendChild(h2);
    container.appendChild(form);
    container.appendChild(result);
    section.appendChild(container);

    return section;
}

// Create Info Section
function createInfoSection() {
    const section = document.createElement('section');
    section.id = 'info';
    section.className = 'section';

    const container = document.createElement('div');
    container.className = 'container';

    const h2 = document.createElement('h2');
    h2.textContent = 'Information';

    const infoContent = document.createElement('div');
    infoContent.className = 'info-content';

    const textarea = document.createElement('textarea');
    textarea.id = 'infoTextarea';
    textarea.className = 'info-textarea';
    textarea.placeholder = '';
    textarea.textContent = 'Enter your information here..';

    const saveBtn = document.createElement('button');
    saveBtn.className = 'btn-save';
    saveBtn.textContent = 'Save Information';
    saveBtn.onclick = saveInfo;

    const display = document.createElement('div');
    display.id = 'infoDisplay';
    display.className = 'info-display';

    infoContent.appendChild(textarea);
    infoContent.appendChild(saveBtn);
    infoContent.appendChild(display);

    container.appendChild(h2);
    container.appendChild(infoContent);
    section.appendChild(container);

    return section;
}

// Initialize everything
function init() {
    // Create styles
    createStyles();

    // Create header
    const header = createHeader();
    document.body.appendChild(header);

    // Create sidebar
    const sidebar = createSidebar();
    document.body.appendChild(sidebar);

    // Create main content
    const main = document.createElement('main');
    main.className = 'main-content';

    // Create sections
    main.appendChild(createHomeSection());
    main.appendChild(createAboutSection());
    main.appendChild(createServicesSection());
    main.appendChild(createContactSection());
    main.appendChild(createInfoSection());

    document.body.appendChild(main);

    // Setup navigation
    setupNavigation();

    // Setup image upload
    setupImageUpload();

    // Setup about inputs
    setupAboutInputs();

    // Setup contact form
    setupContactForm();

    // Load saved info
    loadSavedInfo();
}

// Toggle sidebar function
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.toggle('hidden');
        sidebar.classList.toggle('show');
    }
}

// Navigation functionality
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link, .sidebar-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);

            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            this.classList.add('active');

            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }

            document.querySelectorAll(`[href="#${targetId}"]`).forEach(l => {
                l.classList.add('active');
            });

            // Close sidebar on mobile after clicking a link
            if (window.innerWidth <= 768) {
                const sidebar = document.querySelector('.sidebar');
                if (sidebar) {
                    sidebar.classList.add('hidden');
                    sidebar.classList.remove('show');
                }
            }
        });
    });
}

// Image upload functionality
function setupImageUpload() {
    const imageUpload = document.getElementById('imageUpload');
    const profileImage = document.getElementById('profileImage');

    if (imageUpload && profileImage) {
        imageUpload.addEventListener('change', function (e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function (e) {
                    profileImage.src = e.target.result;
                    localStorage.setItem('profileImage', e.target.result);
                };
                reader.readAsDataURL(file);
            }
        });

        const savedImage = localStorage.getItem('profileImage');
        if (savedImage) {
            profileImage.src = savedImage;
        }
    }
}

// Setup about inputs - No longer needed as we're displaying text instead of inputs
function setupAboutInputs() {
    // This function is kept for compatibility but no longer needed
    // The About section now displays information as text instead of input fields
}

// Show save confirmation message
function showSaveMessage(input) {
    // Remove existing message if any
    const existingMsg = input.parentElement.querySelector('.save-msg');
    if (existingMsg) {
        existingMsg.remove();
    }

    // Create save message
    const saveMsg = document.createElement('span');
    saveMsg.className = 'save-msg';
    saveMsg.textContent = '✓ Saved';
    saveMsg.style.cssText = 'color: #28a745; font-size: 0.85rem; margin-left: 0.5rem; font-weight: bold;';
    input.parentElement.appendChild(saveMsg);

    // Remove message after 2 seconds
    setTimeout(() => {
        if (saveMsg.parentElement) {
            saveMsg.remove();
        }
    }, 2000);
}

// Update link display
function updateLinkDisplay(url) {
    const linkDisplay = document.getElementById('linkDisplay');
    if (linkDisplay) {
        if (url && url.trim() !== '') {
            linkDisplay.href = url;
            linkDisplay.textContent = url;
            linkDisplay.style.display = 'inline-block';
        } else {
            linkDisplay.style.display = 'none';
        }
    }
}

// Chapter 7 - Counter functions
let counter7Value = 0;

function incrementCounter7() {
    counter7Value++;
    const counter = document.getElementById('counter7');
    if (counter) counter.textContent = counter7Value;
}

function decrementCounter7() {
    counter7Value--;
    const counter = document.getElementById('counter7');
    if (counter) counter.textContent = counter7Value;
}

function resetCounter7() {
    counter7Value = 0;
    const counter = document.getElementById('counter7');
    if (counter) counter.textContent = counter7Value;
}

// Chapter 8 - Form validation
function validateInput() {
    const input = document.getElementById('demoInput');
    const result = document.getElementById('validationResult');
    if (input && result) {
        const value = input.value.trim();
        if (value === '') {
            result.textContent = '❌ Input is empty!';
            result.style.color = '#dc3545';
        } else if (value.length < 3) {
            result.textContent = '❌ Input must be at least 3 characters!';
            result.style.color = '#dc3545';
        } else {
            result.textContent = 'Input is valid!';
            result.style.color = '#28a745';
        }
    }
}

// Chapter 9 - Event handling
function handleClick() {
    const result = document.getElementById('eventResult');
    if (result) {
        result.textContent = ' Click event triggered!';
        result.style.color = '#28a745';
    }
}

function handleMouseOver() {
    const result = document.getElementById('eventResult');
    if (result) {
        result.textContent = '🖱️ Mouse over event triggered!';
        result.style.color = '#667eea';
    }
}

function handleMouseOut() {
    const result = document.getElementById('eventResult');
    if (result) {
        result.textContent = '🖱️ Mouse out event triggered!';
        result.style.color = '#ffc107';
    }
}

function handleKeyUp() {
    const input = document.getElementById('keyInput');
    const result = document.getElementById('eventResult');
    if (input && result) {
        result.textContent = `⌨️ Key up event! You typed: "${input.value}"`;
        result.style.color = '#17a2b8';
    }
}

// Save info function
function saveInfo() {
    const textarea = document.getElementById('infoTextarea');
    const display = document.getElementById('infoDisplay');
    if (textarea && display) {
        const content = textarea.value;
        localStorage.setItem('infoContent', content);
        display.textContent = content;

        const successMsg = document.createElement('div');
        successMsg.textContent = 'Information saved successfully!';
        successMsg.style.cssText = 'color: #28a745; margin-top: 1rem; padding: 0.5rem; background: #d4edda; border-radius: 5px;';

        const infoContent = document.querySelector('.info-content');
        if (infoContent) {
            const existingMsg = infoContent.querySelector('.success-msg');
            if (existingMsg) {
                existingMsg.remove();
            }
            successMsg.className = 'success-msg';
            infoContent.appendChild(successMsg);

            setTimeout(() => {
                successMsg.remove();
            }, 3000);
        }
    }
}

// Setup contact form
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            handleContactSubmit();
        });
    }
}

// Handle contact form submission
function handleContactSubmit() {
    const form = document.getElementById('contactForm');
    const result = document.getElementById('contactResult');

    if (form && result) {
        const formData = {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            phone: document.getElementById('contactPhone').value,
            message: document.getElementById('contactMessage').value
        };

        result.innerHTML = `
            <h3> Form Submitted Successfully!</h3>
            <p><strong>Name:</strong> ${formData.name}</p>
            <p><strong>Email:</strong> ${formData.email}</p>
            <p><strong>Phone:</strong> ${formData.phone || 'Not provided'}</p>
            <p><strong>Message:</strong> ${formData.message}</p>
        `;
        result.classList.add('show');

        const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
        contacts.push({
            ...formData,
            date: new Date().toISOString()
        });
        localStorage.setItem('contacts', JSON.stringify(contacts));

        form.reset();
        result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Load saved info
function loadSavedInfo() {
    const savedInfo = localStorage.getItem('infoContent');
    if (savedInfo) {
        const textarea = document.getElementById('infoTextarea');
        const display = document.getElementById('infoDisplay');
        if (textarea) textarea.value = savedInfo;
        if (display) display.textContent = savedInfo;
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
