/* ==========================================
   SAMPLE DATA
   Replace this with Google Sheets API data
========================================== */

const opportunities = [
    {
        title: "Frontend Developer",
        type: "Job",
        department: "Development",
        location: "India",
        mode: "Remote",
        experience: "0-2 Years",
        duration: "Full Time",
        skills: "HTML, CSS, JavaScript",
        description:
            "Build responsive and modern web interfaces for our learning platform.",
        deadline: "30 September 2026",
        apply:
            "https://forms.google.com/"
    },

    {
        title: "Web Development Intern",
        type: "Internship",
        department: "Development",
        location: "India",
        mode: "Remote",
        experience: "Student",
        duration: "2 Months",
        skills: "HTML, CSS, JavaScript",
        description:
            "Work on real-world web development projects and improve your frontend skills.",
        deadline: "15 September 2026",
        apply:
            "https://forms.google.com/"
    },

    {
        title: "UI/UX Design Intern",
        type: "Internship",
        department: "Design",
        location: "India",
        mode: "Hybrid",
        experience: "Student",
        duration: "3 Months",
        skills: "Figma, UI Design, UX",
        description:
            "Create user-friendly interfaces and contribute to digital product experiences.",
        deadline: "20 September 2026",
        apply:
            "https://forms.google.com/"
    },

    {
        title: "Python Developer",
        type: "Job",
        department: "Development",
        location: "India",
        mode: "Remote",
        experience: "1-3 Years",
        duration: "Full Time",
        skills: "Python, Django, SQL",
        description:
            "Develop backend services and scalable applications using Python technologies.",
        deadline: "10 October 2026",
        apply:
            "https://forms.google.com/"
    },

    {
        title: "Digital Marketing Intern",
        type: "Internship",
        department: "Marketing",
        location: "India",
        mode: "On-site",
        experience: "Student",
        duration: "2 Months",
        skills: "SEO, Social Media, Content",
        description:
            "Assist with digital campaigns, content creation and social media growth.",
        deadline: "25 September 2026",
        apply:
            "https://forms.google.com/"
    },

    {
        title: "Data Analyst Intern",
        type: "Internship",
        department: "Data",
        location: "India",
        mode: "Remote",
        experience: "Student",
        duration: "3 Months",
        skills: "Python, Excel, SQL",
        description:
            "Analyze datasets and create meaningful insights for business decisions.",
        deadline: "5 October 2026",
        apply:
            "https://forms.google.com/"
    }
];


/* ==========================================
   ELEMENTS
========================================== */

const container = document.getElementById("jobContainer");

const searchInput = document.getElementById("searchInput");

const typeFilter = document.getElementById("typeFilter");

const departmentFilter =
    document.getElementById("departmentFilter");

const modeFilter =
    document.getElementById("modeFilter");

const loading =
    document.getElementById("loading");

const error =
    document.getElementById("error");

const emptyState =
    document.getElementById("emptyState");


/* ==========================================
   LOAD OPPORTUNITIES
========================================== */

function loadOpportunities() {

    loading.classList.remove("hidden");

    error.classList.add("hidden");

    setTimeout(() => {

        try {

            renderOpportunities(opportunities);

            loading.classList.add("hidden");

        } catch (err) {

            loading.classList.add("hidden");

            error.classList.remove("hidden");

            console.error(err);

        }

    }, 700);
}


/* ==========================================
   RENDER CARDS
========================================== */

function renderOpportunities(data) {

    container.innerHTML = "";

    if (data.length === 0) {

        emptyState.classList.remove("hidden");

        return;

    }

    emptyState.classList.add("hidden");


    data.forEach((job, index) => {

        const card = document.createElement("div");

        card.className = "job-card";


        card.innerHTML = `

            <div class="job-top">

                <span class="job-type">
                    ${job.type}
                </span>

                <span>
                    📅 ${job.deadline}
                </span>

            </div>


            <h3>
                ${job.title}
            </h3>


            <div class="job-department">
                ${job.department}
            </div>


            <div class="job-details">

                <span>📍 ${job.location}</span>

                <span>💻 ${job.mode}</span>

                <span>⏱ ${job.duration}</span>

                <span>🎓 ${job.experience}</span>

            </div>


            <p class="job-description">
                ${job.description}
            </p>


            <div class="job-footer">

                <button
                    class="details-btn"
                    onclick="showDetails(${index})">
                    View Details
                </button>

                <a
                    href="${job.apply}"
                    target="_blank"
                    class="apply-btn">
                    Apply Now
                </a>

            </div>
        `;


        container.appendChild(card);

    });

}


/* ==========================================
   FILTER
========================================== */

function filterJobs() {

    const search =
        searchInput.value.toLowerCase().trim();

    const type =
        typeFilter.value;

    const department =
        departmentFilter.value;

    const mode =
        modeFilter.value;


    const filtered =
        opportunities.filter(job => {

            const searchMatch =

                job.title.toLowerCase().includes(search) ||

                job.skills.toLowerCase().includes(search) ||

                job.department.toLowerCase().includes(search);


            const typeMatch =
                type === "All" ||
                job.type === type;


            const departmentMatch =
                department === "All" ||
                job.department === department;


            const modeMatch =
                mode === "All" ||
                job.mode === mode;


            return (
                searchMatch &&
                typeMatch &&
                departmentMatch &&
                modeMatch
            );

        });


    renderOpportunities(filtered);
}


/* ==========================================
   EVENT LISTENERS
========================================== */

searchInput.addEventListener(
    "input",
    filterJobs
);

typeFilter.addEventListener(
    "change",
    filterJobs
);

departmentFilter.addEventListener(
    "change",
    filterJobs
);

modeFilter.addEventListener(
    "change",
    filterJobs
);


/* ==========================================
   DETAILS MODAL
========================================== */

function showDetails(index) {

    const job =
        opportunities[index];


    document.getElementById("modalType").textContent =
        job.type;

    document.getElementById("modalTitle").textContent =
        job.title;

    document.getElementById("modalDepartment").textContent =
        job.department;

    document.getElementById("modalLocation").textContent =
        job.location;

    document.getElementById("modalMode").textContent =
        job.mode;

    document.getElementById("modalExperience").textContent =
        job.experience;

    document.getElementById("modalDuration").textContent =
        job.duration;

    document.getElementById("modalSkills").textContent =
        job.skills;

    document.getElementById("modalDeadline").textContent =
        job.deadline;

    document.getElementById("modalDescription").textContent =
        job.description;

    document.getElementById("modalApply").href =
        job.apply;


    document
        .getElementById("detailsModal")
        .classList.remove("hidden");
}


function closeModal() {

    document
        .getElementById("detailsModal")
        .classList.add("hidden");

}


/* Close modal when clicking outside */

document
    .getElementById("detailsModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closeModal();

        }

    });


/* ==========================================
   START WEBSITE
========================================== */

loadOpportunities();