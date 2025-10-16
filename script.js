// ==== EDIT YOUR PROJECTS HERE ====
    const PROJECTS = [
      {
        title: "PROJECT 1 — Currency Converter",
        about: "A simple and interactive currency converter web application built with Streamlit that fetches real-time exchange rates from an open API.",
        tech: ["Python", "Streamlit", "APIs"],
        github: "https://github.com/Dinesh4364/Currency_Converter",
        demo: "https://currencyconverter-7rniaurf2d83scrumcbozb.streamlit.app/" // or null
      },
      {
        title: "PROJECT 2 — Employee Salary Prediction",
        about: "This project predicts whether an employee's annual salary exceeds $50K based on demographic and occupational features. Using machine learning techniques, specifically a Gradient Boosting Classifier, the model classifies income levels to assist in HR decision-making and recruitment processes..",
        tech: ["Python", "Pandas", "Scikit-learn", "Machine Learning"],
        github: "https://github.com/Dinesh4364/employ_salary_predection",
        demo: null
      },
      {
        title: "PROJECT 3 — 💳 Interactive Card Details Updation",
        about: "This is a responsive and interactive credit card details form created using HTML, CSS, and JavaScript. It dynamically updates a virtual credit card preview in real-time as the user types in their card details.",
        tech: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/Dinesh4364/interactive-card-updation",
        demo: null
      }
    ];

    // ==== RENDER =====
    const grid = document.getElementById("projectsGrid");
    grid.innerHTML = PROJECTS.map(p => `
      <article class="card">
        <h3 class="proj-title">${escapeHtml(p.title)}</h3>
        <p class="muted">${escapeHtml(p.about)}</p>
        <div class="row" style="margin:8px 0 10px">${(p.tech || []).map(t => <span class="chip">${escapeHtml(t)}</span>).join("")}</div>
        <p class="proj-links">
          <a href="${p.github}" target="_blank">GitHub ↗</a>
          ${p.demo ? <a href="${p.demo}" target="_blank">Live Demo ↗</a> : ""}
        </p>
      </article>
    `).join("");

    document.getElementById("year").textContent = new Date().getFullYear();

    function escapeHtml(s) { return (s || "").replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])); }