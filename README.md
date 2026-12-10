# ☁️ Cumulus Quest

A gamified, self-hosted take on **AWS Cloud Practitioner Essentials** (CLF-C02 prep).
Read short lessons, clear each "island's" knowledge check to unlock the next one, play Term Match,
and finish with a timed mock exam: the **Certification Citadel**.

- Two courses: **Cloud Practitioner Essentials** (13 modules, 43 lessons, 85 questions; CLF-C02) and
  **Solutions Architect Professional** (12 modules, 36 lessons, 72 questions; SAP-C03 exam guide)
- XP, levels, daily streaks, 14 badges, a leaderboard for several players, and a list of your weak questions
- Answers are graded **on the server**, so the browser never receives the answer key
- Progress is stored in **SQLite** through Node's built-in `node:sqlite`, so there are **zero npm dependencies**

## Run locally

```bash
node server.js                 # Node >= 22.13 (24 recommended) → http://localhost:8080
UNLOCK_ALL=true node server.js # open every module + boss (no gating)
npm test                       # end-to-end API playthrough
```

| Env var      | Default          | Purpose                                  |
|--------------|------------------|------------------------------------------|
| `PORT`       | `8080`           | HTTP port                                |
| `DB_PATH`    | `./data/quest.db`| SQLite file (WAL mode)                   |
| `UNLOCK_ALL` | `false`          | Skip module gating                       |
| `TZ`         | system           | Sets which local day counts for streaks  |

## Docker Compose

```bash
docker compose up -d --build   # http://localhost:8080, data in the `quest-data` volume
```

## Kubernetes (K3s) + ArgoCD

Manifests live in `deploy/k8s` (Kustomize): Namespace, a 1Gi `local-path` PVC, a single-replica
Deployment (`Recreate` strategy, because SQLite needs exactly one writer), a Service, and a Traefik Ingress
that serves the app under `/aws-learning/` (Traefik Middlewares in `middleware.yaml` strip the prefix).

1. **Get an image the cluster can pull.** Pick one:
   - **GHCR:** push this repo to GitHub. `.github/workflows/image.yml` builds `linux/amd64` + `linux/arm64`
     and pushes to `ghcr.io/<owner>/cumulus-quest`. Make the package public, or add an `imagePullSecret`.
   - **No registry:** build on the node and import the image into containerd:
     ```bash
     docker build -t cumulus-quest:local .
     docker save cumulus-quest:local | sudo k3s ctr images import -
     ```
     Then set `newName: cumulus-quest`, `newTag: local` in `deploy/k8s/kustomization.yaml`, and pin the pod
     to that node, since the image only exists there.
2. Edit the placeholders:
   - `deploy/k8s/kustomization.yaml` → `images[0].newName`
   - `deploy/argocd/application.yaml` → `repoURL`
3. Apply the ArgoCD Application:
   ```bash
   kubectl apply -f deploy/argocd/application.yaml
   ```
   ArgoCD syncs `deploy/k8s` with automated prune and self-heal.

Quick check without ArgoCD: `kubectl apply -k deploy/k8s && kubectl -n cumulus-quest port-forward svc/cumulus-quest 8080:80`.

**Backups:** `kubectl -n cumulus-quest exec deploy/cumulus-quest -- node -e "new (require('node:sqlite').DatabaseSync)('/data/quest.db').exec(\"VACUUM INTO '/data/backup.db'\")"`
then `kubectl cp` the file out.

## Game rules

| Action | XP |
|---|---|
| Complete a lesson | 10 (once) |
| Knowledge check | 10 per correct answer *above your previous best* |
| First pass (≥70%) | +25 |
| Perfect score | +50 (once per module) |
| Term Match | 2 per pair *above previous best* (2 mistakes = −1) |
| Mock exam | 10 per correct *above best*, +300 on first pass |

Levels go from *Cloud Curious* (0) up to *Cumulus Sage* (3500 XP). Passing a module check unlocks the next
module. The Citadel opens after all 13 module checks are passed.

## Courses and content

```
content/
  index.js                 loads and validates all courses
  courses/<course-id>/
    course.js              title, pass mark, final exam, course badges
    modules/NN-name.js     one module each, ordered by file name
```

**Add a course:** create `content/courses/<course-id>/` with a `course.js` and at least one module, then restart.
Copy `aws-cpe/course.js` as a start, but drop `bossKey` (it only keeps old progress) and replace `badges`.
A course switcher appears in the app once there are two courses.

**Module:** `{ id, title, icon, blurb, lessons, quiz }`. Lesson `points` support `**bold**`, `terms` feed
Term Match, and quiz `answer` is a 0-based index.

**Deeper knowledge:** a lesson can also have collapsible sections and reading links, both optional:

```js
deeper: [{ title: 'How it works', points: ['Detail with **bold**.'] }],
links: [{ label: 'Official docs', url: 'https://…' }],
```

**Ids** (course, module, lesson, question) must be unique across all courses, so prefix them per course
(`k8s-m1`, `k8s-m1l1`, `k8s-m1q1`). Progress is stored by id: never rename or reuse one that players have used.
The server refuses to start on duplicate ids or an invalid answer index.

## Notes on accuracy

The content reflects AWS as of December 2026, including the new support plans (Basic / Business Support+ /
Enterprise / Unified Operations; legacy Developer, Business and Enterprise On-Ramp end on Jan 1, 2027) and the
Snowball Edge availability change. The CLF-C02 exam may lag behind these changes; the lessons call that out.
This project is not affiliated with or endorsed by AWS.

## API

`GET /api/courses` · `GET /api/courses/:courseId` · `GET|POST /api/players` · `GET /api/players/:id/courses/:courseId/state` ·
`POST /api/players/:id/lessons/:lessonId/complete` · `POST /api/players/:id/quiz/:moduleId` ·
`POST /api/players/:id/match/:moduleId` · `POST /api/players/:id/courses/:courseId/boss/start|submit` · `GET /api/leaderboard` · `GET /healthz`
