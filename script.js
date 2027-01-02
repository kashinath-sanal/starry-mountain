const pageLinks = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page");

function showPage(pageId, updateAddress = true) {
    const targetPage = document.getElementById(pageId);

    // Do not hide the website if an invalid page name is supplied.
    if (!targetPage || !targetPage.classList.contains("page")) return;

    pages.forEach((page) => page.classList.remove("active"));
    targetPage.classList.add("active");

    pageLinks.forEach((link) => {
        const isActive = link.dataset.page === pageId;
        link.classList.toggle("active", isActive);

        if (link.closest(".nav-links")) {
            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        }
    });

    if (updateAddress) {
        const nextAddress = pageId === "home"
            ? window.location.pathname + window.location.search
            : `#${pageId}`;

        window.history.pushState({ pageId }, "", nextAddress);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

pageLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        showPage(link.dataset.page);
    });
});

// Support browser back/forward and direct links such as /#about.
function pageFromAddress() {
    const pageId = window.location.hash.slice(1) || "home";
    showPage(pageId, false);
}

window.addEventListener("popstate", pageFromAddress);
window.addEventListener("hashchange", pageFromAddress);
pageFromAddress();
