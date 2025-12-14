// ===== DOM Elements =====
const jobList = document.getElementById("jobList");
const appliedJobsDiv = document.getElementById("appliedJobs");
const searchInput = document.getElementById("searchInput");
const jobForm = document.getElementById("jobForm");
const jobTitleInput = document.getElementById("jobTitle");
const companyInput = document.getElementById("companyName");
const locationInput = document.getElementById("location");
const experienceInput = document.getElementById("experience");

// ===== State =====
let jobs = JSON.parse(localStorage.getItem("jobs")) || [
  { id: 1, title: "Frontend Developer", company: "TechSoft", location: "Remote", experience: "0-1 Years" },
  { id: 2, title: "Backend Developer", company: "CodeWorks", location: "Bangalore", experience: "1-3 Years" }
];

let appliedJobs = JSON.parse(localStorage.getItem("appliedJobs")) || [];

// ===== Init =====
renderJobs(jobs);
renderAppliedJobs();
handleSearch();

// ===== Functions =====

// Render job cards
function renderJobs(jobArray) {
  jobList.innerHTML = jobArray.map(job => `
    <div class="job-card">
      <h3>${job.title}</h3>
      <p><strong>Company:</strong> ${job.company}</p>
      <p><strong>Location:</strong> ${job.location}</p>
      <p><strong>Experience:</strong> ${job.experience}</p>
      <button onclick="applyJob(${job.id})">Apply</button>
    </div>
  `).join("");
}

// Render applied jobs
function renderAppliedJobs() {
  if(appliedJobs.length === 0) {
    appliedJobsDiv.innerHTML = "<p>No jobs applied yet</p>";
    return;
  }
  appliedJobsDiv.innerHTML = appliedJobs.map(job => `
    <div class="applied-job">${job.title} - ${job.company}</div>
  `).join("");
}

// Apply job
function applyJob(id) {
  const job = jobs.find(j => j.id === id);
  if(!job) return;

  if(appliedJobs.some(j => j.id === id)) {
    alert("Already applied for this job");
    return;
  }

  appliedJobs.push(job);
  localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));
  renderAppliedJobs();
}

// Add new job (Recruiter)
jobForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const newJob = {
    id: Date.now(),
    title: jobTitleInput.value,
    company: companyInput.value,
    location: locationInput.value,
    experience: experienceInput.value
  };
  jobs.push(newJob);
  localStorage.setItem("jobs", JSON.stringify(jobs));
  renderJobs(jobs);
  jobForm.reset();
  alert("Job posted successfully!");
});

// Search
function handleSearch() {
  searchInput.addEventListener("input", function() {
    const value = this.value.toLowerCase();
    const filtered = jobs.filter(job => job.title.toLowerCase().includes(value));
    renderJobs(filtered);
  });
}
