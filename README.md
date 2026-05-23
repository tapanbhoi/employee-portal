# Employee Management Portal

Full-stack Employee Management Portal built with React, Tailwind CSS, Axios, React Router, FastAPI, SQLAlchemy, Pydantic, JWT authentication, PostgreSQL, Docker, Kubernetes/OpenShift manifests, and Jenkins CI/CD.

## Project Structure

```text
employee-portal/
├── frontend/
├── backend/
├── database/
├── docker/
├── k8s/
├── tests/
├── Jenkinsfile
└── README.md
```

## Prerequisites

- Node.js 22+
- Python 3.12+
- PostgreSQL 16+
- Docker and Docker Compose
- kubectl or oc

## Environment Setup

```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Update secrets before using any non-local environment.

## Run Backend Locally

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API docs: `http://localhost:8000/api/docs`

## Run Frontend Locally

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

## Run with Docker Compose

```bash
docker compose up --build
```

Frontend: `http://localhost:3000`
Backend: `http://localhost:8000`
PostgreSQL: `localhost:5432`

## Run Tests

```bash
cd backend
pytest
```

```bash
cd frontend
npm test
```

## Kubernetes Deployment

Replace image names in `k8s/backend.yaml` and `k8s/frontend.yaml`, then run:

```bash
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/secret.yaml
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/postgres.yaml
kubectl apply -f k8s/backend.yaml
kubectl apply -f k8s/frontend.yaml
kubectl apply -f k8s/ingress.yaml
```

## OpenShift Deployment

```bash
oc apply -f k8s/namespace.yaml
oc apply -f k8s/secret.yaml
oc apply -f k8s/configmap.yaml
oc apply -f k8s/postgres.yaml
oc apply -f k8s/backend.yaml
oc apply -f k8s/frontend.yaml
oc apply -f k8s/openshift-route.yaml
```

## Git Workflow

```bash
git init
git add .
git commit -m "Initial employee management portal"
git branch -M main
git remote add origin <your-github-repository-url>
git push -u origin main
```

## API Summary

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `GET /api/v1/employees`
- `POST /api/v1/employees`
- `GET /api/v1/employees/{employee_id}`
- `PUT /api/v1/employees/{employee_id}`
- `DELETE /api/v1/employees/{employee_id}`
