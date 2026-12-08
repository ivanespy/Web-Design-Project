/* ---------- 1. Mobile menu toggle (ARIA pattern) ---------- */
const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

// open = true shows the menu, open = false hides it
function setMenu(open) {
    menuButton.setAttribute('aria-expanded', open);  // tells screen readers
    mainNav.classList.toggle('open', open);          // adds or removes the class
}

if (menuButton && mainNav) {
    menuButton.addEventListener('click', () => {
        const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
        setMenu(!isOpen);
    });

    // the Escape key closes the menu and puts the focus back on the button
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mainNav.classList.contains('open')) {
            setMenu(false);
            menuButton.focus();
        }
    });
}


/* ---------- 2. Local navigation ("On this page") ---------- */
const localDetails = document.querySelector('.local-nav details');

if (localDetails) {
    // window.innerWidth = width of the browser window in px (BOM).
    // 768 px is the same breakpoint as the media query in common.css.
    let wasWide = window.innerWidth >= 768;

    // when the page loads: wide screen = box open, phone = box closed
    localDetails.open = wasWide;

    // when the window is resized across 768 px, open or close the box
    window.addEventListener('resize', () => {
        const isWide = window.innerWidth >= 768;
        if (isWide !== wasWide) {
            localDetails.open = isWide;
            wasWide = isWide;
        }
    });

    localDetails.addEventListener('click', (event) => {
        const isWide = window.innerWidth >= 768;

        // wide screen: clicking "summary" must not close the box
        if (event.target.tagName === 'SUMMARY' && isWide) {
            event.preventDefault();
        }

        // phone: close the box after jumping to a section
        if (event.target.tagName === 'A' && !isWide) {
            localDetails.open = false;
        }
    });
}


/* ---------- 3. Events filter ---------- */
const eventList = document.querySelector('[data-filterable]');

if (eventList) {
    const events = eventList.querySelectorAll('.event');

    // collect the categories used on the page (data-category)
    const categories = ['All'];
    for (const item of events) {
        const category = item.getAttribute('data-category');
        if (!categories.includes(category)) {
            categories.push(category);
        }
    }

    // the box that holds the buttons
    const filter = document.createElement('div');
    filter.className = 'filter';
    filter.setAttribute('role', 'group');
    filter.setAttribute('aria-label', 'Filter events by category');

    // one button per category
    for (const category of categories) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = category;
        button.setAttribute('aria-pressed', category === 'All');

        button.addEventListener('click', () => {
            // mark only the clicked button as pressed
            for (const other of filter.querySelectorAll('button')) {
                other.setAttribute('aria-pressed', other === button);
            }

            // show the matching events, hide the others
            for (const item of events) {
                const matches = category === 'All' ||
                    item.getAttribute('data-category') === category;
                item.hidden = !matches;
            }

            // hide a whole section (e.g. "City news") if none of its events is shown
            for (const section of eventList.querySelectorAll('section')) {
                section.hidden = !section.querySelector('.event:not([hidden])');
            }
        });

        filter.appendChild(button);
    }

    // put the buttons above the first section
    eventList.prepend(filter);
}


/* ---------- 4. Contact form ---------- */
const form = document.querySelector('.contact-form');

if (form) {
    const formStatus = form.querySelector('.form-status');

    form.addEventListener('submit', (event) => {
        event.preventDefault();                      // do not send the form
        const name = form.querySelector('#name').value.trim();
        formStatus.textContent = 'Thank you' + (name ? ', ' + name : '') +
            '! This is a student project, so your message was not sent anywhere.';
        form.reset();                                // empty the fields
    });
}
