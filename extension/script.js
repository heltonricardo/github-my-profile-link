const MY_PROFILE_LINK_ID = 'github-my-profile-link';
const FALLBACK_IMAGE = 'assets/img/my-profile.svg';
const LOGO_SELECTORS = [
    "header.GlobalNav a[href='/']",
    "header[role='banner'] a[href='/']",
    "header a[href='/']",
    "header a[href='https://github.com/']",
    "header a[href='https://github.com']",
    "a[href='https://github.com/']",
];

function findLogo() {
    for (const selector of LOGO_SELECTORS) {
        const element = document.querySelector(selector);
        if (element) return element;
    }
    return null;
}

function getAvatarUrl(userLogin) {
    const native = document.querySelector(`button[data-login='${userLogin}'] img`)?.src;
    if (native) return native;
    const id = document.querySelector("meta[name='octolytics-actor-id']")?.content;
    if (id) return `https://avatars.githubusercontent.com/u/${id}?v=4&size=64`;
    return `/${userLogin}.png?size=64`;
}

function createImage(src) {
    const image = document.createElement('img');
    image.width = 32;
    image.height = 32;
    image.alt = '';
    image.style.visibility = 'hidden';
    image.classList.add('avatar', 'circle');
    image.addEventListener('load', () => {
        image.alt = 'My Profile';
        image.style.visibility = 'visible';
    });
    image.addEventListener(
        'error',
        () => {
            image.src = browser.runtime.getURL(FALLBACK_IMAGE);
        },
        { once: true },
    );
    image.decoding = 'sync';
    image.src = src;
    return image;
}

function createAnchor(path, logo) {
    const anchor = document.createElement('a');
    anchor.id = MY_PROFILE_LINK_ID;
    anchor.href = path;
    anchor.setAttribute('aria-label', 'Your Profile');
    anchor.className = logo.className;
    return anchor;
}

function addMyProfileLink() {
    const userLogin = document.querySelector("meta[name='user-login']")?.content;
    if (!userLogin) return;

    const logo = findLogo();
    if (!logo?.parentNode) return;

    const path = `/${userLogin}`;
    const existing = document.getElementById(MY_PROFILE_LINK_ID);
    if (
        existing &&
        existing.getAttribute('href') === path &&
        existing.nextElementSibling === logo
    ) {
        return;
    }
    existing?.remove();

    const anchor = createAnchor(path, logo);
    anchor.appendChild(createImage(getAvatarUrl(userLogin)));
    logo.parentNode.insertBefore(anchor, logo);
}

let scheduled = false;
function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
        scheduled = false;
        addMyProfileLink();
    });
}

new MutationObserver(schedule).observe(document, { childList: true, subtree: true });
document.addEventListener('turbo:render', schedule);
document.addEventListener('turbo:load', schedule);
document.addEventListener('pjax:end', schedule);
schedule();
