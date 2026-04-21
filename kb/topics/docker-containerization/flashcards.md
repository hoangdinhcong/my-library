---
topic: "docker-containerization"
domain: "devops"
created: "2026-03-20"
total_cards: 20
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the six Linux namespaces used by Docker containers, and what does each isolate?
A: **PID** (process IDs), **NET** (network stack -- own IP, ports, routing), **MNT** (filesystem mounts), **UTS** (hostname), **IPC** (shared memory, semaphores), **USER** (user/group ID mapping). There is also a **CGROUP** namespace that isolates cgroup visibility. Together they create the illusion of a separate OS without running a separate kernel.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How do containers differ from virtual machines in terms of kernel usage and isolation strength?
A: Containers share the host kernel and use namespaces/cgroups for isolation -- they are regular Linux processes with a restricted view. VMs run a full guest kernel on emulated hardware via a hypervisor. Containers are faster to start and more resource-efficient, but VMs provide stronger isolation because a kernel exploit cannot escape a VM the way it can escape a container.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the role of cgroups in Docker, and what happens when a container exceeds its memory limit?
A: Cgroups (control groups) limit and account for CPU, memory, I/O, and PIDs used by a container. When a container exceeds its memory hard limit, the kernel OOM killer terminates the container process. This is a hard boundary, not a soft suggestion. Use `--memory` and `--memory-swap` to set limits.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Explain the OverlayFS copy-on-write mechanism in Docker. What are lowerdir, upperdir, and workdir?
A: OverlayFS merges read-only image layers (`lowerdir`) with a writable container layer (`upperdir`). `workdir` is an internal OverlayFS directory. When a container modifies a file, the entire file is first copied from lowerdir to upperdir (copy-on-write), then modified. This means the first write to a large file incurs a copy penalty. The `merged` directory is the unified view presented to the container.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Why should you COPY requirements.txt before COPY . . in a Dockerfile?
A: Docker caches each layer. If you copy the full source tree first, any code change invalidates the cache for the dependency installation layer, forcing a full reinstall. By copying only `requirements.txt` first and running `pip install`, Docker reuses the cached dependency layer when only application code changes. This can save minutes per build.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: When would you choose `scratch` vs `distroless` vs `alpine` as a base image?
A: **scratch**: For fully static binaries (Go, Rust) -- zero overhead, no shell, no libc. **distroless**: When your app needs minimal runtime (libc, CA certs, timezone data) but no shell or package manager -- blocks post-exploitation shell access. **alpine**: When you need a package manager during build or minimal debugging tools, at ~5MB. Choose based on your security requirements and runtime dependencies.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the PID 1 problem in Docker containers, and how does tini solve it?
A: PID 1 in Linux has two special responsibilities: (1) it does not receive default signal handlers from the kernel, so SIGTERM is silently ignored unless explicitly handled, and (2) it must reap zombie child processes by calling wait(). Most applications are not designed for this. Tini runs as PID 1, forwards signals to your app (which now gets default handlers since it is not PID 1), and reaps zombies. Use `docker run --init` or add tini to your Dockerfile.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: You run `docker stop myapp` but the container takes exactly 10 seconds to stop instead of stopping immediately. What is happening?
A: `docker stop` sends SIGTERM first, then waits 10 seconds (default grace period), then sends SIGKILL. If the container takes exactly 10 seconds, your application is not handling SIGTERM -- it is being forcefully killed. Fix: either handle SIGTERM in your application code, use `--init` flag to add tini (which forwards signals properly), or adjust the stop timeout with `--time`.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the difference between the default bridge network and a user-defined bridge network in Docker?
A: The default bridge network only allows container-to-container communication by IP address -- no DNS resolution. A user-defined bridge network provides automatic DNS resolution (containers can reach each other by name), better isolation (containers must explicitly join), and configurable subnets. Always use user-defined bridges for multi-container applications.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: When would you use `--network host` mode, and what are the trade-offs?
A: Use host networking for latency-sensitive, high-throughput workloads where network namespace overhead matters (e.g., monitoring agents, high-frequency trading). Trade-offs: you lose network isolation (container binds directly to host ports), port conflicts become possible, and the container is not portable across different hosts with different port layouts. Never use for multi-tenant or security-sensitive workloads.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the three types of Docker mounts, and when would you use each?
A: **Named volumes** (Docker-managed, persist across container removal) -- use for databases, model weights. **Bind mounts** (map host path to container) -- use for development hot-reload, config files. **tmpfs mounts** (in-memory, never written to disk) -- use for secrets, temporary processing data. Named volumes are the default choice for production data persistence.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Your team's Docker image for an ML model server is 8GB. What are three strategies to reduce its size?
A: (1) **Multi-stage build**: Use a full build image for compilation/dependency installation, then copy only runtime artifacts to a slim/distroless final image. (2) **Separate model weights**: Mount model weights as a volume instead of baking them into the image -- the code image stays small, models are cached independently. (3) **Minimize base image**: Switch from `nvidia/cuda:*-devel` to `nvidia/cuda:*-runtime` (excludes compiler toolchain). Also: combine RUN commands, clean pip/apt caches, use `.dockerignore` to exclude unnecessary files.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What Linux capabilities should you drop for a production container, and which might you keep?
A: Drop ALL capabilities by default with `--cap-drop=ALL`. Then add back only what the app needs: `NET_BIND_SERVICE` if binding to ports below 1024, `CHOWN`/`DAC_OVERRIDE` if the app needs to change file ownership. Most web applications need zero capabilities beyond the defaults. Running with `--cap-drop=ALL` blocks container processes from performing privileged kernel operations even if they achieve root inside the container.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the role of `runc` in the Docker architecture, and what specification does it implement?
A: `runc` is the OCI (Open Container Initiative) reference runtime. It sits at the bottom of the stack: Docker CLI -> dockerd -> containerd -> runc. `runc` reads a low-level config.json (OCI Runtime Spec), calls clone() to create namespaces, writes PID to cgroup files, sets up OverlayFS mounts, drops capabilities, applies seccomp filters, and exec()s your container process. Nearly every container ever run was started by runc.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: A developer puts `ENV DATABASE_PASSWORD=secret123` in a Dockerfile. Why is this dangerous, and what should they do instead?
A: Environment variables set with `ENV` are baked into the image layers and visible to anyone who can `docker inspect` or `docker history` the image. They persist in the image metadata even if overridden at runtime. Instead: pass secrets at runtime via `docker run -e`, use Docker secrets (Swarm), mount secrets from a vault as files, or use `--secret` in BuildKit for build-time secrets that are not persisted in layers.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does the NVIDIA Container Toolkit enable GPU access in Docker containers?
A: The NVIDIA Container Toolkit is installed on the host (not in containers) and acts as a bridge between Docker and NVIDIA drivers. It configures the container runtime to expose GPU devices, NVIDIA driver libraries, and CUDA toolkit into the container's namespace. Use `docker run --gpus all` to expose all GPUs, or `--gpus '"device=0,1"'` for specific GPUs. The container does not need driver installation -- it uses the host's drivers via the toolkit.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Your containerized API is healthy according to its HEALTHCHECK but users report 502 errors. What could be wrong with the health check?
A: Common health check pitfalls: (1) The check tests the wrong endpoint (e.g., `/` instead of the actual API path). (2) The check passes but downstream dependencies (database, model server) are down -- the check should verify end-to-end readiness, not just that the process is alive. (3) The check interval is too long, so the container stays "healthy" for minutes after becoming unresponsive. (4) The check does not have a proper timeout, so a hanging request still counts as healthy. A good health check verifies the application can actually serve its primary function.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: When should you use Docker Compose/Swarm vs. Kubernetes for container orchestration?
A: **Docker Compose/Swarm**: Small teams, simple architectures, <50 containers, when you want minimal operational overhead. Setup takes minutes. Good for edge deployments and resource-constrained environments. **Kubernetes**: Enterprise scale, complex microservices, need for auto-scaling (HPA/VPA/KEDA), service mesh (Istio), multi-cluster, custom operators. Requires significant investment in tooling and skills. Rule of thumb: start with Compose, graduate to Swarm for simple production, adopt K8s only when you genuinely need its features.

### Card 19
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What does `--read-only --tmpfs /tmp:rw,noexec,nosuid` do, and why is it a security best practice?
A: `--read-only` makes the container's root filesystem read-only, preventing attackers from writing malware, modifying binaries, or planting backdoors. `--tmpfs /tmp` provides a writable in-memory filesystem for temporary files that the app needs, with `noexec` (can't execute binaries from /tmp) and `nosuid` (can't use setuid bits). This combination means even if an attacker gets into the container, they cannot persist changes or easily execute downloaded payloads.

### Card 20
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the difference between `ENTRYPOINT` and `CMD` in a Dockerfile, and what happens when both are set?
A: `ENTRYPOINT` defines the executable that always runs. `CMD` provides default arguments to that executable. When both are set, the container runs `ENTRYPOINT + CMD` (concatenated). `CMD` can be overridden by passing arguments to `docker run`, but `ENTRYPOINT` cannot (unless `--entrypoint` is used). Best practice: use `ENTRYPOINT` for the main binary (exec form: `["python", "main.py"]`) and `CMD` for default flags that users might want to override. Always use exec form (JSON array) to avoid shell wrapping, which breaks signal handling.
