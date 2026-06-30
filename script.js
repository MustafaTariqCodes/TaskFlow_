let DB = []
let pDB = []
let pg = document.querySelectorAll(".page")
let sbr = document.querySelectorAll(".sidebar-link")
let otask = document.getElementById("openNewTaskModal")
let ntask = document.getElementById("newTaskModal")
let ctask = document.getElementById("closeTaskModal")
let canctask = document.getElementById("cancelTaskModal")
let frm = document.getElementById("newTaskForm")
let frmTitle = document.getElementById("taskTitle")
let frmDesc = document.getElementById("taskDescription")
let frmProj = document.getElementById("taskProject")
let frmStat = document.getElementById("taskStatus")
let frmPrior = document.getElementById("taskPriority")
let frmDue = document.getElementById("taskDue")
let frmAssign = document.getElementById("taskAssignee")
let frmLab = document.getElementById("taskLabel")
let addTab = document.getElementById("taskTableBody")
let srch = document.getElementById("globalSearch")
let fltr = document.querySelector(".filter-bar")
let fltr2 = fltr.querySelectorAll("button")
let len = fltr2.length
let statuses = document.getElementsByClassName("status-badge")
let bdg = document.querySelector(".badge")
let newtask2 = document.getElementById("openNewTaskModal2")
let d1 = document.querySelector("#totalTasks")
let d2 = document.querySelector("#completedTasks")
let d3 = document.querySelector("#taskProgress")
let n1Project = document.getElementById("openNewProjectModal")
let n2Project = document.getElementById("openNewProjectModal2")
let n3Project = document.getElementById("addProjectCard")
let pModal = document.getElementById("newProjectModal")
let cProject = document.getElementById("closeProjectModal")
let cancProject = document.getElementById("cancelProjectModal")
let btnSubmit = document.getElementById("projectSubmit")
let pName = document.getElementById("projectName")
let pDesc = document.getElementById("projectDescription")
let pClr = document.getElementById("projectColor")
let pDL = document.getElementById("projectDeadline")
let pIcon = document.getElementById("projectIcon")
let pForm = document.getElementById("newProjectForm")
let grid = document.querySelector(".projects-grid")
let act = document.getElementById("actv")
let cmp = document.getElementById("cmpltd")
let allFltr = document.getElementById("alll")

// ── New refs: calendar, sidebar projects, logout, settings/support ──
let calMonthEl = document.getElementById("calendarMonth")
let calGridEl = document.getElementById("calendarGrid")
let prevMonthBtn = document.getElementById("prevMonth")
let nextMonthBtn = document.getElementById("nextMonth")
let todayBtn = document.getElementById("todayBtn")
let sidebarProjects = document.getElementById("sidebarProjects")
let logoutBtn = document.getElementById("logoutBtn")
let settingsSaveBtn = document.getElementById("settingsSaveBtn")
let settingsClearDataBtn = document.getElementById("settingsClearDataBtn")
let supportSendBtn = document.getElementById("supportSendBtn")
let hamburgerBtn = document.getElementById("hamburgerBtn")
let sidebarEl = document.getElementById("sidebar")
let sidebarOverlay = document.getElementById("sidebarOverlay")

let calCurrent = new Date();



sbr.forEach(element => {
    element.addEventListener("click", sbrFun)
});
function sbrFun(e) {
    e.preventDefault();
    sbr.forEach(el1 => {
        el1.classList.remove("active")
    });
    e.target.classList.add("active")
    pg.forEach(el2 => {
        el2.style.display = "none";
    });
    let c = e.currentTarget.dataset.page
    let extract = document.getElementById(`page-${c}`);
    console.log(extract)
    extract.style.display = "";
}
otask.addEventListener("click", openF)
ctask.addEventListener("click", closeF)
canctask.addEventListener("click", closeF)
function openF() {
    ntask.classList.add("open")
}
function closeF() {
    ntask.classList.remove("open")
}
frm.addEventListener("submit", fsubmit)
function buildTaskRow(obj, index) {
    let tr = document.createElement("tr");
    tr.dataset.index = index;
    let statusClass = obj.Status == "Done" ? "status-done" : obj.Status == "In Progress" ? "status-progress" : obj.Status == "In Review" ? "status-review" : "status-todo";
    let priorClass = obj.Priority == "High" ? "priority-high" : obj.Priority == "Low" ? "priority-low" : "priority-medium";
    let checked = obj.Status == "Done" ? "checked" : "";

    tr.innerHTML = `
    <td>
    <div class="task-title-cell">
    <input type="checkbox" ${checked}>
    <span class="task-name">${obj.Title}</span>
    </div>
    </td>
    
    <td>
    <span class="status-badge ${statusClass}">${obj.Status}</span>
    </td>
    
    <td>
    <span class="task-priority ${priorClass}">
    <i class="fa-solid fa-flag"></i>
    ${obj.Priority}
        </span>
        </td>
        
        <td>
        <div class="assignee-cell">
        <div class="assignee-avatar" style="background:#6366f1;">JD</div>
        <span>${obj.Assign}</span>
        </div>
        </td>
        
        <td class="due-date">
    ${obj.Due_Date}
    </td>

    <td>
        <span style="font-size:.75rem;color:var(--clr-text-muted);">
        ${obj.Project}
        </span>
    </td>
    
    <td>
    <div class="actions-cell">
    <button class="edit-btn" data-tooltip="Edit">
    <i class="fa-solid fa-pen"></i>
    </button>
    
    <button class="delete-btn" data-tooltip="Delete">
    <i class="fa-solid fa-trash"></i>
    </button>
    </div>
    </td>
    `;
    return tr;
}
function fsubmit(e) {
    e.preventDefault();

    let obj = {
        Title: frmTitle.value,
        Description: frmDesc.value,
        Project: frmProj.value,
        Status: frmStat.value,
        Priority: frmPrior.value,
        Due_Date: frmDue.value,
        Assign: frmAssign.value,
        Label: frmLab.value
    };

    DB.push(obj);
    let tr = buildTaskRow(obj, DB.length - 1);

    addTab.append(tr);
    closeF()
    frm.reset();
    rows = addTab.querySelectorAll("tr");
    updateCount()
    updateCountD()
    updateProjectProgress(obj.Project);
    saveData();
    renderCalendar();
}
addTab.addEventListener("click", function (e) {

    let btn = e.target.closest(".delete-btn");

    if (!btn) return;

    let row = btn.closest("tr");

    let index = Number(row.dataset.index);
    let projectName = DB[index].Project;

    let ans = confirm("Are you sure you want to delete this task?");

    if (!ans) return;

    DB.splice(index, 1);
    row.remove();

    // Update all row indexes
    let rows = addTab.querySelectorAll("tr");
    rows.forEach((r, i) => {
        r.dataset.index = i;
    });

    updateCount();
    updateCountD();
    updateComp();
    updateDashboardProgress();
    updateProjectProgress(projectName);
    rows = addTab.querySelectorAll("tr");
    saveData();
    renderCalendar();
});
addTab.addEventListener("click", editTask);

function editTask(e) {

    console.log("clicked");

    console.log(e.target);

    let btn = e.target.closest(".edit-btn");

    console.log(btn);

    if (!btn) return;

    let row = btn.closest("tr");

    console.log(row);
}
srch.addEventListener("input", sch)
let rows = addTab.querySelectorAll("tr")
function sch(e) {
    // console.log(e.target.value)

    let typed = e.target.value.toLocaleLowerCase()
    rows.forEach(e => {
        let cntnt = e.textContent.toLocaleLowerCase()
        if (cntnt.includes(typed)) {
            e.style.display = ""
        }
        else {
            e.style.display = "none"

        }
    });
}
for (let i = 0; i < len; i++) {
    fltr2[i].addEventListener("click", filtering)
}
function filtering(e) {
    let rows = addTab.querySelectorAll("tr")
    fltr2.forEach(element => {
        element.classList.remove("active")
    });
    e.target.classList.add("active")
    let trgt = e.target.textContent.trim();
    rows.forEach(x => {
        let status = x.querySelector(".status-badge").textContent.trim();
        let status2 = x.querySelector(".task-priority").textContent.trim();
        if (trgt == "All") {
            x.style.display = "";
        }
        else if (trgt == "High Priority") {
            if (status2 == "High") {
                x.style.display = "";
            }
            else {
                x.style.display = "none";
            }
        }
        else if (trgt == status) {
            x.style.display = ""
        }
        else {
            x.style.display = "none"
        }
    });
}
function updateCount() {
    let rows = addTab.querySelectorAll("tr")
    let count = rows.length
    bdg.textContent = count;
}
newtask2.addEventListener("click", openF)
function updateCountD() {
    let rows = addTab.querySelectorAll("tr")
    let count = rows.length
    d1.textContent = count;
}
function updateComp() {
    let count2 = 0
    let rows = addTab.querySelectorAll("tr")
    rows.forEach(element => {
        let y = element.querySelector(".status-badge").textContent.trim()
        if (y == "Done") {
            count2++;
        }
    });
    d2.textContent = count2
}
function updateDashboardProgress() {
    let count3 = 0
    let rows = addTab.querySelectorAll("tr")
    rows.forEach(element => {
        let y = element.querySelector(".status-badge").textContent.trim()
        if (y == "In Progress") {
            count3++;
        }
    });
    d3.textContent = count3
}
addTab.addEventListener("change", statChange)
function statChange(e) {
    let t = e.target.type;

    if (t == "checkbox") {

        let row = e.target.closest("tr");
        let st = row.querySelector(".status-badge");

        let index = row.dataset.index;

        if (e.target.checked) {

            e.target.dataset.prev = st.textContent;

            st.textContent = "Done";
            st.classList.add("status-done");

            DB[index].Status = "Done";
            updateProjectProgress(DB[index].Project);

        } else {

            st.textContent = e.target.dataset.prev;
            st.classList.remove("status-done");

            DB[index].Status = e.target.dataset.prev;
            updateProjectProgress(DB[index].Project);
        }
        updateComp();
        updateDashboardProgress();
        saveData();
        renderCalendar();
    }
}
n2Project.addEventListener("click", openP)
function openP() {
    pModal.classList.add("open")
}
cProject.addEventListener("click", closeProj)
function closeProj() {
    pModal.classList.remove("open")
}
cancProject.addEventListener("click", cancelProj)
function cancelProj() {
    pModal.classList.remove("open")
}
pForm.addEventListener("submit", pSubmit)
function buildProjectCard(obj2, percentage) {
    let div = document.createElement("div");
    div.dataset.project_name = obj2.Project_Name
    div.classList.add("project-card");

    div.innerHTML = `
        <div class="project-card-header">
            <div class="project-icon" style="background:#e0e7ff;color:${obj2.Project_Colour || '#4f46e5'};">
                <i class="${obj2.Project_Icon || 'fa-solid fa-globe'}"></i>
            </div>

            <div>
                <h3>${obj2.Project_Name}</h3>
                <p>${obj2.Project_Description}</p>
            </div>
        </div>

        <div class="progress-bar-wrapper">
            <div class="progress-bar-top">
                <span>Progress</span>
                <span class="percentages">${Math.round(percentage)}%</span>
            </div>

            <div class="progress-bar">
                <div class="progress-bar-fill"
                    style="width:${percentage}%;background:linear-gradient(90deg,#6366f1,${obj2.Project_Colour || '#4f46e5'});">
                </div>
            </div>
        </div>

        <div class="project-card-footer">
            <div class="team">
                <div class="mini-avatar" style="background:#6366f1;">JD</div>
                <div class="mini-avatar" style="background:#f59e0b;">SK</div>
                <div class="mini-avatar" style="background:#22c55e;">ML</div>
            </div>

            <div class="due">
                <i class="fa-regular fa-calendar"></i>
                ${obj2.Project_Deadline}
            </div>
        </div>
    `;
    return div;
}
function pSubmit(e) {
    e.preventDefault();

    let obj2 = {
        Project_Name: pName.value,
        Project_Description: pDesc.value,
        Project_Colour: pClr.value,
        Project_Deadline: pDL.value,
        Project_Icon: pIcon.value
    };
    let percentage = calProg(obj2.Project_Name)
    pDB.push(obj2);

    let div = buildProjectCard(obj2, percentage);

    grid.insertBefore(div, n3Project);

    addProjectToTaskDropdown(obj2.Project_Name);
    renderSidebarProjects();
    closeProj();
    pForm.reset();
    saveData();
}
function addProjectToTaskDropdown(name) {
    if (!frmProj) return;
    let exists = Array.from(frmProj.options).some(o => o.value === name);
    if (!exists) {
        let opt = document.createElement("option");
        opt.value = name;
        opt.textContent = name;
        frmProj.appendChild(opt);
    }
}
n3Project.addEventListener("click", openP)
n1Project.addEventListener("click", openP)
function calProg(name) {
    let total = 0;
    let completed = 0;
    DB.forEach(element => {
        if (element.Project == name) {
            total++;
            if (element.Status == "Done") {
                completed++;
            }
        }
    });

    if (total == 0) {
        return 0;
    }

    return (completed / total) * 100;
}
function updateProjectProgress(name) {
    let per = calProg(name)
    let pcard = document.querySelector(`.project-card[data-project_name="${name}"]`)
    let ptg = pcard.querySelector(".percentages")
    let ptbar = pcard.querySelector(".progress-bar-fill")
    ptg.textContent = `${Math.round(per)}%`
    ptbar.style.width = `${per}%`
}

act.addEventListener("click", showActive)
function showActive(e) {
    act.classList.add("active")
    cmp.classList.remove("active")
    let pfilter = grid.querySelectorAll(".project-card")
    pfilter.forEach(element => {
        let nm = element.dataset.project_name
        let p3 = calProg(nm)
        if (p3 >= 0 && p3 < 100) {
            element.style.display = ""
        }
        else {
            element.style.display = "none"
        }
    });
}
cmp.addEventListener("click", showCompleted)
function showCompleted(e) {
    cmp.classList.add("active")
    act.classList.remove("active")
    let pfilter = grid.querySelectorAll(".project-card")
    pfilter.forEach(element => {
        let nme = element.dataset.project_name
        let p4 = calProg(nme)
        if (p4 == 100) {
            element.style.display = ""
        }
        else {
            element.style.display = "none"
        }
    });
}
allFltr.addEventListener("click", showAll)
function showAll(e) {
    allFltr.classList.add("active")
    allFltr.classList.remove("active")
    let pfilter = grid.querySelectorAll(".project-card")
    pfilter.forEach(element => {
        element.style.display = ""
    });
}
console.log(fltr2)

/* ════════════════════════════════════════════════════════
   SIDEBAR: dynamic project list
   ════════════════════════════════════════════════════════ */
function renderSidebarProjects() {
    sidebarProjects.innerHTML = "";
    if (pDB.length === 0) {
        let empty = document.createElement("p");
        empty.style.cssText = "padding:8px 16px;font-size:.75rem;color:var(--clr-text-muted);";
        empty.textContent = "No projects yet";
        sidebarProjects.appendChild(empty);
        return;
    }
    pDB.forEach(p => {
        let a = document.createElement("a");
        a.href = "#";
        a.className = "sidebar-project";
        a.dataset.project_name = p.Project_Name;
        a.innerHTML = `<span class="project-dot" style="background:${p.Project_Colour || '#6366f1'}"></span> ${p.Project_Name}`;
        a.addEventListener("click", function (e) {
            e.preventDefault();
            // Navigate to Projects page and highlight this project
            sbr.forEach(el1 => el1.classList.remove("active"));
            let projLink = document.querySelector('.sidebar-link[data-page="projects"]');
            if (projLink) projLink.classList.add("active");
            pg.forEach(el2 => { el2.style.display = "none"; });
            document.getElementById("page-projects").style.display = "";
            let card = grid.querySelector(`.project-card[data-project_name="${p.Project_Name}"]`);
            if (card) {
                card.scrollIntoView({ behavior: "smooth", block: "center" });
                card.style.outline = "2px solid #6366f1";
                setTimeout(() => { card.style.outline = ""; }, 1200);
            }
        });
        sidebarProjects.appendChild(a);
    });
}

/* ════════════════════════════════════════════════════════
   CALENDAR
   ════════════════════════════════════════════════════════ */
function renderCalendar() {
    if (!calGridEl) return;

    let year = calCurrent.getFullYear();
    let month = calCurrent.getMonth();
    let monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    calMonthEl.textContent = `${monthNames[month]} ${year}`;

    // Clear all but the day-name headers
    let dayNames = calGridEl.querySelectorAll(".calendar-day-name");
    calGridEl.innerHTML = "";
    dayNames.forEach(d => calGridEl.appendChild(d));

    let firstDay = new Date(year, month, 1);
    let startWeekday = firstDay.getDay();
    let daysInMonth = new Date(year, month + 1, 0).getDate();
    let daysInPrevMonth = new Date(year, month, 0).getDate();

    let todayObj = new Date();
    let isCurrentMonth = todayObj.getFullYear() === year && todayObj.getMonth() === month;

    // Build a map of due-date -> tasks
    let dueMap = {};
    DB.forEach(t => {
        if (t.Due_Date) {
            if (!dueMap[t.Due_Date]) dueMap[t.Due_Date] = [];
            dueMap[t.Due_Date].push(t);
        }
    });

    let totalCells = Math.ceil((startWeekday + daysInMonth) / 7) * 7;

    for (let i = 0; i < totalCells; i++) {
        let cell = document.createElement("div");
        cell.classList.add("calendar-day");

        let dayNum, cellMonth = month, cellYear = year;
        if (i < startWeekday) {
            dayNum = daysInPrevMonth - startWeekday + 1 + i;
            cellMonth = month - 1;
            cell.classList.add("other-month");
        } else if (i >= startWeekday + daysInMonth) {
            dayNum = i - (startWeekday + daysInMonth) + 1;
            cellMonth = month + 1;
            cell.classList.add("other-month");
        } else {
            dayNum = i - startWeekday + 1;
        }

        if (cellMonth < 0) { cellMonth = 11; cellYear--; }
        if (cellMonth > 11) { cellMonth = 0; cellYear++; }

        if (isCurrentMonth && !cell.classList.contains("other-month") && dayNum === todayObj.getDate()) {
            cell.classList.add("today");
        }

        let numDiv = document.createElement("div");
        numDiv.classList.add("day-number");
        numDiv.textContent = dayNum;
        cell.appendChild(numDiv);

        let isoDate = `${cellYear}-${String(cellMonth + 1).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
        if (dueMap[isoDate]) {
            dueMap[isoDate].forEach(t => {
                let ev = document.createElement("div");
                ev.classList.add("calendar-event");
                let bg = t.Status === "Done" ? "#dcfce7" : t.Priority === "High" ? "#fee2e2" : "#e0e7ff";
                let col = t.Status === "Done" ? "#16a34a" : t.Priority === "High" ? "#ef4444" : "#4f46e5";
                ev.style.background = bg;
                ev.style.color = col;
                ev.textContent = t.Title;
                ev.title = `${t.Title} — ${t.Status}`;
                cell.appendChild(ev);
            });
        }

        calGridEl.appendChild(cell);
    }
}

if (prevMonthBtn) prevMonthBtn.addEventListener("click", () => {
    calCurrent.setMonth(calCurrent.getMonth() - 1);
    renderCalendar();
});
if (nextMonthBtn) nextMonthBtn.addEventListener("click", () => {
    calCurrent.setMonth(calCurrent.getMonth() + 1);
    renderCalendar();
});
if (todayBtn) todayBtn.addEventListener("click", () => {
    calCurrent = new Date();
    renderCalendar();
});

/* ════════════════════════════════════════════════════════
   PERSISTENCE (localStorage) — tasks & projects survive refresh
   ════════════════════════════════════════════════════════ */
const STORAGE_KEY = "taskflow_data_v1";

function saveData() {
    try {
        let data = { DB: DB, pDB: pDB };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
        console.error("Could not save data:", err);
    }
}

function loadData() {
    try {
        let raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        let data = JSON.parse(raw);
        DB = data.DB || [];
        pDB = data.pDB || [];

        // Rebuild task table
        addTab.innerHTML = "";
        DB.forEach((obj, i) => {
            let tr = buildTaskRow(obj, i);
            addTab.append(tr);
        });
        rows = addTab.querySelectorAll("tr");

        // Rebuild project cards
        grid.querySelectorAll(".project-card:not(#addProjectCard)").forEach(c => c.remove());
        pDB.forEach(obj2 => {
            let percentage = calProg(obj2.Project_Name);
            let div = buildProjectCard(obj2, percentage);
            grid.insertBefore(div, n3Project);
            addProjectToTaskDropdown(obj2.Project_Name);
        });

        renderSidebarProjects();
        updateCount();
        updateCountD();
        updateComp();
        updateDashboardProgress();
        renderCalendar();
    } catch (err) {
        console.error("Could not load data:", err);
    }
}

/* ════════════════════════════════════════════════════════
   LOGOUT
   ════════════════════════════════════════════════════════ */
if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        let ans = confirm("Are you sure you want to log out?");
        if (!ans) return;
        // In a real app this would clear session/auth tokens and redirect.
        // Saved tasks/projects remain in localStorage so they're there on next login.
        alert("You have been logged out.");
    });
}

/* ════════════════════════════════════════════════════════
   SETTINGS PAGE
   ════════════════════════════════════════════════════════ */
if (settingsSaveBtn) {
    settingsSaveBtn.addEventListener("click", function () {
        let name = document.getElementById("settingsName").value;
        let role = document.getElementById("settingsRole").value;
        let nameEl = document.querySelector(".sidebar-user-name");
        let roleEl = document.querySelector(".sidebar-user-role");
        if (nameEl) nameEl.textContent = name;
        if (roleEl) roleEl.textContent = role;
        try {
            localStorage.setItem("taskflow_settings_v1", JSON.stringify({ name, role }));
        } catch (err) { console.error(err); }
        alert("Settings saved.");
    });
}
if (settingsClearDataBtn) {
    settingsClearDataBtn.addEventListener("click", function () {
        let ans = confirm("This will permanently delete all saved tasks and projects. Continue?");
        if (!ans) return;
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
    });
}
(function loadSettings() {
    try {
        let raw = localStorage.getItem("taskflow_settings_v1");
        if (!raw) return;
        let s = JSON.parse(raw);
        let nameEl = document.querySelector(".sidebar-user-name");
        let roleEl = document.querySelector(".sidebar-user-role");
        if (nameEl && s.name) nameEl.textContent = s.name;
        if (roleEl && s.role) roleEl.textContent = s.role;
        let nameInput = document.getElementById("settingsName");
        let roleInput = document.getElementById("settingsRole");
        if (nameInput && s.name) nameInput.value = s.name;
        if (roleInput && s.role) roleInput.value = s.role;
    } catch (err) { console.error(err); }
})();

/* ════════════════════════════════════════════════════════
   SUPPORT PAGE
   ════════════════════════════════════════════════════════ */
if (supportSendBtn) {
    supportSendBtn.addEventListener("click", function () {
        let msgBox = document.getElementById("supportMsg");
        if (!msgBox.value.trim()) {
            alert("Please enter a message before sending.");
            return;
        }
        alert("Your message has been sent to support. We'll get back to you soon!");
        msgBox.value = "";
    });
}

/* ════════════════════════════════════════════════════════
   MOBILE SIDEBAR TOGGLE
   ════════════════════════════════════════════════════════ */
function openSidebar() {
    sidebarEl.classList.add("open");
    sidebarOverlay.classList.add("open");
}
function closeSidebar() {
    sidebarEl.classList.remove("open");
    sidebarOverlay.classList.remove("open");
}
if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", function () {
        if (sidebarEl.classList.contains("open")) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });
}
if (sidebarOverlay) {
    sidebarOverlay.addEventListener("click", closeSidebar);
}
sbr.forEach(el => {
    el.addEventListener("click", closeSidebar);
});

/* ════════════════════════════════════════════════════════
   INIT
   ════════════════════════════════════════════════════════ */
loadData();
renderCalendar();