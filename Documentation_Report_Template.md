# DevOps Assignment 2 — Documentation Report
## Use Case 2: College Event Website (TechSphere 2026)

**Name:**
**Register Number:**
**Date:**

---

## 1. Mandatory Submission Links

| Sl. No. | Submission Item | Link / Detail |
|---|---|---|
| 1 | GitHub Repository Link | *(paste link)* |
| 2 | Jenkins Build URL / Screenshots | *(paste URL, or note "see Section 5 screenshots" if local)* |
| 3 | Docker Hub Repository Link (Optional) | *(paste link if pushed)* |
| 4 | Application URL | http://localhost:8080 (Docker) / http://localhost:30080 (Kubernetes) |
| 5 | Grafana Dashboard Screenshot | *(see Section 8)* |
| 6 | Nagios Monitoring Screenshot | *(see Section 7)* |
| 7 | Graphite Metrics Screenshot | *(see Section 7)* |

---

## 2. Project Overview

TechSphere 2026 is a college technical symposium website built with HTML, CSS, and JavaScript, presenting event schedules, speaker details, registration, and announcements. This project implements a complete DevOps pipeline: source control with Git/GitHub, containerization with Docker, orchestration with Kubernetes, CI/CD automation with Jenkins, and continuous monitoring using Nagios, Graphite, and Grafana.

---

## 3. Architecture Diagram

*(Insert a simple diagram: Developer → GitHub → Jenkins → Docker Build → Kubernetes Deployment → Browser, with Nagios/Graphite/Grafana monitoring the running service.)*

---

## 4. Version Control (Git/GitHub)

- All website source files (HTML, CSS, JS), Dockerfile, Kubernetes manifests, and Jenkinsfile are version-controlled in Git and pushed to GitHub.
- 📸 **Screenshot:** GitHub repository showing pushed files.

---

## 5. CI/CD Automation (Jenkins)

- A Jenkins pipeline (`Jenkinsfile`) automates: checkout from GitHub → Docker image build → container test → Kubernetes deployment.
- 📸 **Screenshots:**
  - Jenkins Dashboard
  - Job Configuration
  - Console Output
  - Successful Build

---

## 6. Containerization & Orchestration (Docker + Kubernetes)

- The website is packaged into a Docker image using Nginx as the web server.
- Deployed to Kubernetes via a Deployment (2 replicas) and a NodePort Service.
- 📸 **Screenshots:**
  - `docker build` success output
  - `docker ps` showing running container
  - `kubectl get pods` showing Running state
  - `kubectl get svc` showing NodePort service
  - Browser screenshot of the live website

---

## 7. Monitoring — Nagios & Graphite

**Nagios:**
- Host `techsphere-website` and HTTP service are monitored.
- 📸 **Screenshot:** Nagios UI showing Host UP and Service OK.

**Graphite:**
- Application/system metrics are sent to Graphite on port 2003 and visualized via the Graphite Composer.
- 📸 **Screenshot:** Graphite Composer showing metric graph.

---

## 8. Dashboard Visualization (Grafana)

- Grafana is connected to Graphite as a data source.
- Dashboard displays CPU, Memory, Disk Usage, Network Traffic, and Uptime.
- 📸 **Screenshot:** Grafana dashboard with all panels visible.

---

## 9. Challenges Faced & Resolutions

*(Briefly describe any issues encountered during setup — e.g., port conflicts, Kubernetes networking, Nagios plugin configuration — and how you resolved them.)*

---

## 10. Conclusion

This project demonstrates a complete DevOps workflow for the College Event Website use case — from source control through automated build, containerized deployment, orchestration, and continuous monitoring — fulfilling all requirements specified in the assignment.

---

## Final Submission Checklist

- [ ] GitHub repository is accessible
- [ ] All source code has been pushed to GitHub
- [ ] Jenkins build completed successfully
- [ ] Docker image was created successfully
- [ ] Docker container is running
- [ ] Kubernetes Pods and Services are in the Running state
- [ ] Application is accessible in the browser
- [ ] Nagios displays the Host as UP and Services as OK
- [ ] Graphite is receiving metrics
- [ ] Grafana dashboard displays the required metrics
- [ ] Documentation contains screenshots of every implementation step
- [ ] All required links have been included
