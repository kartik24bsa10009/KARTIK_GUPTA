# TechSphere 2026 — College Event Website (DevOps Assignment 2)

Use Case 2: College Event Website — Git, Jenkins, Docker, Kubernetes, Nagios, Graphite, Grafana.

Everything below runs through **Docker Desktop only** (Kubernetes enabled via Docker Desktop's built-in toggle — no extra installs needed).

---

## 0. Prerequisites check

- Docker Desktop installed and running
- Git installed
- Enable Kubernetes: Docker Desktop → Settings → Kubernetes → check "Enable Kubernetes" → Apply & Restart (takes a few minutes the first time)
- Verify in a terminal:
  ```
  docker --version
  kubectl version --client
  git --version
  ```

---

## 1. Push code to GitHub

```bash
cd college-event-website
git init
git add .
git commit -m "Initial commit: TechSphere 2026 DevOps project"
git branch -M main
git remote add origin https://github.com/<your-username>/<RegisterNumber>-DevOps-Project.git
git push -u origin main
```
📸 **Screenshot:** your GitHub repo page showing all files pushed.

---

## 2. Build and run the website container

```bash
docker build -t techsphere-website:latest .
docker run -d -p 8080:80 --name techsphere-website techsphere-website:latest
```
Open **http://localhost:8080** in your browser.

📸 **Screenshots:**
- `docker build` output (success)
- `docker ps` showing the container running
- Browser screenshot of the website homepage

---

## 3. Start the full monitoring + CI/CD stack

This single command brings up Jenkins, Graphite, Grafana, and Nagios as containers:

```bash
docker compose up -d
```

Check everything is running:
```bash
docker compose ps
```
📸 **Screenshot:** output of `docker compose ps` showing all containers Up.

Services will be available at:
| Service | URL |
|---|---|
| Website | http://localhost:8080 |
| Jenkins | http://localhost:8081 |
| Graphite | http://localhost:8082 |
| Grafana | http://localhost:3000 (user: admin / pass: admin) |
| Nagios | http://localhost:8083 |

---

## 4. Configure Jenkins

1. Open http://localhost:8081
2. Get the initial admin password:
   ```bash
   docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword
   ```
3. Complete setup wizard → "Install suggested plugins"
4. Also install plugin: **Docker Pipeline** (Manage Jenkins → Plugins)
5. Create a new Item → Pipeline → name it `techsphere-pipeline`
6. Under Pipeline section, choose "Pipeline script from SCM" → Git → paste your GitHub repo URL → Script Path: `Jenkinsfile`
7. Click **Build Now**

📸 **Screenshots:** Jenkins Dashboard, Job Configuration page, Console Output, and the Successful Build (all green).

> Note: since Jenkins runs inside a container, for the pipeline's `kubectl` step to reach your Docker Desktop Kubernetes cluster you may need to run that stage manually from your host terminal instead — see Step 5. It's fine to let the Jenkins pipeline cover Checkout + Build + Test stages and do the Kubernetes deploy from your host.

---

## 5. Deploy to Kubernetes (Docker Desktop)

From your host terminal (not inside the Jenkins container):

```bash
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

kubectl get pods
kubectl get svc
```

Open the app via NodePort: **http://localhost:30080**

📸 **Screenshots:**
- `kubectl get pods` (Running state)
- `kubectl get svc` (showing NodePort 30080)
- Browser screenshot of the site loading via http://localhost:30080

---

## 6. Configure Nagios to monitor the website

The Nagios container is already pre-loaded with a config (`monitoring/nagios/conf.d/website.cfg`) that monitors the `website` container's HTTP service.

1. Open http://localhost:8083 (default login: nagiosadmin / nagios — check the image's documentation if different)
2. Go to **Hosts** → confirm `techsphere-website` shows **UP**
3. Go to **Services** → confirm **HTTP** shows **OK**

📸 **Screenshot:** Nagios UI showing Host UP and Service OK.

---

## 7. Send metrics to Graphite

Graphite needs something to feed it metrics. Simplest approach — install `statsd`-style metrics via a tiny script, or use Graphite's built-in test data generator:

```bash
docker exec -it graphite bash -c "echo 'stats.website.requests 42 $(date +%s)' | nc -q1 localhost 2003"
```
Run this a few times (or set up a loop) to generate a visible trend.

Open http://localhost:8082 → Graphite Composer → browse to `stats > website > requests` → it should plot the values.

📸 **Screenshot:** Graphite Composer showing the metric graph.

---

## 8. Build Grafana dashboard

1. Open http://localhost:3000 → log in (admin/admin)
2. Add Data Source → Graphite → URL: `http://graphite:80` → Save & Test
3. Create a new Dashboard → Add Panel → query the `stats.website.requests` metric (or add panels for CPU/Memory using the `docker stats` exporter if you want system metrics too)
4. Add panels for: CPU Usage, Memory Usage, Disk Usage, Network Traffic, Uptime (use Graphite's built-in carbon metrics under `carbon.agents.*` for some of these, since Graphite self-reports its own resource stats)

📸 **Screenshot:** Grafana dashboard showing the panels.

---

## 9. Stopping everything

```bash
docker compose down
kubectl delete -f k8s/service.yaml
kubectl delete -f k8s/deployment.yaml
docker rm -f techsphere-website
```

---

## Project Structure

```
college-event-website/
├── website/              # HTML, CSS, JS source files
├── Dockerfile
├── nginx.conf
├── docker-compose.yml    # Jenkins + Graphite + Grafana + Nagios + website
├── Jenkinsfile
├── k8s/
│   ├── deployment.yaml
│   └── service.yaml
├── monitoring/
│   └── nagios/conf.d/website.cfg
└── README.md
```
