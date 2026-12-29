document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. LIVE DATE & GREETING SETUP ---
    const greetingText = document.getElementById('dynamic-greeting');
    const dateDisplay = document.getElementById('live-date');
    const currentHour = new Date().getHours();
    
    if (currentHour < 12) greetingText.innerText = "Good Morning";
    else if (currentHour < 18) greetingText.innerText = "Good Afternoon";
    else greetingText.innerText = "Good Evening";

    const formatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    if (dateDisplay) {
        dateDisplay.innerText = new Date().toLocaleDateString('en-US', formatOptions);
    }

    // --- 2. SIDEBAR ROUTER ENGINE ---
    const navigationLinks = document.querySelectorAll(".nav-item");
    navigationLinks.forEach(link => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            const targetedPageId = link.getAttribute("data-page");
            switchView(targetedPageId);
        });
    });

    // --- 3. PERSISTENT CORE DATABASE ROUTINES ---
    // Extract cached records from memory blocks or instantiate clean fallback slots
    let corporateRequests = JSON.parse(localStorage.getItem("db_requests")) || [];
    let corporateReports = JSON.parse(localStorage.getItem("db_reports")) || [];

    // Form DOM Elements Hooks
    const requestForm = document.getElementById("request-form");
    const reportForm = document.getElementById("report-form");

    // Initialization Render Loops
    renderRequests();
    renderReports();
    updateDashboardCounters();

    // --- 4. REQUEST FORM EVENT LISTENER ---
    if (requestForm) {
        requestForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const reqType = document.getElementById("req-type").value;
            const reqDesc = document.getElementById("req-desc").value;

            const newTicket = {
                id: Date.now(),
                type: reqType,
                description: reqDesc,
                timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
            };

            corporateRequests.unshift(newTicket); // Add to the beginning of the array
            localStorage.setItem("db_requests", JSON.stringify(corporateRequests));
            
            // Clean interface UI and refresh active layout frames
            requestForm.reset();
            renderRequests();
            updateDashboardCounters();
        });
    }

    // --- 5. REPORT FORM EVENT LISTENER ---
    if (reportForm) {
        reportForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const repDate = document.getElementById("rep-date").value;
            const repHours = document.getElementById("rep-hours").value;
            const repText = document.getElementById("rep-text").value;

            const newLog = {
                id: Date.now(),
                date: repDate,
                hours: repHours,
                summary: repText
            };

            corporateReports.unshift(newLog);
            localStorage.setItem("db_reports", JSON.stringify(corporateReports));

            reportForm.reset();
            renderReports();
            updateDashboardCounters();
        });
    }

    // --- 6. DATA RENDERING LAYERING ENGINES ---
    function renderRequests() {
        const container = document.getElementById("requests-log-container");
        if (!container) return;

        if (corporateRequests.length === 0) {
            container.innerHTML = `<p class="empty-state">No active requests logged during this session.</p>`;
            return;
        }

        container.innerHTML = corporateRequests.map(ticket => `
            <div class="history-card">
                <h5>${ticket.type} <span style="float:right; font-size:10px; color:#94a3b8;">${ticket.timestamp}</span></h5>
                <p>${ticket.description}</p>
            </div>
        `).join('');
    }

    function renderReports() {
        const tableBody = document.getElementById("report-table-body");
        if (!tableBody) return;

        if (corporateReports.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="4" class="empty-state" style="text-align:center;">No official performance records committed yet.</td></tr>`;
            return;
        }

        tableBody.innerHTML = corporateReports.map(log => `
            <tr>
                <td><strong>${log.date}</strong></td>
                <td>${log.hours} Hours</td>
                <td>${log.summary}</td>
                <td><span class="status-pill verified"><i class="fa-solid fa-circle-check"></i> Verified</span></td>
            </tr>
        `).join('');
    }

    // --- 7. DYNAMIC LIVE WELCOME STATS DRIVER ---
    function updateDashboardCounters() {
        // Targets on the Welcome page view markup panel boards
        const pendingCounterText = document.querySelector(".card-blue .metric-number");
        const reportsCounterText = document.querySelector(".card-green .metric-number");

        if (pendingCounterText) {
            pendingCounterText.innerText = corporateRequests.length;
        }
        if (reportsCounterText) {
            reportsCounterText.innerText = corporateReports.length;
        }
    }
});

// --- GLOBAL SITE PANELS MATRIX INTERPRETER ---
function switchView(pageId) {
    const panels = document.querySelectorAll(".view-panel");
    const navItems = document.querySelectorAll(".nav-item");
    
    const targetPanel = document.getElementById(pageId);
    if (!targetPanel) return;

    navItems.forEach(nav => nav.classList.remove("active"));
    
    const associatedNavLink = document.querySelector(`.nav-item[data-page="${pageId}"]`);
    if (associatedNavLink) {
        associatedNavLink.classList.add("active");
    }

    panels.forEach(panel => {
        panel.classList.remove("active-view", "fade-in-up");
    });

    targetPanel.classList.add("active-view");
}